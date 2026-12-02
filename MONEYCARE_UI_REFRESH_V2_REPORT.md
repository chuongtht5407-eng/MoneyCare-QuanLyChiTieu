# MONEYCARE UI REFRESH V2 – PREMIUM FINTECH REDESIGN REPORT

- **Ngày thực hiện:** 2026-11-28
- **Phạm vi:** Nâng cấp UI/UX chuẩn Fintech cho 3 màn hình trọng tâm (**Dashboard**, **Trang Giao dịch**, **Trang Thêm/Sửa giao dịch**) và các component dùng chung trực tiếp, không thay đổi nghiệp vụ tài chính hay các module khác.

---

## 1. Những lỗi UI/UX đã phát hiện khi Audit (từ 3 ảnh gốc & mã nguồn)

1. **Quá nhiều khối gradient nặng xếp chồng trên Dashboard:** 3 thẻ liên tiếp (`BalanceCard` xanh đậm, `MoneyCare AI` xanh sáng, `MoneyCare Academy` xanh–tím) đều có độ bão hòa cao, triệt tiêu thứ bậc thị giác.
2. **Tiêu đề `MoneyCare Academy` bị cắt chữ (`"MoneyCare A..."`) trên Dashboard:** Do nhãn `CẤP 2` và nút `Bắt đầu học >` chiếm quá nhiều chiều ngang ở viewport 375–390px.
3. **Màu số tiền Thu nhập không đồng nhất trên Dashboard:** Card `Thu nhập` hiển thị số tiền màu đen (`#16163F`) trong khi `Chi tiêu` hiển thị màu đỏ (`#EF4444`).
4. **Lỗi nhãn ngày `"Hôm nay"` bị đóng băng (stale) ở Trang Giao dịch:** Các giao dịch thuộc nhóm `Hôm qua, 27/11` và `26/11/2026` vẫn hiển thị dòng phụ `"Hôm nay"` bên dưới tên danh mục do `TransactionFormPage` lưu chuỗi tĩnh `'Hôm nay'` vào `formattedTime` và `TransactionItem` render nguyên chuỗi cũ đó.
5. **Lỗi lệch múi giờ UTC ở ngày giao dịch:** `new Date().toISOString().split('T')[0]` có thể trả về ngày hôm qua trong khung giờ `00:00–06:59` giờ Việt Nam (`UTC+7`).
6. **Ô tìm kiếm bị cắt placeholder ở Trang Giao dịch:** `"Tìm theo danh mục, ghi chú (có/không d"` bị cắt cụt; đồng thời nút bộ lọc `SlidersHorizontal` chưa có trạng thái hoặc hành động tương tác.
7. **Khối chọn tháng & Tổng thu/chi rời rạc:** Bộ chọn tháng chiếm nhiều chiều cao, trong khi dòng `+10.590.300 đ` / `-6.200.000 đ` nằm trơ không có nhãn (`Tổng thu` / `Tổng chi`).
8. **Trang Thêm giao dịch chưa tối ưu nhập tiền & ngày Việt Nam:**
   - Ô nhập tiền dùng `type="number"` hiển thị `200000` không có dấu chấm phân tách, phải lặp lại dòng `200.000 đ` bên dưới.
   - Ô ngày hiển thị định dạng Mỹ `11/28/2026` và xuất hiện **2 icon lịch** cùng lúc (icon Lucide bên trái + icon native của trình duyệt bên phải).
   - Các nút tiền nhanh `50K..1M` kích thước chưa đồng đều; nút `EmptyState` cũ dùng tông tím `#6C5CE7` lệch bảng màu MoneyCare.

---

## 2. Phong cách thiết kế đã áp dụng (Premium Fintech V2)

- **Bảng màu đồng nhất (`web/src/styles/global.css`):**
  - Primary: `#315CF4` (Hover: `#264FD8`, Dark: `#2246C8`, Soft tint: `#EEF3FF`)
  - Accent Blue: `#91B8FF`
  - Background: `#F5F7FC`
  - Surface: `#FFFFFF` (Border `#E6ECF5`, Muted `#EFF3FA`)
  - Main Text: `#14213D` | Secondary Text: `#77849A`
  - Income: `#16A67A` | Expense: `#EF5258` | Warning: `#E5951A`
- **Hệ thống thị giác:**
  - Typography `Be Vietnam Pro` kèm `.font-tabular` (`font-variant-numeric: tabular-nums`) cho mọi con số tài chính để căn thẳng hàng sắc nét.
  - Spacing chuẩn 4/8px, phân cấp border radius rõ ràng (`22px` hero card, `18–20px` surface card, `14px` input/button, `10–12px` chip/segment).
  - Lớp `.fintech-card` sử dụng shadow mềm tinh tế, chỉ giữ **1 khối xanh chủ đạo duy nhất** là `BalanceCard`.
  - Đầy đủ trạng thái `hover`, `focus-visible`, `active`, `disabled`, `loading` và tuân thủ `@media (prefers-reduced-motion: reduce)`.

---

## 3. Các file đã chỉnh sửa & tạo mới

### File tạo mới (2 files)
1. `web/src/utils/transactionFormat.ts` — Pure helper xử lý ngày theo lịch địa phương (`getLocalIsoDate`), định dạng `dd/MM/yyyy` (`formatVietnameseDateDisplay`), nhãn nhóm & phụ đề giao dịch trung thực không bị stale `"Hôm nay"` (`formatTransactionDateGroupLabel`, `formatTransactionSubtitle`), và parser/formatter số tiền VND trực tiếp (`parseAndFormatVndInput`).
2. `web/src/utils/transactionFormat.test.ts` — Unit tests kiểm chứng toàn bộ hàm ngày/tiền ở trên.

### File chỉnh sửa (14 files)
1. `web/src/styles/global.css` — Cập nhật design tokens V2, `.font-tabular`, `.fintech-card`, `.animate-balance-reveal`, `prefers-reduced-motion`.
2. `web/src/components/MobileFrame.tsx` — Đồng bộ nền `#F5F7FC` và chữ thanh trạng thái `#14213D`.
3. `web/src/components/layout/PageHeader.tsx` — Header sticky mờ nền `#F5F7FC/95`, nút quay lại và typography tinh tế.
4. `web/src/components/common/PrimaryButton.tsx` — Nút CTA V2 (`#315CF4`), shadow cân đối, `focus-visible`, loading spinner.
5. `web/src/components/common/TextInput.tsx` — Input V2 đồng bộ viền `#E6ECF5`, focus ring `#315CF4`, báo lỗi `#EF5258`.
6. `web/src/components/common/EmptyState.tsx` — Đổi tông tím cũ sang xanh MoneyCare `#EEF3FF` / `#315CF4`, hỗ trợ nút hành động tùy chọn.
7. `web/src/components/BottomNavigation.tsx` — Tinh chỉnh màu active `#315CF4`, nét icon đồng đều, shadow nút `+` nổi cân đối, giữ nguyên 5 mục và toàn bộ route.
8. `web/src/components/BalanceCard.tsx` — Hero card xanh Fintech tinh tế hơn, nhãn + badge `VND`, nút ẩn/hiện số dư, `tabular-nums`, hiệu ứng chuyển nhẹ khi đổi số dư.
9. `web/src/components/FinanceSummaryCard.tsx` — 2 thẻ trắng sạch, số tiền **Thu nhập màu xanh `#16A67A`** và **Chi tiêu màu đỏ `#EF5258`**, căn chỉnh nhất quán.
10. `web/src/components/BudgetProgress.tsx` — Thanh tiến độ mượt, badge phần trăm dịu mắt, dòng thông báo vượt hạn mức dễ đọc không quá chói.
11. `web/src/components/TransactionItem.tsx` — Icon danh mục đồng bộ nét & kích thước, phụ đề ngày/ghi chú tính động trung thực từ `tx.date`, số tiền căn phải không tràn.
12. `web/src/pages/DashboardPage.tsx` — Cân chỉnh Header, thứ bậc Hero → Thu/Chi → Trợ lý AI & Academy (dạng surface card gọn, không cắt chữ `MoneyCare Academy`) → Ngân sách → Giao dịch gần đây có khoảng trống an toàn phía trên BottomNavigation.
13. `web/src/pages/TransactionHistoryPage.tsx` — Thanh tìm kiếm gọn kèm nút xóa nhanh, nút bộ lọc mở bảng lọc nhanh (Sắp xếp + Danh mục) có badge trạng thái, segmented control cân đối, thẻ gộp chọn tháng + Tổng thu/Tổng chi rõ nhãn, nhóm ngày trung thực và EmptyState đẹp.
14. `web/src/pages/TransactionFormPage.tsx` — Nhập số tiền phân tách hàng nghìn trực tiếp (`200000` → `200.000` + `đ`), `inputMode="numeric"`, 5 nút tiền nhanh bằng nhau, lưới danh mục 4 cột rõ trạng thái chọn, chọn ngày hiển thị chuẩn Việt Nam `dd/MM/yyyy` (1 icon lịch, không lệch múi giờ), bảo toàn dữ liệu khi đổi Thu/Chi, thanh CTA lưu sticky an toàn chống nhấn đúp.

---

## 4. Những thay đổi ở Dashboard

- **Header:** Avatar viền xanh mảnh tinh tế, lời chào & tên hiển thị rõ nét, nút thông báo có hover/focus/active rõ ràng.
- **Card Số dư:** Làm sạch nền xanh hiện đại hơn, giảm cảm giác khối nặng, thêm badge `VND`, giữ nguyên nút ẩn/hiện số dư và định dạng VND.
- **MoneyCare AI & MoneyCare Academy:** Chuyển từ khối gradient lớn sang thẻ trắng Fintech đồng bộ với icon mềm `#EEF3FF` / `#315CF4`; **sửa triệt để lỗi cắt chữ `"MoneyCare A..."`** — hiển thị đầy đủ `MoneyCare Academy`, `Cấp 2`, `170 XP • 2 ngày` từ dữ liệu thật và giữ nguyên điều hướng `/ai-assistant`, `/academy`.
- **Thu nhập & Chi tiêu:** Sửa số tiền Thu nhập sang xanh `#16A67A`, Chi tiêu đỏ `#EF5258`, cùng font `tabular-nums`.
- **Ngân sách tháng:** Giữ nguyên giá trị phần trăm thực tế, tinh chỉnh badge và thông báo vượt mức dễ nhìn hơn.
- **Giao dịch gần đây:** Hiển thị ngày trung thực + ghi chú ngắn gọn, tăng `pb-9` để nút `+` không đè lên dòng cuối.

---

## 5. Những thay đổi ở Trang Giao dịch

- **Header:** Thêm badge đếm số giao dịch (`X mục`) tinh gọn.
- **Tìm kiếm & Bộ lọc:** Placeholder `"Tìm danh mục, ghi chú..."` hiển thị trọn vẹn (không bị cắt), thêm nút xóa nhanh `(×)`. Nút bộ lọc `SlidersHorizontal` hoạt động thật: mở/đóng bảng lọc theo **Sắp xếp** (`Mới nhất` / `Số tiền cao nhất`) và **Danh mục**, có chấm đếm số bộ lọc đang bật và nút `Đặt lại`.
- **Segmented control:** `Tất cả / Thu nhập / Chi tiêu` cân đối, phân biệt màu rõ ràng (`#315CF4` / `#16A67A` / `#EF5258`).
- **Chọn tháng & Tổng thu/chi:** Gộp trong 1 thẻ trắng thống nhất với nhãn `Tổng thu` (`+... đ`) và `Tổng chi` (`-... đ`).
- **Sửa lỗi nhất quán nhãn ngày:** Dùng lịch địa phương cho tiêu đề nhóm (`Hôm nay, 28/11`, `Hôm qua, 27/11`, `26/11/2026`) và tính phụ đề dòng giao dịch từ `tx.date` — **không còn hiện `"Hôm nay"` trên các giao dịch hôm qua hoặc cũ hơn**, không sửa dữ liệu gốc trong database.
- **Empty State:** Đồng bộ tông xanh dương kèm nút `Xóa bộ lọc` hoặc `Thêm giao dịch mới`.

---

## 6. Những thay đổi ở Trang Thêm / Sửa giao dịch

- **Header:** Nút quay lại tròn tinh tế, tiêu đề tự động `Thêm giao dịch` / `Sửa giao dịch`, nút xóa giữ nguyên ConfirmDialog.
- **Chuyển Chi tiêu / Thu nhập:** Segmented control mượt, bảo toàn 100% số tiền, ngày và ghi chú người dùng đã nhập (chỉ đổi danh mục nếu không cùng loại).
- **Nhập số tiền trực tiếp (`200.000 đ`):** Ô nhập lớn dùng `inputMode="numeric"`, tự định dạng dấu chấm hàng nghìn theo tiếng Việt khi gõ/xóa/dán (`200000` → `200.000`, `"250.000 đ"` → `250.000`), xử lý số 0 đầu và ký tự không hợp lệ, kèm đơn vị `đ` duy nhất và nút `Xóa` nhanh; khi lưu vẫn gửi đúng số nguyên VND vào service.
- **Nút tiền nhanh:** 5 nút `50K`, `100K`, `200K`, `500K`, `1M` chia đều `grid-cols-5`, nổi bật xanh nhẹ khi trùng mức đang nhập.
- **Danh mục:** Lưới 4 cột tinh tế, icon đồng bộ, mục đang chọn có viền xanh `#315CF4`, nền `#EEF3FF` và dấu tick nhỏ; giữ nguyên toàn bộ ID danh mục của database.
- **Ngày giao dịch (`dd/MM/yyyy`):** Hiển thị chuẩn Việt Nam `28/11/2026` kèm nhãn `Hôm nay` / `Hôm qua`, chỉ 1 icon lịch duy nhất, bấm vào mở native date picker, dùng `getLocalIsoDate()` tránh lệch ngày do UTC.
- **Ghi chú & Nút Lưu:** Input ghi chú rõ focus ring; nút `Lưu giao dịch` / `Cập nhật giao dịch` đặt trong thanh sticky bottom có safe-area padding, có spinner loading và khóa chống nhấn đúp (`submitLockRef` + `isProcessing`).

---

## 7. Kết quả kiểm thử Responsive & Trình duyệt (Headless Chrome CDP – Local Mode)

| Viewport | Tràn ngang (`overflow`) | Cắt chữ `MoneyCare Academy` | Nút Lưu & BottomNav clearance | Kết quả |
| --- | --- | --- | --- | --- |
| `375 × 812` | `0px` | Không cắt | Đạt (không bị che) | **PASS** |
| `390 × 844` | `0px` | Không cắt | Đạt (không bị che) | **PASS** |
| `430 × 932` | `0px` | Không cắt | Đạt (không bị che) | **PASS** |
| `1280 × 900` (Desktop) | `0px` | Không cắt | Đạt (không bị che) | **PASS** |

**Kịch bản tương tác E2E đã kiểm chứng (Local Mode, `0` console errors, `0` uncaught exceptions):**
- Dashboard: Ẩn/hiện số dư (`4.390.300 đ` ↔ `•••••••• đ`), hiển thị đúng `170 XP`, `2 ngày`, `Cấp 2`, `206,7%`, điều hướng sang `/academy` vẫn giữ nguyên 3 tab (`Hôm nay`, `Lộ trình`, `Hồ sơ khó`).
- Trang Giao dịch: Xác nhận `0` nhãn `"Hôm nay"` sai lệch trong nhóm `Hôm qua` và các ngày cũ; tìm kiếm không dấu (`"thuoc"` → `Sức khỏe`), xóa từ khóa, mở bảng bộ lọc nâng cao, chuyển tab `Thu nhập`.
- Trang Thêm/Sửa giao dịch: Định dạng trực tiếp `200.000` & `1.500.000`, chọn nút nhanh `500K`, hiển thị ngày `dd/MM/yyyy`, đổi `Chi tiêu ↔ Thu nhập` không mất số tiền và ghi chú, thêm mới `-500.000 đ` (`Di chuyển` · `Xe buýt UTH`), mở sửa đổi thành `-350.000 đ` và lưu thành công trên local storage.

**Ảnh đối chiếu trước/sau tại cùng kích thước `390×844` (lưu trong thư mục scratch):**
- Dashboard: `before_dashboard_390px.png` ↔ `after_dashboard_390px.png`
- Trang Giao dịch: `before_transactions_390px.png` ↔ `after_transactions_390px.png`
- Trang Thêm giao dịch: `before_add_transaction_390px.png` ↔ `after_add_transaction_390px.png`

---

## 8. Kết quả Build & Unit Tests

- **Production Build (`cd web && npm run build`):** **PASS** (Exit code `0`, `0` lỗi TypeScript, `2091 modules transformed`).
- **Unit Tests (`npx tsx`):** **19/19 suites PASS (100%)**:
  - Mới: `src/utils/transactionFormat.test.ts` (5/5 PASS).
  - Hồi quy lõi & Academy (18 suites): `finance`, `financeContextBuilder`, `transactionHistoryAndForm`, `transactionService`, `authErrors`, `aiConversationService`, `academyQuestions`, `academyService`, `academyRoadmap`, `academyRoadmapService`, `bossBattle200k`, `bossBattleStorageService`, `stickyRiceGame`, `stickyRiceStorageService`, `jobLossGame`, `jobLossStorageService`, `creditCardGame`, `creditCardStorageService` — **100% PASS**.

---

## 9. Những chức năng chưa được kiểm chứng (`NOT VERIFIED`)

1. **Ghi/sửa giao dịch trực tiếp lên Firebase Cloud Firestore production (`moneycare-2cde5`):** Không tạo dữ liệu thử trên Firebase production theo đúng quy định an toàn; toàn bộ E2E chạy ở local-mode.
2. **Bàn phím số cảm ứng & native date picker trên điện thoại vật lý (iOS Safari / Android Chrome):** Đã cấu hình chuẩn `inputMode="numeric"` và native `<input type="date">` overlay, nhưng chưa chạm tay trực tiếp trên thiết bị di động thật.
3. **Các màn hình ngoài phạm vi lượt này** (`AnalyticsPage`, `BudgetPage`, `ProfilePage`, `AIAssistantPage`, `Auth`): Không chỉnh sửa và chưa kiểm thử trực quan từng màn hình (chỉ đảm bảo 100% tương thích ngược về props component dùng chung và build pass).

---

## 10. Xác nhận không thay đổi Firebase, AI, Academy hoặc dữ liệu tài chính

- Không chỉnh sửa `web/firestore.rules`, `web/src/lib/firebase.ts`, `web/src/services/aiService.ts`, `web/src/services/authService.ts`, `web/src/services/transactionService.ts`, `web/src/services/budgetService.ts`, `web/src/utils/finance.ts`.
- Không chỉnh sửa `AcademyPage.tsx`, 3 tab Academy hay bất kỳ trò chơi nào trong `web/src/components/academy/`.
- Không thay đổi công thức tính số dư, thu nhập, chi tiêu, ngân sách hay dữ liệu Firestore thật.

---

## 11. Xác nhận chưa commit/push GitHub & chưa deploy Firebase

- **Chưa** chạy `git add`, `git commit`, `git push` lên GitHub.
- **Chưa** chạy `firebase deploy`.
- Đang dừng lại tại đúng 3 màn hình đã hoàn thiện để bạn nghiệm thu trực tiếp.
