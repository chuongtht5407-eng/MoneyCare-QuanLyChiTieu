/**
 * AI Receipt Image & Vietnamese Voice Transaction Parser for MoneyCare V3.
 * - Strictly reuses the existing Firebase AI Logic instance (`GoogleAIBackend` + `gemini-3.5-flash-lite`).
 * - ZERO external API keys, ZERO model swapping.
 * - STRICT ANTI-HALLUCINATION RULE: If an image has no readable monetary amount
 *   (e.g. food photo, coffee cup, object, blurry photo), MUST return
 *   `hasDetectedAmount: false` and `amount: 0`.
 * - Works gracefully offline or on AI failure without losing the captured image.
 */

import { getGenerativeModel } from 'firebase/ai';
import { Category } from '../types/category';
import { TransactionType } from '../types/transaction';
import { getMoneyCareAIInstance, MONEYCARE_GEMINI_MODEL } from './aiService';
import { getLocalIsoDate } from '../utils/transactionFormat';

export type AiCaptureConfidence = 'high' | 'medium' | 'low';

export interface AiCaptureResult {
  hasDetectedAmount: boolean;
  amount: number;
  type: TransactionType;
  category: string | null;
  date: string | null;
  note: string;
  confidence: AiCaptureConfidence;
  reason?: string;
  scanError?: boolean;
}

type GenerateContentFn = (
  promptParts: Array<string | { inlineData: { mimeType: string; data: string } }>
) => Promise<string>;

const AI_SCAN_TIMEOUT_MS = 45_000;

function normalizeVietnamese(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

function isValidIsoDate(val: unknown): val is string {
  if (typeof val !== 'string') return false;
  const match = val.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return false;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  if (m < 1 || m > 12 || d < 1 || d > 31) return false;
  const check = new Date(y, m - 1, d);
  return check.getFullYear() === y && check.getMonth() === m - 1 && check.getDate() === d;
}

/**
 * Resolves an AI-returned category string (id or Vietnamese name) strictly
 * to an existing MoneyCare category ID of the matching transaction type.
 */
export function resolveMatchedCategoryId(
  rawCategory: unknown,
  txType: TransactionType,
  availableCategories: Category[]
): string | null {
  if (typeof rawCategory !== 'string' || !rawCategory.trim()) return null;
  const trimmed = rawCategory.trim();
  const normalized = normalizeVietnamese(trimmed);

  const sameType = availableCategories.filter((c) => c.type === txType);

  // 1. Exact ID match
  const exactId = sameType.find((c) => c.id.toLowerCase() === trimmed.toLowerCase());
  if (exactId) return exactId.id;

  // 2. Exact Vietnamese name match (diacritic-insensitive)
  const exactName = sameType.find((c) => normalizeVietnamese(c.name) === normalized);
  if (exactName) return exactName.id;

  // 3. Partial containment match
  const partial = sameType.find(
    (c) =>
      normalizeVietnamese(c.name).includes(normalized) ||
      normalized.includes(normalizeVietnamese(c.name))
  );
  if (partial) return partial.id;

  return null;
}

/**
 * Parses natural Vietnamese money slang & formatted VND expressions.
 * Examples:
 * - "45k" -> 45000
 * - "200k" -> 200000
 * - "2 xị" -> 200000, "2 xị rưỡi" -> 250000
 * - "1 củ rưỡi" -> 1500000, "1 củ 2" -> 1200000
 * - "3 triệu 2" -> 3200000, "3,5 triệu" -> 3500000
 * - "3.492.000đ" -> 3492000
 * - Multiple amounts ("ăn phở 45k, gửi xe 5k") -> 50000
 */
export function parseVietnameseAmountSlang(input: string): number | null {
  if (!input || typeof input !== 'string') return null;
  const text = input.toLowerCase().trim();
  if (!text) return null;

  let total = 0;
  let matchedAny = false;

  // Working copy where matched money spans get blanked out so numbers aren't double-counted
  let remaining = text;

  const consumeMatches = (regex: RegExp, extractor: (m: RegExpExecArray) => number) => {
    const matches: Array<{ start: number; end: number; value: number }> = [];
    let m: RegExpExecArray | null;
    regex.lastIndex = 0;
    while ((m = regex.exec(remaining)) !== null) {
      const val = extractor(m);
      if (Number.isFinite(val) && val > 0) {
        matches.push({ start: m.index, end: m.index + m[0].length, value: Math.round(val) });
      }
    }
    if (matches.length > 0) {
      matchedAny = true;
      for (let i = matches.length - 1; i >= 0; i--) {
        total += matches[i].value;
        remaining =
          remaining.slice(0, matches[i].start) +
          ' '.repeat(matches[i].end - matches[i].start) +
          remaining.slice(matches[i].end);
      }
    }
  };

  // 1. Millions: "1 củ rưỡi", "3 triệu 2", "3 triệu rưỡi", "2tr5", "1,5 triệu", "2 củ"
  consumeMatches(
    /(\d+(?:[.,]\d+)?)\s*(?:triệu|trieu|củ|cu|tr)\s*(?:(rưỡi|ruoi)|(\d{1,3}))?(?![\da-zà-ỹ])/gi,
    (m) => {
      const base = Number.parseFloat(m[1].replace(',', '.'));
      if (!Number.isFinite(base)) return 0;
      let val = base * 1_000_000;
      if (m[2]) {
        val += 500_000;
      } else if (m[3]) {
        const subStr = m[3];
        const subNum = Number.parseInt(subStr, 10);
        if (subStr.length === 1) val += subNum * 100_000;
        else if (subStr.length === 2) val += subNum * 10_000;
        else val += subNum * 1_000;
      }
      return val;
    }
  );

  // 2. "xị" (1 xị = 100.000đ): "2 xị", "2 xị rưỡi", "1,5 xị"
  consumeMatches(
    /(\d+(?:[.,]\d+)?)\s*(?:xị|xi)\s*(rưỡi|ruoi)?(?![\da-zà-ỹ])/gi,
    (m) => {
      const base = Number.parseFloat(m[1].replace(',', '.'));
      if (!Number.isFinite(base)) return 0;
      return base * 100_000 + (m[2] ? 50_000 : 0);
    }
  );

  // 3. Thousands: "45k", "45k5", "45.5k", "50 nghìn", "50 ngàn", "50 nghìn rưỡi"
  consumeMatches(
    /(\d+(?:[.,]\d+)?)\s*(?:k|nghìn|nghin|ngàn|ngan)\s*(?:(rưỡi|ruoi)|(\d))?(?![\da-zà-ỹ])/gi,
    (m) => {
      const base = Number.parseFloat(m[1].replace(',', '.'));
      if (!Number.isFinite(base)) return 0;
      let val = base * 1_000;
      if (m[2]) val += 500;
      else if (m[3]) val += Number.parseInt(m[3], 10) * 100;
      return val;
    }
  );

  // 4. Thousand-separated VND numbers with optional currency suffix: "3.492.000đ", "150,000 vnd", "200.000"
  consumeMatches(
    /(?<![\d.,])(\d{1,3}(?:[.,]\d{3})+)\s*(?:đồng|dong|vnđ|vnd|đ|d)?(?![\da-zà-ỹ]|[.,]\d)/gi,
    (m) => {
      const digits = m[1].replace(/[.,]/g, '');
      return Number.parseInt(digits, 10);
    }
  );

  // 5. Plain integer followed explicitly by currency suffix: "50000đ", "45000 đồng", "120000 vnd"
  consumeMatches(
    /(?<![\d.,])(\d{3,12})\s*(?:đồng|dong|vnđ|vnd|đ)(?![\da-zà-ỹ])/gi,
    (m) => Number.parseInt(m[1], 10)
  );

  if (!matchedAny || total <= 0 || !Number.isSafeInteger(total)) {
    return null;
  }

  return total;
}

/**
 * Safely parses & validates JSON returned by Gemini AI into a strict `AiCaptureResult`.
 * Enforces the anti-hallucination invariant:
 *   hasDetectedAmount !== true => amount MUST be 0.
 */
export function parseAiCaptureJson(
  rawText: string,
  availableCategories: Category[]
): AiCaptureResult {
  const fallback: AiCaptureResult = {
    hasDetectedAmount: false,
    amount: 0,
    type: 'expense',
    category: null,
    date: null,
    note: '',
    confidence: 'low',
    reason: 'Không đọc được dữ liệu cấu trúc từ AI.',
  };

  if (!rawText || typeof rawText !== 'string') return fallback;

  // Strip optional markdown code fences
  let cleaned = rawText.trim();
  const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch && fenceMatch[1]) {
    cleaned = fenceMatch[1].trim();
  }

  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
    return fallback;
  }

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(cleaned.slice(firstBrace, lastBrace + 1)) as Record<string, unknown>;
  } catch {
    return fallback;
  }

  const txType: TransactionType = parsed.type === 'income' ? 'income' : 'expense';
  const rawHasAmount = parsed.hasDetectedAmount === true;

  // Parse numeric amount safely (handling number or formatted string)
  let rawAmountNum = 0;
  if (typeof parsed.amount === 'number' && Number.isFinite(parsed.amount)) {
    rawAmountNum = Math.round(parsed.amount);
  } else if (typeof parsed.amount === 'string') {
    const digitsOnly = parsed.amount.replace(/\D/g, '');
    if (digitsOnly) {
      rawAmountNum = Number.parseInt(digitsOnly, 10);
    }
  }

  // STRICT ANTI-HALLUCINATION GUARD:
  // If AI reports no detected amount, NEVER keep any guessed number!
  const hasDetectedAmount =
    rawHasAmount && Number.isSafeInteger(rawAmountNum) && rawAmountNum > 0;
  const amount = hasDetectedAmount ? rawAmountNum : 0;

  const category = resolveMatchedCategoryId(parsed.category, txType, availableCategories);
  const date = isValidIsoDate(parsed.date) ? parsed.date.trim() : null;
  const note =
    typeof parsed.note === 'string' ? parsed.note.trim().slice(0, 140) : '';

  const confidence: AiCaptureConfidence =
    parsed.confidence === 'high' || parsed.confidence === 'medium' || parsed.confidence === 'low'
      ? parsed.confidence
      : hasDetectedAmount
      ? 'medium'
      : 'low';

  const reason =
    typeof parsed.reason === 'string' && parsed.reason.trim()
      ? parsed.reason.trim().slice(0, 200)
      : undefined;

  return {
    hasDetectedAmount,
    amount,
    type: txType,
    category,
    date,
    note,
    confidence,
    reason,
  };
}

function buildCategoriesPromptList(availableCategories: Category[]): string {
  const expenseList = availableCategories
    .filter((c) => c.type === 'expense')
    .map((c) => `"${c.id}" (${c.name})`)
    .join(', ');
  const incomeList = availableCategories
    .filter((c) => c.type === 'income')
    .map((c) => `"${c.id}" (${c.name})`)
    .join(', ');
  return `Danh mục Chi tiêu (expense): ${expenseList}\nDanh mục Thu nhập (income): ${incomeList}`;
}

async function runWithTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | null = null;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error('AI_SCAN_TIMEOUT')), timeoutMs);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function defaultGenerateContent(
  promptParts: Array<string | { inlineData: { mimeType: string; data: string } }>
): Promise<string> {
  const ai = getMoneyCareAIInstance();
  if (!ai) {
    throw new Error('AI_NOT_CONFIGURED');
  }
  const model = getGenerativeModel(ai, {
    model: MONEYCARE_GEMINI_MODEL,
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.1,
    },
  });
  const result = await model.generateContent(promptParts as Parameters<typeof model.generateContent>[0]);
  const response = await result.response;
  return response.text();
}

/**
 * Analyzes a receipt, bank/MoMo transfer screenshot, or freehand photo via Firebase AI Logic.
 * Strictly enforces `hasDetectedAmount: false` and `amount: 0` when no clear price/total is visible.
 */
export async function analyzeTransactionImage(
  base64Image: string,
  mimeType: string,
  availableCategories: Category[],
  options?: {
    generateContentFn?: GenerateContentFn;
    isOnline?: boolean;
    timeoutMs?: number;
  }
): Promise<AiCaptureResult> {
  const isOnline =
    options?.isOnline !== undefined
      ? options.isOnline
      : typeof navigator === 'undefined' || navigator.onLine !== false;

  if (!isOnline) {
    return {
      hasDetectedAmount: false,
      amount: 0,
      type: 'expense',
      category: null,
      date: null,
      note: '',
      confidence: 'low',
      reason: 'Đang ngoại tuyến — đã lưu ảnh, bạn hãy nhập số tiền thủ công nhé.',
    };
  }

  if (!base64Image || !base64Image.trim()) {
    return {
      hasDetectedAmount: false,
      amount: 0,
      type: 'expense',
      category: null,
      date: null,
      note: '',
      confidence: 'low',
      reason: 'Không tìm thấy dữ liệu ảnh để quét.',
    };
  }

  const today = getLocalIsoDate();
  const prompt = `Bạn là trợ lý quét hóa đơn & giao dịch tài chính cho ứng dụng MoneyCare tại Việt Nam.
Hãy phân tích hình ảnh đính kèm và CHỈ trả về 1 đối tượng JSON duy nhất theo đúng schema sau:
{
  "hasDetectedAmount": boolean,
  "amount": number,
  "type": "expense" | "income",
  "category": string | null,
  "date": "YYYY-MM-DD" | null,
  "note": string,
  "confidence": "high" | "medium" | "low",
  "reason": string
}

QUY TẮC CỰC KỲ NGHIÊM NGẶT (CHỐNG BỊA SỐ):
1. Nếu ảnh là hóa đơn, hóa đơn tạm tính, phiếu tính tiền, ảnh chụp màn hình chuyển khoản ngân hàng/MoMo/ZaloPay/ShopeePay có SỐ TIỀN TỔNG CỘNG rõ ràng (kể cả số cách bằng khoảng trắng như "3 983 000", dấu chấm "3.983.000", dấu phẩy "3,983,000"):
   - Luôn ưu tiên lấy dòng "Tổng cộng" / "Thành tiền thanh toán" / "Tổng thanh toán" cuối cùng.
   - Đặt "hasDetectedAmount": true, "amount": số nguyên VND dương (VD: 3983000).
   - Nếu là tiền nhận vào ("nhận tiền", "+...", "đã nhận chuyển khoản") -> "type": "income"; ngược lại -> "type": "expense".
2. Nếu ảnh CHỈ là món ăn, ly cà phê, đồ vật, hóa đơn quá mờ không đọc nổi giá, hoặc ảnh chụp tự do KHÔNG CÓ số tiền rõ ràng:
   - BẮT BUỘC đặt "hasDetectedAmount": false và "amount": 0.
   - TUYỆT ĐỐI KHÔNG tự đoán, KHÔNG ước lượng giá món ăn hay đồ vật.
   - Vẫn có thể gợi ý nhẹ "category" và "note" ngắn gọn tiếng Việt theo vật thể trong ảnh (VD ảnh ly cà phê -> category: "food", note: "Cà phê").
3. "category" phải khớp CHÍNH XÁC 1 trong các ID dưới đây (hoặc null nếu không chắc):
${buildCategoriesPromptList(availableCategories)}
4. "date": chỉ điền "YYYY-MM-DD" nếu đọc rõ ngày trên hóa đơn/biên lai; ngược lại đặt null (hôm nay là ${today}).
5. "note": mô tả ngắn gọn tiếng Việt dưới 80 ký tự (VD: "Ăn tối nhà hàng", "Cà phê Highlands", "Chuyển khoản tiền trọ").`;

  const generateFn = options?.generateContentFn || defaultGenerateContent;
  const timeoutMs = options?.timeoutMs ?? AI_SCAN_TIMEOUT_MS;
  const maxAttempts = options?.generateContentFn ? 1 : 2;
  let lastErr: unknown = null;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      const rawResponse = await runWithTimeout(
        generateFn([
          prompt,
          {
            inlineData: {
              mimeType: mimeType || 'image/jpeg',
              data: base64Image,
            },
          },
        ]),
        timeoutMs
      );

      const parsed = parseAiCaptureJson(rawResponse, availableCategories);
      if (!parsed.hasDetectedAmount && !parsed.reason) {
        parsed.reason = 'Ảnh không có số tiền rõ ràng — mặc định 0 đ để bạn tự nhập.';
      }
      return parsed;
    } catch (err: unknown) {
      lastErr = err;
      const errMsg = err instanceof Error ? err.message : String(err);
      const isRetryable =
        /500|503|429|high demand|overloaded|unavailable|try again|network|failed to fetch/i.test(
          errMsg
        );
      if (isRetryable && attempt < maxAttempts - 1) {
        await new Promise((resolve) => setTimeout(resolve, 1200));
        continue;
      }
      break;
    }
  }

  console.warn('[MoneyCare AI Capture] Image scan failed:', lastErr);
  const errStr = lastErr instanceof Error ? lastErr.message : String(lastErr || '');
  let friendlyReason =
    'AI tạm bận hoặc mất kết nối — ảnh đã được giữ lại, bạn có thể bấm Quét lại AI hoặc tự nhập số tiền.';
  if (errStr.includes('AI_SCAN_TIMEOUT')) {
    friendlyReason =
      'AI phản hồi hơi chậm — bạn bấm "Quét lại AI" để đọc lại hóa đơn hoặc nhập tay số tiền nhé.';
  } else if (errStr.includes('AI_NOT_CONFIGURED')) {
    friendlyReason =
      'Chưa khởi tạo được dịch vụ Firebase AI — ảnh đã được giữ lại để bạn nhập số tiền.';
  } else if (/app.?check|401|403|permission/i.test(errStr)) {
    friendlyReason =
      'Phiên bảo mật App Check chưa sẵn sàng trên trình duyệt này — hãy tải lại trang hoặc bấm Quét lại AI.';
  }

  return {
    hasDetectedAmount: false,
    amount: 0,
    type: 'expense',
    category: null,
    date: null,
    note: '',
    confidence: 'low',
    reason: friendlyReason,
    scanError: true,
  };
}

/**
 * Deterministic offline/fallback parser for Vietnamese voice transcripts.
 */
export function parseLocalVoiceTranscript(
  transcriptText: string,
  availableCategories: Category[]
): AiCaptureResult {
  const cleanText = transcriptText.trim();
  const norm = normalizeVietnamese(cleanText);
  const detectedAmount = parseVietnameseAmountSlang(cleanText);

  const isIncome =
    /\b(luong|thuong|nhan tien|duoc cho|me cho|bo cho|ba cho|hoc bong|ban do|co tuc|lai tiet kiem|hoan tien|thu nhap|chuyen ve)\b/i.test(
      norm
    );
  const txType: TransactionType = isIncome ? 'income' : 'expense';

  const keywordMap: Array<{ categoryId: string; type: TransactionType; pattern: RegExp }> = [
    {
      categoryId: 'food',
      type: 'expense',
      pattern: /\b(an|pho|com|bun|mi|tra sua|ca phe|cafe|coffee|nhau|lau|nuong|banh|nuoc|do an|highlands|katina|phuc long|an sang|an trua|an toi)\b/i,
    },
    {
      categoryId: 'transport',
      type: 'expense',
      pattern: /\b(xang|grab|be|xanh sm|taxi|gui xe|sua xe|xe buyt|bus|ve xe|di chuyen|do xang|bai xe)\b/i,
    },
    {
      categoryId: 'rent',
      type: 'expense',
      pattern: /\b(tien tro|tien nha|phong tro|thue nha|thue phong)\b/i,
    },
    {
      categoryId: 'bills',
      type: 'expense',
      pattern: /\b(dien|nuoc|internet|wifi|mang|cuoc|dien thoai|hoa don|rac|4g|5g)\b/i,
    },
    {
      categoryId: 'shopping',
      type: 'expense',
      pattern: /\b(mua|shopee|lazada|tiki|ao|quan|giay|my pham|sieu thi|bach hoa|tap hoa|do dung)\b/i,
    },
    {
      categoryId: 'entertainment',
      type: 'expense',
      pattern: /\b(xem phim|rap|game|karaoke|du lich|choi|net|spotify|netflix|ve ca nhac)\b/i,
    },
    {
      categoryId: 'health',
      type: 'expense',
      pattern: /\b(thuoc|kham|benh vien|nha thuoc|gym|the thao|suc khoe|nha khoa|bac si)\b/i,
    },
    {
      categoryId: 'salary',
      type: 'income',
      pattern: /\b(luong|part time|lam them|tien cong)\b/i,
    },
    {
      categoryId: 'bonus',
      type: 'income',
      pattern: /\b(thuong|hoc bong|li xi)\b/i,
    },
    {
      categoryId: 'investment',
      type: 'income',
      pattern: /\b(dau tu|co phieu|chung khoan|lai tiet kiem|co tuc|crypto)\b/i,
    },
  ];

  let matchedCat: string | null = null;
  for (const item of keywordMap) {
    if (item.type === txType && item.pattern.test(norm)) {
      if (availableCategories.some((c) => c.id === item.categoryId && c.type === txType)) {
        matchedCat = item.categoryId;
        break;
      }
    }
  }

  // Detect relative date keyword ("hôm qua")
  let detectedDate: string | null = null;
  if (/\bhom qua\b/i.test(norm)) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    detectedDate = getLocalIsoDate(yesterday);
  }

  const hasDetectedAmount = detectedAmount !== null && detectedAmount > 0;

  return {
    hasDetectedAmount,
    amount: hasDetectedAmount ? detectedAmount : 0,
    type: txType,
    category: matchedCat,
    date: detectedDate,
    note: cleanText.slice(0, 140),
    confidence: hasDetectedAmount ? 'medium' : 'low',
    reason: hasDetectedAmount
      ? 'Đã phân tích câu nói tiếng Việt.'
      : 'Chưa thấy số tiền rõ ràng trong câu nói — bạn hãy nhập số tiền nhé.',
  };
}

/**
 * Analyzes natural Vietnamese voice/text input using Firebase AI Logic with
 * deterministic Vietnamese slang parser fallback (for offline or AI errors).
 */
export async function analyzeVoiceTranscript(
  transcriptText: string,
  availableCategories: Category[],
  options?: {
    generateContentFn?: GenerateContentFn;
    isOnline?: boolean;
    timeoutMs?: number;
  }
): Promise<AiCaptureResult> {
  const clean = transcriptText.trim();
  if (!clean) {
    return {
      hasDetectedAmount: false,
      amount: 0,
      type: 'expense',
      category: null,
      date: null,
      note: '',
      confidence: 'low',
      reason: 'Chưa có nội dung giọng nói để phân tích.',
    };
  }

  const localParsed = parseLocalVoiceTranscript(clean, availableCategories);

  const isOnline =
    options?.isOnline !== undefined
      ? options.isOnline
      : typeof navigator === 'undefined' || navigator.onLine !== false;

  if (!isOnline) {
    return {
      ...localParsed,
      reason: localParsed.hasDetectedAmount
        ? 'Đang ngoại tuyến — đã tự tách số tiền từ câu nói tiếng Việt.'
        : 'Đang ngoại tuyến & chưa thấy số tiền — bạn hãy nhập số tiền thủ công.',
    };
  }

  const today = getLocalIsoDate();
  const prompt = `Bạn là trợ lý phân tích câu nói ghi chép thu chi tiếng Việt của ứng dụng MoneyCare.
Hãy phân tích câu sau và CHỈ trả về 1 JSON duy nhất:
Câu người dùng: "${clean.replace(/"/g, '\\"')}"

Schema JSON:
{
  "hasDetectedAmount": boolean,
  "amount": number,
  "type": "expense" | "income",
  "category": string | null,
  "date": "YYYY-MM-DD" | null,
  "note": string,
  "confidence": "high" | "medium" | "low",
  "reason": string
}

QUY TẮC BẮT BUỘC:
1. Hiểu tiếng lóng tiền tệ Việt Nam: "45k" = 45000, "2 xị" = 200000, "1 củ rưỡi" = 1500000, "3 triệu 2" = 3200000. Nếu có nhiều khoản nhỏ trong 1 câu (VD: "ăn phở 45k, gửi xe 5k"), hãy cộng tổng = 50000.
2. Nếu câu nói KHÔNG chứa số tiền hợp lệ -> BẮT BUỘC "hasDetectedAmount": false và "amount": 0 (KHÔNG tự bịa số tiền). Giữ nội dung câu nói làm "note".
3. "category" khớp chính xác 1 ID sau (hoặc null):
${buildCategoriesPromptList(availableCategories)}
4. "date": hôm nay là ${today}. Chỉ điền "YYYY-MM-DD" nếu người dùng nhắc rõ ngày (VD: "hôm qua"), nếu không thì null.
5. "note": mô tả gọn gàng tiếng Việt.`;

  const generateFn = options?.generateContentFn || defaultGenerateContent;
  const timeoutMs = options?.timeoutMs ?? AI_SCAN_TIMEOUT_MS;

  try {
    const rawResponse = await runWithTimeout(generateFn([prompt]), timeoutMs);
    const parsed = parseAiCaptureJson(rawResponse, availableCategories);
    if (!parsed.note) {
      parsed.note = clean.slice(0, 140);
    }
    // If AI missed obvious slang amount that deterministic parser found reliably, prefer local slang amount ONLY if local found one and AI failed parsing
    if (!parsed.hasDetectedAmount && localParsed.hasDetectedAmount && parsed.reason?.includes('Không đọc được')) {
      return localParsed;
    }
    return parsed;
  } catch {
    return localParsed;
  }
}
