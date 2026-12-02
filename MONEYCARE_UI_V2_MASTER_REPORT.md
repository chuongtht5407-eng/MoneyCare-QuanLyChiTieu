# MONEYCARE — MASTER UI/UX REDESIGN V2 REPORT

> **Trạng thái:** Hoàn tất 7/7 Checkpoint trên toàn bộ 16 màn hình/tuyến giao diện — Đã vượt qua Build, 19/19 bộ Unit Test, kiểm thử Responsive trên 5 kích thước màn hình (`375px`, `390px`, `430px`, `768px`, `Desktop 1280px`) và kiểm thử Visual Quality Gate (16 cặp ảnh BEFORE / AFTER tại `390px`).  
> **Trạng thái Git / Cloud:** **CHƯA commit, CHƯA push GitHub, CHƯA deploy Firebase** — chờ người dùng nghiệm thu trực tiếp.

---

## 1. Tổng quan mục tiêu & kiến trúc hệ thống thiết kế V2 (Design System V2)

Toàn bộ giao diện MoneyCare được nâng cấp đồng bộ sang phong cách **Modern Premium Fintech V2** — sạch sẽ, có thứ bậc thị giác rõ ràng, tối ưu thao tác một tay cho sinh viên Việt Nam, đồng thời bảo toàn nhận diện xanh dương MoneyCare và 100% logic nghiệp vụ hiện hữu.

### Bảng màu chuẩn V2 (`web/src/styles/global.css`)

| Vai trò | Mã màu | Ứng dụng |
| --- | --- | --- |
| Primary Fintech Blue | `#315CF4` | Hero card, CTA chính, tab đang chọn, focus ring |
| Primary Hover / Deep | `#244AD4` / `#264AD4` | Trạng thái nhấn & gradient nhẹ cho Hero |
| Soft Blue Surface | `#EEF3FF` | Badge phụ, nền icon tích cực, pill trạng thái |
| Accent Sky | `#91B8FF` | Điểm nhấn tinh tế trên nền tối (Toast, Splash) |
| Canvas Background | `#F5F7FC` | Nền trang dịu mắt thay cho nền xám nhạt cũ |
| Card Surface | `#FFFFFF` | Thẻ `.fintech-card` phẳng sạch, viền mỏng `#E6ECF5` |
| Hairline Border | `#E6ECF5` | Phân tách nhẹ, không nặng viền hay bóng đậm |
| Primary Text | `#14213D` | Tiêu đề, số tiền, nhãn chính tương phản cao |
| Secondary Text | `#77849A` | Nhãn phụ, ngày tháng, gợi ý nhập liệu |
| Income / Success | `#16A67A` | Thu nhập (`+... đ`), đạt mục tiêu, an toàn |
| Expense / Danger | `#EF5258` | Chi tiêu (`-... đ`), vượt hạn mức, đăng xuất |
| Warning | `#E5951A` | Cảnh báo sắp chạm ngưỡng ngân sách, chuỗi Streak |

### Quy chuẩn Typography & Surface

- Áp dụng lớp tiện ích `.font-tabular` (`font-variant-numeric: tabular-nums`) cho toàn bộ số dư, số tiền, phần trăm ngân sách, XP, Streak và đồng hồ trạng thái để các chữ số thẳng hàng tuyệt đối.
- Áp dụng `.fintech-card` thống nhất (`border-radius: 20px`, nền `#FFFFFF`, viền `1px solid #E6ECF5`, bóng mềm `0 6px 20px -14px rgba(20, 33, 61, 0.16)`).
- Hỗ trợ tôn trọng `@media (prefers-reduced-motion: reduce)` trong `global.css`.

---

## 2. Kiểm kê đầy đủ tuyến đường & tiến độ 7 Checkpoint

Toàn bộ **16 tuyến đường / 14 trang độc lập** trong `web/src/app/router.tsx` (cộng 3 tab chính của Academy) đã được nâng cấp tuần tự và kiểm thử độc lập từng nhóm:

| Checkpoint | Nhóm màn hình | Routes | Trạng thái |
| --- | --- | --- | --- |
| **CP1** | Dashboard & Core Design System | `/home` | PASS |
| **CP2** | Lịch sử giao dịch & Thêm/Sửa giao dịch | `/transactions`, `/transactions/new`, `/transactions/:id/edit` | PASS |
| **CP3** | Thống kê & Ngân sách | `/analytics`, `/budget` | PASS |
| **CP4** | Cá nhân, Cài đặt & Common Modals/Toast | `/profile` | PASS |
| **CP5** | Trợ lý MoneyCare AI Chatbot | `/ai-assistant` | PASS |
| **CP6** | MoneyCare Academy (3 tab cố định) | `/academy`, `/academy?tab=roadmap`, `/academy?tab=advanced` | PASS |
| **CP7** | Splash, Onboarding 1–3, Đăng nhập, Đăng ký | `/`, `/splash`, `/onboarding/1..3`, `/login`, `/register` | PASS |

---

## 3. Chi tiết thay đổi UI/UX theo từng nhóm màn hình

### CP1 — Dashboard (`/home`)
- Loại bỏ tình trạng 3 thẻ gradient đậm xếp chồng gây nặng thị giác; giữ **duy nhất thẻ Số dư (`BalanceCard`)** làm điểm nhấn Hero Fintech Blue, chuyển thẻ Trợ lý MoneyCare AI và MoneyCare Academy sang `.fintech-card` nền trắng tinh tế.
- Sửa lỗi cắt chữ `"MoneyCare A..."` bằng bố cục hai hàng gọn gàng hiển thị đầy đủ `"MoneyCare Academy"` + badge cấp độ + XP/Streak rõ ràng.
- Chuẩn hóa màu Thu nhập sang `#16A67A` (thay cho chữ đen lẫn với tiêu đề), giữ Chi tiêu `#EF5258`, tăng khoảng thở đáy danh sách giao dịch gần đây để không bị nút `+` nổi của `BottomNavigation` che khuất.

### CP2 — Giao dịch (`/transactions`) & Thêm/Sửa giao dịch (`/transactions/new`, `/transactions/:id/edit`)
- Tạo mới `web/src/utils/transactionFormat.ts` (+ 5 unit test trong `transactionFormat.test.ts`):
  - Sửa triệt để lỗi hiển thị sai `"Hôm nay"` trên các giao dịch ngày cũ.
  - Sửa lỗi lệch ngày theo múi giờ UTC buổi sáng sớm bằng `getLocalIsoDate()`.
  - Định dạng nhập số tiền VND trực tiếp theo thời gian thực (`200000` → `200.000`, `inputMode="numeric"`).
- Nâng cấp thanh tìm kiếm không bị cắt placeholder trên `375px` và bổ sung bảng lọc nâng cao (`SlidersHorizontal`) hoạt động thật (lọc danh mục, sắp xếp, đặt lại bộ lọc).
- Hiển thị ngày giao dịch định dạng Việt Nam `dd/MM/yyyy` với 1 biểu tượng lịch duy nhất (loại bỏ lỗi 2 icon lịch chồng nhau).
- Giữ nguyên số tiền và ghi chú khi chuyển qua lại giữa tab `Chi tiêu ↔ Thu nhập`, bố trí nút CTA lưu cố định an toàn trên vùng đáy và chống nhấn gửi trùng.

### CP3 — Thống kê (`/analytics`) & Ngân sách (`/budget`)
- `FinanceBarChart.tsx`: thay bảng màu tím cũ (`#6C5CE7` / `#C4B5FD`) sang bảng màu ngữ nghĩa Fintech (`#16A67A` Thu nhập, `#EF5258` Chi tiêu) kèm trạng thái rỗng lịch sự.
- `ExpenseDonutChart.tsx`: bổ sung chú giải có giá trị tiền VND (`.font-tabular`) cùng badge phần trăm rõ ràng.
- `AnalyticsPage.tsx`: đồng bộ bộ chuyển kỳ (Tháng/Năm), thẻ tổng kết Thu/Chi/Dòng tiền ròng và nút truy cập nhanh `Ngân sách`.
- `BudgetPage.tsx`: nâng cấp thẻ tổng ngân sách Hero V2, sửa nhãn vượt ngân sách sang tông đỏ hồng dịu thay vì màu vàng sai ngữ nghĩa, chuẩn hóa lưới danh mục và bottom-sheet thiết lập hạn mức.

### CP4 — Cá nhân & Hệ thống phản hồi (`/profile`)
- Phân nhóm cài đặt mạch lạc thành **Quản lý tài chính** và **Ứng dụng & đồng bộ**, tách nút nguy hiểm **Đăng xuất** sang thẻ hành động viền đỏ riêng biệt tránh bấm nhầm.
- Đồng bộ `ConfirmDialog.tsx`, `Toast.tsx` (`#14213D/95` + điểm nhấn `#91B8FF`) và `LoadingState.tsx` (`#315CF4`).

### CP5 — Trợ lý MoneyCare AI (`/ai-assistant`)
- Khắc phục lỗi chiều cao `h-screen` bên trong `MobileFrame` (trước đây làm hụt phần đáy 36px) bằng `flex-1 min-h-0 overflow-hidden`, giúp khung chat cuộn mượt và thanh nhập liệu + disclaimer luôn nằm gọn trong khung màn hình trên cả Mobile lẫn Desktop.
- Nâng cấp `AIChatHeader` tối ưu cho `375px`, thay emoji `🤖` ở trạng thái chào mừng bằng biểu tượng Fintech `Sparkles`, nâng cấp `AIFinanceConsent` thành thẻ `.fintech-card` tinh gọn (xóa import dư `Info`), chuyển `AIChatSuggestions` sang danh sách thẻ gợi ý dễ chạm.
- Cải thiện `AIChatDrawer`: nút đổi tên & xóa hội thoại luôn hiển thị rõ ràng trên thiết bị cảm ứng (không ẩn `opacity-0` chờ hover chuột).
- Giữ nguyên 100% `useAIChat.ts`, `aiService.ts`, `aiConversationService.ts`, `financeContextBuilder.ts` và không gửi bất kỳ yêu cầu nào lên Gemini production.

### CP6 — MoneyCare Academy (`/academy`)
- Đồng bộ hệ thống màu V2 (`#315CF4`, `#F5F7FC`, `#14213D`, `#77849A`, `#E6ECF5`, `#16A67A`, `#EF5258`, `.fintech-card`, `.font-tabular`) trên `AcademyPage`, `AcademyHeader`, `AcademyOverviewCard`, `TodayMissionTab`, `RoadmapTab`, `RoadmapLessonView`, `HardCasesTab`.
- Bảo toàn tuyệt đối 100%: 3 tab cố định (`Hôm nay`, `Lộ trình`, `Hồ sơ khó`), linh vật Ví Bé, công thức XP/Level/Streak, Lộ trình 90 bài học tự do & cơ chế mở khóa chương, cùng toàn bộ 4 trò chơi mô phỏng tài chính (Boss Battle 200k, Gánh xôi khởi nghiệp, Mất việc bất ngờ, Thẻ tín dụng).

### CP7 — Splash, Onboarding 1–3, Đăng nhập, Đăng ký (`/`, `/splash`, `/onboarding/1..3`, `/login`, `/register`)
- Sửa lỗi tương phản thanh trạng thái (Status Bar) ở `SplashPage`: trong `MobileFrame.tsx`, trạng thái `darkStatusBar` chuyển sang nền `#244AD4` trùng khớp dải gradient Hero của Splash giúp `9:41`, Wifi, Pin hiển thị sắc nét trắng trên nền xanh; sửa chiều cao Splash từ `min-h-screen` sang `flex-1 min-h-0`.
- Thiết kế lại 3 màn hình `Onboarding1Page`, `Onboarding2Page`, `Onboarding3Page` với thẻ minh họa mini-UI Fintech sống động (Ví & giao dịch mẫu, Thanh tiến độ ngân sách, Biểu đồ tiết kiệm) cùng bộ đếm bước `01/03 → 03/03`.
- Nâng cấp `LoginPage` & `RegisterPage`: khung biểu mẫu đặt gọn trong thẻ trắng `.fintech-card`, banner lỗi/thành công có icon rõ ràng, giữ nguyên toàn bộ luồng xác thực `authService.ts` và nút ẩn/hiện mật khẩu của `TextInput`.

---

## 4. Bằng chứng trực quan BEFORE / AFTER (390×844px)

Tất cả 16 cặp ảnh trước và sau nâng cấp được chụp tự động trên trình duyệt Chromium thực qua CDP ở độ phân giải chuẩn mobile `390×844px` tại thư mục:
`C:\Users\thien\.gemini\antigravity-acp\brain\109ee3c3-83cd-42ee-b7d5-d9b7e30b6cdb\scratch\ui_refresh_v2\`

| STT | Màn hình | Ảnh BEFORE (`390px`) | Ảnh AFTER (`390px`) |
| --- | --- | --- | --- |
| 1 | Dashboard (`/home`) | `before_dashboard_390px.png` | `after_dashboard_390px.png` |
| 2 | Giao dịch (`/transactions`) | `before_transactions_390px.png` | `after_transactions_390px.png` |
| 3 | Thêm giao dịch (`/transactions/new`) | `before_add_transaction_390px.png` | `after_add_transaction_390px.png` |
| 4 | Thống kê (`/analytics`) | `before_analytics_390px.png` | `after_analytics_390px.png` |
| 5 | Ngân sách (`/budget`) | `before_budget_390px.png` | `after_budget_390px.png` |
| 6 | Cá nhân (`/profile`) | `before_profile_390px.png` | `after_profile_390px.png` |
| 7 | Trợ lý AI (`/ai-assistant`) | `before_ai_assistant_390px.png` | `after_ai_assistant_390px.png` |
| 8 | Academy — Hôm nay | `before_academy_today_390px.png` | `after_academy_today_390px.png` |
| 9 | Academy — Lộ trình | `before_academy_roadmap_390px.png` | `after_academy_roadmap_390px.png` |
| 10 | Academy — Hồ sơ khó | `before_academy_hardcases_390px.png` | `after_academy_hardcases_390px.png` |
| 11 | Splash (`/splash`) | `before_splash_390px.png` | `after_splash_390px.png` |
| 12 | Onboarding 1 (`/onboarding/1`) | `before_onboarding1_390px.png` | `after_onboarding1_390px.png` |
| 13 | Onboarding 2 (`/onboarding/2`) | `before_onboarding2_390px.png` | `after_onboarding2_390px.png` |
| 14 | Onboarding 3 (`/onboarding/3`) | `before_onboarding3_390px.png` | `after_onboarding3_390px.png` |
| 15 | Đăng nhập (`/login`) | `before_login_390px.png` | `after_login_390px.png` |
| 16 | Đăng ký (`/register`) | `before_register_390px.png` | `after_register_390px.png` |

---

## 5. Kết quả kiểm thử tự động & hồi quy toàn diện

### 5.1. Production Build (`cd web && npm run build`)
- `tsc -b && vite build`: **Exit Code 0**, **0 lỗi TypeScript**, build sạch 2.091 modules (`dist/assets/index-D8c7Ke1X.css` 72.16 kB, `dist/assets/index-Ci4h_i2q.js` 2,017.67 kB).

### 5.2. Unit Tests (19/19 bộ test PASS 100%)
1. `src/utils/finance.test.ts` — **PASS** (5/5 test sets)
2. `src/utils/financeContextBuilder.test.ts` — **PASS** (7/7 assertions)
3. `src/utils/transactionFormat.test.ts` — **PASS** (5/5 test sets)
4. `src/utils/authErrors.test.ts` — **PASS** (11/11 test cases)
5. `src/services/transactionService.test.ts` — **PASS** (CRUD + Validation + Sort)
6. `src/services/aiConversationService.test.ts` — **PASS** (4/4 CRUD tests)
7. `src/pages/transactionHistoryAndForm.test.ts` — **PASS** (5/5 UX filter/search tests)
8. `src/data/academyQuestions.test.ts` — **PASS** (4/4 tests)
9. `src/data/academyRoadmap.test.ts` — **PASS** (6/6 tests)
10. `src/services/academyRoadmapService.test.ts` — **PASS** (6/6 tests)
11. `src/services/academyService.test.ts` — **PASS** (4/4 tests)
12. `src/data/bossBattle200k.test.ts` — **PASS** (9/9 tests)
13. `src/services/bossBattleStorageService.test.ts` — **PASS** (6/6 tests)
14. `src/data/stickyRiceGame.test.ts` — **PASS** (8/8 tests)
15. `src/services/stickyRiceStorageService.test.ts` — **PASS** (5/5 tests)
16. `src/data/jobLossGame.test.ts` — **PASS** (8/8 tests)
17. `src/services/jobLossStorageService.test.ts` — **PASS** (4/4 tests)
18. `src/data/creditCardGame.test.ts` — **PASS** (5/5 tests)
19. `src/services/creditCardStorageService.test.ts` — **PASS** (4/4 tests)

### 5.3. Responsive & Runtime Console Regression (16 màn hình × 5 kích thước = 80 lượt kiểm tra)
Chạy `ui_v2_runner.mjs cp-all` ở chế độ cục bộ (`VITE_FIREBASE_API_KEY=your_api_key_here` — hoàn toàn cách ly khỏi Firebase Production):
- `375px` (iPhone SE / compact mobile): **PASS — 0 lỗi tràn ngang (horizontal overflow)**
- `390px` (iPhone 14 reference): **PASS — 0 lỗi tràn ngang**
- `430px` (iPhone Pro Max): **PASS — 0 lỗi tràn ngang**
- `768px` (Tablet): **PASS — 0 lỗi tràn ngang**
- `Desktop 1280px` (MobileFrame shell): **PASS — 0 lỗi tràn ngang**
- Runtime Console: **0 console errors, 0 uncaught page exceptions**.

---

## 6. Xác minh phạm vi an toàn (Zero Backend / Logic Tampering)

Kiểm tra trực tiếp bằng `git status --short`:
- **43 tệp giao diện/CSS đã cập nhật** (`web/src/styles/global.css`, `web/src/components/**`, `web/src/pages/**`).
- **2 tệp tiện ích định dạng giao dịch & kiểm thử mới** (`web/src/utils/transactionFormat.ts`, `web/src/utils/transactionFormat.test.ts`).
- **0 thay đổi** tại tất cả các tệp nhạy cảm và lõi nghiệp vụ:
  - `web/firestore.rules`, `firebase.json`, `.firebaserc`
  - `web/src/lib/firebase.ts`
  - Toàn bộ `web/src/services/*.ts` (Auth, Transactions, Budgets, Categories, AI Service, AI Conversation, Academy, Roadmap, 4 Game Storages)
  - Toàn bộ `web/src/data/*.ts` (20 câu hỏi, 90 bài lộ trình, 4 engine trò chơi Hồ sơ khó)
  - Toàn bộ `web/src/hooks/*.ts` và `web/src/utils/finance.ts`, `financeContextBuilder.ts`, `authErrors.ts`
  - `web/src/app/router.tsx`, `web/src/app/ProtectedRoute.tsx`

---

## 7. Danh sách tệp đã chỉnh sửa & tạo mới

### Tệp chỉnh sửa (43 tệp)
- `web/src/styles/global.css`
- `web/src/components/MobileFrame.tsx`
- `web/src/components/BottomNavigation.tsx`
- `web/src/components/BalanceCard.tsx`
- `web/src/components/FinanceSummaryCard.tsx`
- `web/src/components/BudgetProgress.tsx`
- `web/src/components/TransactionItem.tsx`
- `web/src/components/Toast.tsx`
- `web/src/components/layout/PageHeader.tsx`
- `web/src/components/common/PrimaryButton.tsx`
- `web/src/components/common/TextInput.tsx`
- `web/src/components/common/EmptyState.tsx`
- `web/src/components/common/ConfirmDialog.tsx`
- `web/src/components/common/LoadingState.tsx`
- `web/src/components/finance/FinanceBarChart.tsx`
- `web/src/components/finance/ExpenseDonutChart.tsx`
- `web/src/components/ai/AIChatHeader.tsx`
- `web/src/components/ai/AIChatDrawer.tsx`
- `web/src/components/ai/AIChatInput.tsx`
- `web/src/components/ai/AIChatLoading.tsx`
- `web/src/components/ai/AIChatMessage.tsx`
- `web/src/components/ai/AIChatSuggestions.tsx`
- `web/src/components/ai/AIFinanceConsent.tsx`
- `web/src/components/academy/AcademyHeader.tsx`
- `web/src/components/academy/AcademyOverviewCard.tsx`
- `web/src/components/academy/TodayMissionTab.tsx`
- `web/src/components/academy/RoadmapTab.tsx`
- `web/src/components/academy/RoadmapLessonView.tsx`
- `web/src/components/academy/HardCasesTab.tsx`
- `web/src/pages/DashboardPage.tsx`
- `web/src/pages/TransactionHistoryPage.tsx`
- `web/src/pages/TransactionFormPage.tsx`
- `web/src/pages/AnalyticsPage.tsx`
- `web/src/pages/BudgetPage.tsx`
- `web/src/pages/ProfilePage.tsx`
- `web/src/pages/AIAssistantPage.tsx`
- `web/src/pages/AcademyPage.tsx`
- `web/src/pages/SplashPage.tsx`
- `web/src/pages/Onboarding1Page.tsx`
- `web/src/pages/Onboarding2Page.tsx`
- `web/src/pages/Onboarding3Page.tsx`
- `web/src/pages/LoginPage.tsx`
- `web/src/pages/RegisterPage.tsx`

### Tệp tạo mới
- `web/src/utils/transactionFormat.ts`
- `web/src/utils/transactionFormat.test.ts`
- `MONEYCARE_UI_V2_MASTER_REPORT.md`

---

## 8. Giới hạn kiểm thử trung thực & Bước tiếp theo

- Các bài kiểm thử E2E/Responsive chạy ở chế độ cục bộ cách ly để **không ghi dữ liệu thử nghiệm vào Cloud Firestore thật** và **không gọi live Gemini API**. Luồng Firebase Auth, Firestore Sync và Firebase AI Logic thật vẫn giữ nguyên 100% mã nguồn sản xuất đã được kiểm chứng từ các giai đoạn trước.
- **Sẵn sàng nghiệm thu:** Bạn có thể chạy `cd web && npm run dev` để trải nghiệm trực tiếp toàn bộ 16 màn hình V2. Khi bạn xác nhận hài lòng, tôi sẽ tiến hành commit/push GitHub theo yêu cầu.
