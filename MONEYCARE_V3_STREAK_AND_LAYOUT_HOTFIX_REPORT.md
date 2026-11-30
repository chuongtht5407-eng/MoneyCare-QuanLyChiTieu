# BÁO CÁO HOTFIX QA NGHIÊM TRỌNG — MONEYCARE V3
## SỬA LỖI STREAK REGRESSION, FULL-SCREEN RESPONSIVE UI & KHÔI PHỤC PHONE STATUS BAR

**Ngày thực hiện:** 30/11/2026  
**Phạm vi:** P0 (Điều tra & sửa lỗi Streak Academy) + P1 (Full-Screen Responsive Dashboard & khôi phục Phone Status Bar theo giờ thiết bị thực)  
**Nguyên tắc bảo toàn:** Giữ nguyên 100% giao diện MoneyCare Blue Horizon V3, không thay đổi Firestore Rules, không chỉnh sửa dữ liệu Cloud Firestore thật, không hardcode Streak/XP, không `git commit` / `git push` / `firebase deploy`.

---

## 1. Nguyên nhân gốc (Root Cause) của lỗi Streak

Qua kiểm tra mã nguồn và dữ liệu Cloud Firestore ở chế độ **chỉ đọc (read-only)**, hiện tượng người dùng nhìn thấy Streak cao trước khi trả lời câu hỏi Hôm nay rồi tụt về **1 ngày** sau khi trả lời xuất phát từ **hai nhóm nguyên nhân kỹ thuật thực tế**:

1. **Hiển thị Streak cũ (stale display) trước khi nộp bài khi đã cách ngày:**
   - Trong dữ liệu Cloud Firestore, trường `currentStreak` chỉ được cập nhật lại tại thời điểm nộp bài (`submitDailyQuiz`), chưa có bước tính toán hiển thị read-only cho trường hợp `lastCompletedDate < yesterday`.
   - Khi người dùng bỏ lỡ 1 ngày (ví dụ hoàn thành 27–28/11, không có bản ghi ngày 29/11 trên Cloud), trước lúc nộp bài ngày 30/11, UI vẫn đọc trực tiếp giá trị cũ (`currentStreak` từ phiên trước hoặc cache cục bộ) khiến người dùng nghĩ chuỗi vẫn đang nối tiếp; ngay khi bấm nộp bài ngày 30/11, quy tắc ngày liên tiếp nhận thấy `lastCompletedDate` (`2026-11-28`) không phải hôm qua (`2026-11-29`) nên tính lại `currentStreak = 1`, gây cảm giác "tụt đột ngột".
2. **Các điểm yếu logic thời gian, đồng bộ auth và race condition tồn tại sẵn trong `academyService.ts` & `AcademyPage.tsx`:**
   - `getVietnamDateKey()` trước đây dùng `date.getFullYear()/getMonth()/getDate()` theo múi giờ cục bộ máy tính thay vì ép chuẩn `Asia/Ho_Chi_Minh` (`Intl.DateTimeFormat`), và `getYesterdayDateKey()` phụ thuộc phép trừ local `Date` dễ lệch quanh ranh giới `00:00`.
   - `getDailyQuestion()` trong `academyQuestions.ts` cũng tính ngày theo local timezone thay vì `Asia/Ho_Chi_Minh`.
   - `DashboardPage.tsx` gọi `fetchAcademyProgress()` trước khi `useAuth()` hoàn tất (`authLoading`), dẫn tới lúc `auth.currentUser` chưa sẵn sàng có thể rơi vào `permission-denied` và fallback sang cache `localStorage` cũ/lệch.
   - `submitDailyQuiz` trong Firestore `runTransaction` có nhánh lỗi nếu bản ghi ngày hôm đó đã tồn tại trong cùng giao dịch tranh chấp vẫn trả `isFirstSubmission: true, earnedXP: 20`; ngoài ra chưa có khóa chống double-click đồng bộ (`inFlightSubmissions` + `isSubmittingRef`) và chưa tự làm mới `dateKey` khi qua mốc `00:00` giờ Việt Nam.

---

## 2. Xác minh: Lỗi do UI V3 hay lỗi tồn tại từ trước?

**Kết luận chắc chắn: KHÔNG phải do đợt nâng cấp UI V3 gây ra — đây là lỗi logic/UX đã tồn tại từ trước.**

Bằng chứng kiểm chứng từ `git diff HEAD`:
- `web/src/services/academyService.ts`: **0 dòng thay đổi** trong toàn bộ 9 checkpoint của UI V3 trước hotfix này.
- `web/src/data/academyQuestions.ts`: **0 dòng thay đổi** trong UI V3.
- `web/src/pages/AcademyPage.tsx`: Chỉ thay đổi duy nhất class màu nền trong UI V3, hoàn toàn không chạm logic tính XP, Streak, `dateKey` hay `submitDailyQuiz`.

---

## 3. So sánh trạng thái Cloud Firestore vs Local Storage (Read-Only, đã ẩn PII)

Đã kích hoạt skill `firebase-firestore`, xác minh database `projects/moneycare-2cde5/databases/(default)` (`FIRESTORE_NATIVE`) và chạy kiểm tra **chỉ đọc (HTTP GET)** trên `users/*/academy/progress` và `users/*/academyDaily/*` (tuyệt đối không in email, token, UID đầy đủ hay dữ liệu giao dịch tài chính):

- **Tài khoản hoạt động khớp phiên ảnh chụp (`170 → 190 XP`, mã ẩn danh `user_4_QfA2`):**
  - `academy/progress`:
    - `totalXP`: `190`
    - `currentStreak`: `1`
    - `longestStreak`: `2`
    - `lastCompletedDate`: `"2026-11-30"`
    - `updatedAt`: `"2026-11-30T08:06:18.020Z"` (`15:06:18` giờ VN)
  - `academyDaily` (tổng 3 tài liệu trên Cloud):
    - `2026-11-27`: `questionId = "q-5"` (`13:14` giờ VN)
    - `2026-11-28`: `questionId = "q-6"` (`10:17` giờ VN)
    - `2026-11-30`: `questionId = "q-8"` (`15:06` giờ VN)
    - **Ngày `2026-11-29`: Không có tài liệu nào tồn tại trên Cloud Firestore.**
- **Đối chiếu với Local Storage & luồng hiển thị:**
  - Trên Cloud, dữ liệu phản ánh chuỗi 2 ngày `27–28/11` (`longestStreak: 2`), bỏ lỡ ngày `29/11`, hoàn thành lại ngày `30/11` → `currentStreak = 1`, `totalXP = 190` (`170 + 20`).
  - Nếu người dùng từng thấy số lớn hơn trước khi nộp (hoặc từ cache cũ trước khi auth Cloud hoàn tất), nguyên nhân chính là UI chưa áp dụng `getEffectiveCurrentStreak()` ở thời điểm đọc và từng có thể đọc cache cục bộ khi Firebase Auth chưa hydrate xong.

---

## 4. Các thay đổi mã nguồn đã sửa cho P0 (Streak Integrity)

1. **`web/src/services/academyService.ts`**:
   - Chuẩn hóa `getVietnamDateKey()` bằng `Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Ho_Chi_Minh', ... })`.
   - Chuẩn hóa `getYesterdayDateKey()` bằng phép toán lịch UTC thuần (`Date.UTC(y, m - 1, d - 1)`), chống lệch ngày quanh `00:00` hoặc cuối tháng/cuối năm.
   - Bổ sung hàm thuần chỉ đọc `getEffectiveCurrentStreak(progress, todayDateKey)`: nếu `lastCompletedDate < yesterday`, UI hiển thị ngay `0 ngày` trước khi học bài mới (vẫn giữ nguyên `longestStreak`, tuyệt đối không tự ghi đè Firestore khi chỉ đọc).
   - Gia cố `calculateNewStreak()`: xử lý lệch đồng hồ thiết bị (`lastCompletedDate >= todayDateKey` giữ nguyên streak hiện tại, không bao giờ reset nhầm về `1`).
   - Bổ sung `isCloudAuthReady(uid)` kiểm tra `auth.currentUser?.uid === uid` để tránh fallback sớm sang cache cục bộ khi chưa sẵn sàng phiên Cloud.
   - Sửa lỗi nhánh tranh chấp trong Firestore `runTransaction`: nếu tài liệu ngày hôm đó đã tồn tại thì trả `isFirstSubmission: false, earnedXP: 0` thay vì cộng XP/ghi đè lần hai.
   - Thêm khóa chống gửi trùng lặp `inFlightSubmissions` theo khóa `uid:dateKey`, đồng thời export `submitDailyQuizWithAdapter()` và `selectAuthoritativeProgress()` phục vụ kiểm thử đơn vị chuyên sâu.
2. **`web/src/data/academyQuestions.ts`**:
   - Đồng bộ `getDailyQuestion()` theo múi giờ chuẩn `Asia/Ho_Chi_Minh`.
3. **`web/src/pages/AcademyPage.tsx`**:
   - Thêm cơ chế tự làm mới `dateKey` khi bước qua `00:00` giờ Việt Nam (`setInterval` + `visibilitychange`).
   - Thêm khóa đồng bộ `isSubmittingRef` chặn double-click tức thời.
   - Hiển thị `effectiveStreak` nhất quán trên Header & thẻ tổng quan.
4. **`web/src/pages/DashboardPage.tsx`**:
   - Đợi `!authLoading` trước khi gọi `fetchAcademyProgress()`.
   - Hiển thị `effectiveStreak` (`getEffectiveCurrentStreak`) đồng bộ 100% với trang Academy.

---

## 5. Đánh giá có cần khôi phục Streak trên Cloud hay không?

**Hiện tại: KHÔNG tự ý chỉnh sửa dữ liệu Cloud Firestore.**

- Theo đúng 3 bản ghi `academyDaily` hiện có trên Cloud (`27/11`, `28/11`, `30/11`, thiếu `29/11`), trạng thái `totalXP = 190`, `currentStreak = 1`, `longestStreak = 2` là **nhất quán về mặt toán học** với quy tắc chuỗi ngày liên tiếp.
- **Đề xuất cho người dùng:** Nếu bạn chắc chắn đã hoàn thành câu hỏi ngày `29/11` ở trạng thái ngoại tuyến/thiết bị khác nhưng chưa đồng bộ lên Cloud và muốn khôi phục chuỗi, vui lòng xác nhận rõ để thực hiện bước đồng bộ có kiểm soát; nếu ngày `29/11` thực sự chưa làm, dữ liệu Cloud hiện tại đã hoàn toàn chính xác.

---

## 6. Nguyên nhân gốc (Root Cause) của lỗi Dashboard bị bó khung & thanh cuộn nổi bật

Kiểm tra DOM/CSS thực tế trên 5 kích thước màn hình (chụp ảnh BEFORE trên `1280x800` cho thấy `outerVertOverflow: true`, `docScrollH: 900px` so với chiều cao cửa sổ `800px`) xác định **4 nguyên nhân trực tiếp**:

1. **Khung ngoài tràn chiều cao laptop gây thanh cuộn ngoài nổi bật:** `MobileFrame.tsx` dùng `min-h-screen sm:py-5` kết hợp chiều cao cứng `sm:h-[860px]` (tổng `900px`), vượt quá chiều cao cửa sổ laptop Windows phổ biến (`720px–820px`), buộc trình duyệt sinh thanh cuộn dọc ngoài màn hình và đẩy `BottomNavigation` ra sát/ngoài vùng nhìn.
2. **Thanh cuộn lồng nhau (nested scrollbar) ngay trong Dashboard:** `DashboardPage.tsx` (và `main` của `AcademyPage.tsx`) đặt `overflow-x-hidden` trên flex container mà không có `no-scrollbar`. Theo chuẩn CSS, `overflow-x: hidden` tự động ép `overflow-y` thành `auto`, biến chính `DashboardPage` thành một hộp cuộn thứ hai có thanh cuộn dọc mặc định của Windows lộ rõ ở cạnh phải!
3. **Trên mobile chưa bung full-screen `100dvh` / `100%` chiều rộng:** `MobileFrame` dùng `max-w-[430px] h-screen` (bị giới hạn trên màn hình mobile 431–639px và không tối ưu thanh địa chỉ động của trình duyệt di động); `index.html` có `bg-gray-100` và `global.css` dùng nền navy tối cả trên mobile.
4. **Khoảng thoáng đáy gần nút `(+)` nổi của `BottomNavigation` còn hẹp:** Nút `(+)` nổi cao hơn thanh điều hướng `-top-5` (`20px`), khiến thẻ giao dịch cuối dễ bị cảm giác che/sát đáy khi cuộn hết trang.

---

## 7. Các file CSS & Component đã chỉnh sửa cho P1 (Full-Screen + Phone Status Bar)

1. **`web/src/components/SimulatedStatusBar.tsx`** *(mới)*:
   - Khôi phục Phone Status Bar phía trên cùng:
     - Bên trái: **Giờ thực của thiết bị** định dạng `HH:mm` (24h, cập nhật chính xác theo mốc chuyển phút + `visibilitychange`, **tuyệt đối không hardcode `9:41`**).
     - Bên phải: Bộ icon mô phỏng UI gọn sắc nét (**Sóng di động 4 vạch, Wi-Fi, Pin**) — ghi rõ là icon mô phỏng giao diện web preview, không gọi API phần cứng ngoài.
     - Tự thích ứng 2 tông màu: `tone="horizon"` (chữ/icon trắng trên nền gradient xanh hoàng gia `#123FC7 → #1A4AD8` liền mạch không đường cắt với Blue Horizon) và `tone="light"` (chữ/icon đậm `#142348` trên nền `#EAF3FF` cho các trang Onboarding).
     - **Tự động ẩn trên điện thoại thật & PWA standalone** (`display-mode: standalone`, `navigator.standalone`, hoặc UA `iPhone/iPod/Android Mobile` kèm `pointer: coarse` / `maxTouchPoints > 0`), chỉ giữ `pt-[env(safe-area-inset-top)]` để không bao giờ nhân đôi thanh trạng thái hệ điều hành.
2. **`web/src/components/SimulatedStatusBar.test.ts`** *(mới)*:
   - Kiểm thử định dạng giờ thực `HH:mm` và logic hiển thị/ẩn giữa Desktop Preview vs iPhone Safari / Android Chrome / PWA standalone.
3. **`web/src/components/MobileFrame.tsx`**:
   - Khung ngoài khóa gọn theo viewport `w-full h-[100dvh] overflow-hidden sm:py-3 px-0 sm:px-4` → **0 thanh cuộn ngoài trên mọi màn hình**.
   - Khung ứng dụng: trên mobile (`< 640px`) bung tràn 100% `w-full max-w-none h-[100dvh] rounded-none border-0`; trên desktop (`sm: ≥ 640px`) giữ tỷ lệ mobile chuyên nghiệp nhưng luôn vừa khít cửa sổ `sm:max-w-[430px] sm:h-[min(860px,calc(100dvh-1.5rem))] sm:rounded-[34px]`.
   - Tích hợp `<SimulatedStatusBar tone={statusTone} />` tự nhận diện route (`/onboarding/*` → `light`, toàn bộ các màn Blue Horizon → `horizon`).
   - Duy trì **1 vùng cuộn dọc mượt duy nhất** (`data-testid="mobile-frame-scroll"`, `flex-1 min-h-0 overflow-y-auto no-scrollbar`).
4. **`web/src/styles/global.css` & `web/index.html`**:
   - Khai báo `html, body, #root { height: 100%; width: 100%; overflow-x: hidden; }`.
   - Mobile `body` dùng nền `#123FC7` liền mạch Blue Horizon; desktop (`≥ 640px`) giữ nền navy radial sang trọng; gỡ `bg-gray-100` khỏi `index.html`.
5. **`web/src/pages/DashboardPage.tsx` & `web/src/pages/AcademyPage.tsx`**:
   - Đổi `overflow-x-hidden` → `overflow-x-clip` để loại bỏ hoàn toàn thanh cuộn dọc lồng nhau.
   - Đổi root Dashboard sang `min-h-full shrink-0`, cân chỉnh `pt-2` dưới Status Bar và tăng `pb-12` để thẻ giao dịch cuối luôn cách thanh điều hướng & nút `(+)` một khoảng thoáng `48px` (không bị che/cắt).

---

## 8. Ảnh chụp BEFORE / AFTER tại cùng kích thước màn hình

Tất cả ảnh được chụp tự động trên cùng dữ liệu demo cục bộ qua Headless Chrome CDP (lưu cục bộ ngoài repository, không commit ảnh tạm lên GitHub):

| Viewport | Ảnh BEFORE | Ảnh AFTER | Kết quả đo nổi bật |
|---|---|---|---|
| **375 × 812** | `before_dashboard_375px.png` | `after_dashboard_375px.png` | `frameSize: 375x812`, `horizOverflow: false`, `gapAboveNav: 48px`, Status Bar `15:39` |
| **390 × 844** | `before_dashboard_390px.png` | `after_dashboard_390px.png` | `frameSize: 390x844`, `horizOverflow: false`, `gapAboveNav: 48px`, Status Bar `15:39` |
| **430 × 932** | `before_dashboard_430px.png` | `after_dashboard_430px.png` | `frameSize: 430x932`, `horizOverflow: false`, `gapAboveNav: 48px`, Status Bar `15:39` |
| **768 × 1024** | `before_dashboard_768px.png` | `after_dashboard_768px.png` | `frameSize: 430x860`, `outerVertOverflow: false`, `gapAboveNav: 48px`, Status Bar `15:39` |
| **Desktop 1280 × 800** | `before_dashboard_desktop1280.png` | `after_dashboard_desktop1280.png` | **BEFORE:** `outerVertOverflow: true (docScrollH 900px)` → **AFTER:** `outerVertOverflow: false (docScrollH 800px, frame 430x776)`, `gapAboveNav: 48px` |

---

## 9. Kết quả kiểm thử tự động cho Streak (`academyService.test.ts` & `academyQuestions.test.ts`)

Chạy lệnh: `npx tsx src/services/academyService.test.ts && npx tsx src/data/academyQuestions.test.ts` → **PASS 100% (Exit code 0)**:
- ✓ **Test 1:** Công thức XP & Level chính xác.
- ✓ **Test 2:** Chuẩn múi giờ `Asia/Ho_Chi_Minh` qua ranh giới `23:59:59 → 00:00:01 VN`, chuyển tháng & chuyển năm.
- ✓ **Test 3:** Nối chuỗi `3 → 4` và kịch bản hoàn thành liên tiếp `27–30/11/2026` đạt `Streak = 4`.
- ✓ **Test 4:** Trả lời lại cùng ngày, tranh chấp transaction đồng thời & clock skew giữ nguyên `Streak = 4`, chặn cộng XP 2 lần.
- ✓ **Test 5:** Kịch bản bỏ lỡ ngày `29/11` (làm `27–28`, bỏ `29`, làm `30`): hiển thị `0 ngày` trước lúc nộp bài, reset về `1` khi nộp ngày `30`, bảo toàn `longestStreak`.
- ✓ **Test 6:** Cache `localStorage` cũ/lệch không thể ghi đè tiến độ chuẩn trên Cloud.
- ✓ **Test 7:** Khóa chống double-click đồng thời + bền vững dữ liệu sau reload và chuyển tab.
- ✓ **Academy Questions:** 4/4 bài test ngân hàng 20 câu hỏi theo ngày Việt Nam PASS.

---

## 10. Kết quả kiểm thử Responsive & Checklist 10 tiêu chí Phone Status Bar

1. **Giờ thiết bị thực (`HH:mm`), không hardcode `9:41`:** PASS (`statusBarText: "15:39"`, khớp đồng hồ hệ thống thực; verified bằng cả unit test & CDP).
2. **Tự cập nhật theo mốc chuyển phút & `visibilitychange`:** PASS (logic `setTimeout` căn mốc giây `00` + `setInterval(60_000)` + `visibilitychange`).
3. **Đủ 3 icon mô phỏng UI (Sóng, Wi-Fi, Pin) bên phải:** PASS (SVG sắc nét, căn đều chuẩn mobile).
4. **Màu chữ/icon trắng trên màn hình Blue Horizon (`/home`, `/academy`, ...):** PASS (`color: rgb(255, 255, 255)` trên nền gradient `#123FC7 → #1A4AD8`).
5. **Màu chữ/icon tối trên màn hình sáng (`/onboarding/1..3`):** PASS (`color: rgb(20, 35, 72)` trên nền `rgb(234, 243, 255)`).
6. **Không che/chồng lấn Header, Avatar, Greeting hay nút bấm:** PASS (`statusOverlapsHeader: false` trên 5/5 viewport).
7. **Không đẩy `BottomNavigation` ra ngoài màn hình & không che giao dịch cuối:** PASS (`gapAboveNav: 48px`, `bottomClipped: false` trên 5/5 viewport).
8. **Không phát sinh tràn ngang (`horizOverflow`) hay thanh cuộn ngoài (`outerVertOverflow`):** PASS (`false` trên cả 5 viewport `375px`, `390px`, `430px`, `768px`, `1280x800`).
9. **Tự ẩn trên điện thoại thật & PWA standalone (không nhân đôi Status Bar OS):** PASS (`[AFTER REAL-PHONE EMULATION] simulatedStatusBarRendered = false (PASS - no duplicate OS bar)` + 4 case unit test trong `SimulatedStatusBar.test.ts`).
10. **Kiểm tra hồi quy toàn bộ 17 màn hình × 5 viewport (`ui_v3_runner.mjs cp-all`):** PASS (`0 horizontal overflow`, `0 console errors`, `0 uncaught exceptions`).

---

## 11. Kết quả Production Build

Lệnh thực thi: `node node_modules/typescript/bin/tsc -b && node node_modules/vite/bin/vite.js build`
- **Exit code:** `0`
- **Lỗi TypeScript:** `0`
- **Modules transformed:** `2093`
- **Bundle output:** `dist/index.html` (`0.99 kB`), `dist/assets/index-BJrAk0mv.css` (`92.93 kB`), `dist/assets/index-Vfs1eEd_.js` (`2,047.71 kB`) — built in `12.70s`.

---

## 12. Kết quả kiểm thử hồi quy toàn bộ 20 bộ Unit Test

Tất cả **20/20 bộ unit test** chạy qua `npx tsx` đều **PASS (Exit code 0)**:
- **8 bộ Core & UI:** `SimulatedStatusBar.test.ts`, `finance.test.ts`, `financeContextBuilder.test.ts`, `authErrors.test.ts`, `transactionFormat.test.ts`, `transactionService.test.ts`, `aiConversationService.test.ts`, `transactionHistoryAndForm.test.ts`.
- **12 bộ Academy & 4 trò chơi Hồ sơ khó:** `academyService.test.ts`, `academyQuestions.test.ts`, `academyRoadmap.test.ts`, `academyRoadmapService.test.ts`, `bossBattle200k.test.ts`, `bossBattleStorageService.test.ts`, `stickyRiceGame.test.ts`, `stickyRiceStorageService.test.ts`, `jobLossGame.test.ts`, `jobLossStorageService.test.ts`, `creditCardGame.test.ts`, `creditCardStorageService.test.ts`.

---

## 13. Ghi chú trung thực về phạm vi chưa kiểm thử trực tiếp (`NOT VERIFIED`)

- **Ghi thật vào Cloud Firestore trong runtime trình duyệt (`NOT VERIFIED`):** Do nguyên tắc bắt buộc tuyệt đối không ghi/sửa dữ liệu tài khoản thật trên production Firestore và không đăng nhập tự động vào tài khoản cá nhân trong trình duyệt QA, luồng ghi `submitDailyQuiz` đã được kiểm thử đầy đủ bằng bộ adapter mô phỏng Firestore transaction (`academyService.test.ts`), kết hợp đọc kiểm chứng cấu trúc thật ở chế độ read-only. Việc bấm nộp bài trực tiếp trên trình duyệt với tài khoản thật ở ngày kế tiếp cần người dùng xác nhận trong phiên sử dụng thực tế.
- **Thiết bị điện thoại vật lý iOS/Android thực tế (`NOT VERIFIED`):** Đã kiểm thử bằng Chrome CDP Touch + iPhone UA Emulation và unit test cho cả Safari iOS, Chrome Android và PWA standalone; khuyến nghị người dùng mở thử trực tiếp trên điện thoại thật sau khi deploy để kiểm tra tai thỏ / Dynamic Island (`env(safe-area-inset-top)`).

---

## 14. Xác nhận an toàn dữ liệu Production

- **Không sửa dữ liệu Cloud Firestore thật:** Đã xác nhận chỉ sử dụng truy vấn HTTP `GET` read-only để chẩn đoán; **0 thao tác ghi/sửa/xóa** nào được thực hiện lên Cloud Firestore.
- **Không sửa `firestore.rules`** và **không rò rỉ thông tin nhạy cảm** (email, token, API key, UID đầy đủ, dữ liệu tài chính).
- **Không hardcode** Streak, XP, số dư hay giờ `9:41`.

---

## 15. Xác nhận trạng thái Git & Deployment

- **KHÔNG chạy `git commit`**
- **KHÔNG chạy `git push`**
- **KHÔNG chạy `git reset`**
- **KHÔNG chạy `firebase deploy`**
- Toàn bộ thay đổi đang nằm gọn trong working tree cục bộ để người dùng kiểm tra và phê duyệt trước khi quyết định commit/deploy.
