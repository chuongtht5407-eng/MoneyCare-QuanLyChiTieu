# BÁO CÁO NGHIỆM THU – MONEYCARE V3: QUÉT AI (CHỤP / TẢI ẢNH / GHI ÂM) + VỊ TRÍ + SAO KÊ LỊCH ẢNH

> **Trạng thái:** Đã hoàn tất Checkpoints 0 → 6, vượt qua 100% Build, Unit Tests (17/17 file) và Headless Chrome Interactive/Responsive/Offline QA (`375px / 390px / 430px`).  
> **An toàn Git & Deploy:** Chưa chạy `git commit`, chưa `git push`, chưa `firebase deploy`, chưa sửa hay deploy `web/firestore.rules` — dừng lại chờ người dùng nghiệm thu trực tiếp.

---

## 1. Kết Quả Audit `web/firestore.rules` & Kiến Trúc Lưu Ảnh / Vị Trí An Toàn

### Audit `web/firestore.rules`
- Rule cho `match /users/{userId}/transactions/{txId}` hiện yêu cầu:
  - `type in ['income', 'expense']`
  - `amount is number && amount > 0`
  - `date is string`
  - `note` tùy chọn (`string && size() <= 500`)
- Rule **KHÔNG** khóa danh sách trường bằng `hasOnly(...)`.

### Thiết kế lưu trữ ảnh & vị trí (0 `permission-denied`, 0 phí Storage, 100% Offline PWA)
- Toàn bộ ảnh đã nén (`fullDataUrl` tối đa `720px` JPEG `0.70`, `thumbnailDataUrl` crop vuông `160x160px` JPEG `0.65`) và dữ liệu GPS chi tiết (`lat`, `lng`, `label`, `googleMapsUrl`) được lưu cục bộ trong **IndexedDB** (`moneycare_tx_media_v1`) theo khóa phân tách UID `${uid}::${transactionId}` qua `web/src/services/transactionMediaService.ts`.
- Document giao dịch trên Firestore chỉ giữ tùy chọn metadata cực nhẹ (`hasReceiptPhoto?: boolean`, `locationLabel?: string`, tự loại bỏ mọi field `undefined` trước khi `addDoc`/`updateDoc`).
- Khi xóa giao dịch (`deleteTransaction`), bản ghi ảnh/vị trí tương ứng trong IndexedDB tự động bị dọn sạch.
- **Lưu ý cho tương lai (đồng bộ ảnh đa thiết bị):** Hiện ảnh hóa đơn và tọa độ đầy đủ lưu theo từng thiết bị trên IndexedDB (miễn phí 100%, không cần gói Blaze). Nếu sau này muốn đồng bộ ảnh hóa đơn giữa nhiều điện thoại/máy tính, chỉ cần bật Firebase Storage (lưu `photoPath`/`photoUrl`) và cập nhật `firestore.rules` + `storage.rules` kiểm tra kích thước/MIME ảnh theo `uid`.

---

## 2. Danh Sách File Tạo Mới & Chỉnh Sửa

### File mới tạo (13 file nguồn + test + theo dõi)
1. `web/src/utils/imageCompression.ts` — Nén ảnh HTML5 Canvas (`aiPayloadBase64` 1024px/0.78, `fullDataUrl` 720px/0.70, `thumbnailDataUrl` 160x160/0.65, `captureCompressedFromVideo`).
2. `web/src/services/transactionMediaService.ts` — Kho lưu ảnh & vị trí IndexedDB theo UID, hỗ trợ sự kiện cập nhật reactive và fallback an toàn cho môi trường không có IndexedDB.
3. `web/src/services/locationService.ts` — Xin GPS theo nhu cầu (on-demand), tạo link Google Maps miễn phí (`https://www.google.com/maps?q=lat,lng`), reverse-geocode OSM Nominatim miễn phí với timeout 4 giây, fallback tọa độ gọn khi offline.
4. `web/src/services/aiCaptureService.ts` — Tái sử dụng đúng `getMoneyCareAIInstance()` + `MONEYCARE_GEMINI_MODEL` (`gemini-3.5-flash-lite`) từ `aiService.ts`, enforce quy tắc chống bịa số tiền (`hasDetectedAmount !== true => amount === 0`), bộ phân tích tiếng lóng tiền Việt (`45k`, `200k`, `2 xị`, `2 xị rưỡi`, `1 củ rưỡi`, `3 triệu 2`, `3.492.000đ`, cộng nhiều khoản) và fallback offline.
5. `web/src/utils/calendarUtils.ts` — Sinh lưới lịch tháng chuẩn Thứ 2 → Chủ nhật (`T2–CN`), xử lý chuẩn năm nhuận, gom giao dịch theo ngày và format số tiền gọn (`-3,5tr`, `-45k`, `+3tr`).
6. `web/src/components/transactions/CategoryIcon.tsx` — Renderer icon Lucide dùng chung cho toàn bộ danh mục MoneyCare.
7. `web/src/components/transactions/CategoryBottomSheet.tsx` — Bottom Sheet chọn danh mục phong cách Blue Horizon V3 (`×` / `✓`), chia 3 nhóm Chi tiêu (`Cố định`, `Thiết yếu`, `Hưởng thụ`) đủ 8 mục không bị cắt chữ, 4 mục Thu nhập, danh mục tùy chỉnh và nút `+ Tạo danh mục mới`.
8. `web/src/components/transactions/AiCaptureCameraView.tsx` — Màn hình 1: Camera trực tiếp (`getUserMedia` environment) với khung ngắm góc xanh dương, nút Zoom / Flash / Đổi camera theo capability thiết bị, dọn `track.stop()` triệt để khi chụp/chuyển tab/thoát màn hình, fallback mượt khi không có camera (`Mở camera hệ thống` + `Chọn ảnh từ máy`), cùng 3 nút đáy `Tải ảnh · Chụp · Ghi âm` (Web Speech API `vi-VN` + ô nhập nhanh tiếng Việt tự nhiên).
9. `web/src/components/transactions/AiTransactionReviewView.tsx` — Màn hình 2: Xem trước ảnh, badge trạng thái AI thông minh (`AI đang quét...` / `AI đã quét` / `Đã lưu ảnh • Nhập số tiền`), pill `Chi tiêu / Thu nhập`, chip nhanh Danh mục / Ngày / Vị trí (GPS, sửa tên, mở Google Maps, xóa), ô nhập tiền VND dùng chung `applyVndInputEdit`, ghi chú và nút `Lưu giao dịch`.
10. `web/src/components/transactions/PhotoCalendarView.tsx` — Màn hình 4: Lưới Lịch ảnh `T2–CN`, ô ngày hiển thị thumbnail + huy hiệu `+N` / icon danh mục fallback / nút `+` tạo nhanh giao dịch đúng ngày, công tắc `Hiển thị số tiền hàng ngày` lưu `localStorage`.
11. `web/src/components/transactions/DayTransactionsBottomSheet.tsx` — Bottom Sheet sao kê chi tiết trong ngày (tổng thu/chi ngày, ảnh thumbnail bấm phóng to Lightbox, nút mở Google Maps, nút Sửa và Xóa kèm xác nhận).
12. `web/src/services/aiCaptureAndCalendar.test.ts` — Bộ unit test tự động cho AI Capture, anti-hallucination, tiếng lóng tiền Việt, Lịch ảnh, Amount Input `0 đ`, Location & Media IndexedDB.
13. `MONEYCARE_AI_CAPTURE_CHECKPOINTS.md` & `MONEYCARE_AI_CAPTURE_REPORT.md` — File theo dõi checkpoint & báo cáo nghiệm thu.

### File chỉnh sửa tối thiểu (6 file)
1. `web/src/types/transaction.ts` — Thêm `TransactionLocation`, `TransactionMediaRecord`, và field tùy chọn `hasReceiptPhoto?: boolean`, `locationLabel?: string`.
2. `web/src/services/aiService.ts` — Export `MONEYCARE_GEMINI_MODEL` (`gemini-3.5-flash-lite`) và `getMoneyCareAIInstance()` (giữ nguyên 100% logic Trợ lý AI chat).
3. `web/src/services/transactionService.ts` — Giữ metadata tùy chọn an toàn (strip `undefined`) và tự dọn IndexedDB media khi `deleteTransaction`.
4. `web/src/pages/TransactionFormPage.tsx` — Tích hợp thanh chọn `Quét AI | Nhập tay` cho giao dịch mới, hỗ trợ `?date=YYYY-MM-DD`, giữ nguyên 100% form Nhập tay & chế độ Sửa giao dịch (có xem/đổi/xóa ảnh & vị trí kèm Lightbox).
5. `web/src/components/TransactionItem.tsx` — Thêm nhãn nhỏ `📷` (mở Lightbox) và `📍` (mở Google Maps) khi giao dịch có đính kèm.
6. `web/src/pages/TransactionHistoryPage.tsx` — Thêm nút chuyển đổi `[Danh sách | Lịch ảnh]` trên header xanh dương, kết nối `PhotoCalendarView`, `DayTransactionsBottomSheet` và Lightbox toàn màn hình.

---

## 3. Hành Vi Thực Tế Của Các Luồng Chính

| Luồng / Tình huống | Hành vi đã kiểm chứng |
|---|---|
| **Ảnh hóa đơn / chuyển khoản rõ tiền** | Gửi ảnh nén `1024px` JPEG `0.78` qua Firebase AI Logic (`gemini-3.5-flash-lite`), tự điền Số tiền, Loại (`Chi tiêu`/`Thu nhập`), Danh mục, Ngày, Ghi chú ngắn và hiện badge `AI đã quét`. |
| **Ảnh chụp tự do (món ăn, đồ vật... không có giá)** | Enforce nghiêm ngặt `hasDetectedAmount !== true => amount === 0`. Hiển thị `0 đ` + badge `Đã lưu ảnh • Nhập số tiền`, tuyệt đối không bịa số tiền; vẫn lưu ảnh làm kỷ niệm/chứng từ. Khi gõ số mới từ `0 đ` (vd: `55000`), tự chuyển thành `55.000` (không dính `055.000`). |
| **Ghi âm / Nhập câu tiếng Việt tự nhiên** | Hỗ trợ Web Speech API (`vi-VN`) và ô nhập câu tự nhiên (VD: `"Sáng ăn phở 45k, gửi xe 5k"`). Gửi AI phân tích khi online, tự fallback sang bộ parser tiếng lóng tiền Việt khi offline (`45k`, `2 xị`, `1 củ rưỡi`, `3 triệu 2`, cộng nhiều khoản -> `50.000 đ`, danh mục `Ăn uống`). |
| **Gắn vị trí & mở Google Maps** | Chỉ xin quyền GPS khi người dùng bấm `Thêm vị trí`. Dùng Nominatim miễn phí lấy địa chỉ ngắn gọn (timeout 4 giây, fallback tọa độ khi offline), tạo link `https://www.google.com/maps?q=lat,lng` miễn phí, cho phép sửa nhãn/xóa và mở trực tiếp trên Google Maps ở cả Danh sách & Lịch ảnh. |
| **Thiết bị không có camera / từ chối quyền** | Không crash hay màn hình đen: tự động hiển thị giao diện fallback Blue Horizon với 2 nút `Mở camera hệ thống` (`capture="environment"`) và `Chọn ảnh từ máy`, vẫn dùng `Ghi âm` và `Nhập tay` bình thường. |
| **Mất mạng (Offline PWA)** | App tải mượt từ Service Worker; ảnh/vị trí vẫn nén và lưu IndexedDB bình thường; ảnh mới fallback `0 đ` cho nhập tay; giọng nói fallback parser tiếng lóng cục bộ; Lịch ảnh & Lightbox xem offline 100%. |

---

## 4. Kết Quả Build & Kiểm Thử Tự Động

### 4.1. TypeScript & Production Build
- Lệnh: `node node_modules/typescript/bin/tsc -b && node node_modules/vite/bin/vite.js build`
- Kết quả: **PASS** — Exit code `0`, `0` lỗi TypeScript, build thành công `dist/assets/index-*.js` & `dist/assets/index-*.css`.

### 4.2. Unit Tests (17/17 file PASS — 100%)
- **Mới:** `npx tsx src/services/aiCaptureAndCalendar.test.ts` — **6/6 test suites PASS** (bao gồm sửa lỗi regex dấu phẩy sau `45k,` được phát hiện ngay khi chạy test).
- **Regression toàn bộ hệ thống (16/16 file PASS):**
  - `src/utils/finance.test.ts` — PASS
  - `src/utils/financeContextBuilder.test.ts` — PASS
  - `src/utils/transactionFormat.test.ts` — PASS
  - `src/utils/pwaPolicy.test.ts` — PASS
  - `src/services/academyService.test.ts` — PASS
  - `src/data/academyRoadmap.test.ts` & `src/services/academyRoadmapService.test.ts` — PASS
  - `src/services/hardCasesArcade.test.ts` — PASS
  - `bossBattle200k`, `stickyRiceGame`, `jobLossGame`, `creditCardGame` (cả engine & storage tests) — 8/8 PASS

---

## 5. Kết Quả QA Responsive & Tương Tác Trực Tiếp (Headless Chrome CDP — Offline PWA)

Kiểm thử thực tế trên `vite preview` qua Chrome DevTools Protocol ở 3 kích thước mobile **`375×812`**, **`390×844`**, **`430×932`** ở chế độ **Offline** sau khi Service Worker kích hoạt (`swState: "activated"`):

- **Tràn ngang (Horizontal Overflow):** `0px` tràn ngang trên tất cả màn hình (Màn 1 Quét AI, Màn 2 AI Review, Màn 3 Bottom Sheet Danh mục, Màn 4 Lịch ảnh) ở cả 3 kích thước `375px`, `390px`, `430px`.
- **Bottom Sheet Danh mục (Màn 3):** Đủ 8/8 danh mục Chi tiêu (`Tiền trọ`, `Hóa đơn`, `Ăn uống`, `Di chuyển`, `Sức khỏe`, `Mua sắm`, `Giải trí`, `Chi khác`) + nút `+ Tạo danh mục mới`, **0 pill bị cắt chữ hay tràn viền** trên cả `375px / 390px / 430px`.
- **Chuyển đổi `Quét AI | Nhập tay`:** Form Nhập tay giữ nguyên 100% (`Chi tiêu / Thu nhập`, chip `50K–1M`, gõ `4000000` -> `4.000.000`).
- **Luồng Ảnh tự do -> Lưu -> Lightbox -> Lịch ảnh:** Ảnh hiển thị `0 đ` (không bịa tiền), nhập `055000` -> `55.000`, lưu thành công và chuyển về `/transactions`; nhãn `📷` mở Lightbox phóng to mượt mà; tab `Lịch ảnh` hiển thị thumbnail + tổng ngày `-105k`; công tắc `Hiển thị số tiền hàng ngày` ẩn/hiện đúng và lưu `localStorage`; chạm ô ngày mở Bottom Sheet chi tiết; chạm ô ngày trống `+` điều hướng đúng `/transactions/new?date=YYYY-MM-DD`.
- **Luồng Giọng nói offline:** `"Sáng ăn phở 45k, gửi xe 5k"` tự điền `50.000` và lưu thành công.
- **Thanh Bottom Navigation:** Giữ nguyên chính xác **5 nút** (`Trang chủ`, `Giao dịch`, `Thêm giao dịch`, `Thống kê`, `Cá nhân`), không bị đè hay che khuất.
- **Lỗi Runtime / Console:** `0` page errors, `0` console errors.

---

## 6. Xác Nhận Ràng Buộc An Toàn
- **KHÔNG** thay đổi `web/firestore.rules` và **KHÔNG** deploy rules.
- **KHÔNG** sửa `web/src/components/BottomNavigation.tsx` (giữ nguyên 5 nút).
- **KHÔNG** tạo API key ngoài, **KHÔNG** đổi model Gemini (`gemini-3.5-flash-lite`), **KHÔNG** tắt App Check.
- **KHÔNG** đụng vào logic số dư, Ngân sách, Thống kê, Trang chủ, Cá nhân, MoneyCare Academy, XP/Level/Streak, Lộ trình 90 bài hay 4 mini-game Hồ sơ khó.
- **KHÔNG** chạy `git commit`, `git push` hay `firebase deploy`.
