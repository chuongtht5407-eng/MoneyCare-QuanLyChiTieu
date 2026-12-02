# 🕹️ MONEYCARE ACADEMY – BÁO CÁO NÂNG CẤP TAB "HỒ SƠ KHÓ" THÀNH MINI-GAME TƯƠNG TÁC

**Ngày hoàn thành:** 2026-12-02  
**Phiên bản nền tảng:** MoneyCare V3 (Blue Horizon Theme • React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + PWA)  
**Trạng thái triển khai:** Đã hoàn tất 6/6 Checkpoints — **Chờ người dùng chơi thử & nghiệm thu** (chưa `git commit`, chưa `git push`, chưa `firebase deploy`).

---

## 1. Tóm tắt kiến trúc & tính năng đã nâng cấp

Toàn bộ 4 tình huống mô phỏng trong tab **"Hồ sơ khó"** của MoneyCare Academy đã được nâng cấp từ giao diện chọn đáp án tĩnh sang trải nghiệm **Mini-Game di động tương tác mượt 60fps**, giữ nguyên 100% thiết kế **Blue Horizon V3**, cấu trúc **3 tab duy nhất** (`Hôm nay`, `Lộ trình`, `Hồ sơ khó`) và khả năng hoạt động **100% ngoại tuyến (Offline PWA)**.

### A. Bộ Component Mini-Game Dùng Chung (Shared Game Kit)
1. **`GameHudBar`** (`web/src/components/academy/gamekit/GameHudBar.tsx`):
   - Thanh trạng thái game gọn gàng cho 3–4 chỉ số (Ví tiền VND, Năng lượng/Thiết yếu, Nợ/Áp lực, Tiến độ/Kỳ).
   - Số tiền cuộn tăng/giảm mượt (`requestAnimationFrame`, ~320ms), chữ bay (floating delta) `+80.000 đ` / `-45.000 đ`, hiệu ứng rung & viền đỏ cảnh báo khi chỉ số rơi vào vùng nguy hiểm.
   - **Preview Dot** nhấp nháy trên từng chỉ số bị ảnh hưởng khi người chơi kéo/hover lá bài quyết định.
   - Nút bật/tắt âm thanh (`🔊/🔇`) ngay trên header, đồng bộ tức thì qua `localStorage`.
2. **`SwipeDecisionCard`** (`web/src/components/academy/gamekit/SwipeDecisionCard.tsx`):
   - Cơ chế vuốt thẻ vật lý kiểu *Reigns* sử dụng Pointer/Touch Events thuần (góc nghiêng theo lực kéo, tem quyết định hiện rõ khi vượt ngưỡng, đàn hồi về giữa nếu thả sớm).
   - Hỗ trợ đủ cả **2 phương án** lẫn **3+ phương án** (vuốt Trái / Phải cho 2 phương án chính, đầy đủ nút chạm trực tiếp bên dưới cho mọi phương án, kèm phím mũi tên `←` / `→` trên desktop — không cắt xén kịch bản cũ).
   - Khóa chống kích hoạt trùng (`turnKey` + submission lock) ngăn tuyệt đối trừ tiền 2 lần khi vuốt nhanh hoặc bấm liên tiếp.
3. **`ViBeGameMascot`** (`web/src/components/academy/gamekit/ViBeGameMascot.tsx`):
   - Tái sử dụng linh vật Ví Bé Blue Horizon với 5 biểu cảm SVG/CSS sống động: `confident`, `thinking`, `sweating`, `celebrating`, `bankrupt` kèm bong bóng thoại theo ngữ cảnh từng lượt chơi.
4. **`gameSound.ts`** (`web/src/utils/gameSound.ts`):
   - Tổng hợp 6 âm hiệu nhẹ nhàng hoàn toàn bằng **Web Audio API** (`OscillatorNode`): `swipe`, `coin`, `spend`, `warning`, `win`, `lose`.
   - Không kèm bất kỳ file MP3/WAV nào; lưu trạng thái tắt tiếng tại `moneycare_academy_game_sound_muted_v1`; xử lý an toàn chính sách autoplay trên iOS/Android Safari/Chrome.
5. **`GameResultScreen`** (`web/src/components/academy/gamekit/GameResultScreen.tsx`):
   - Chấm hạng minh bạch **Hạng S / Hạng A / Hạng B / Hạng C / Thất bại** kèm danh hiệu vui gần gũi sinh viên Việt Nam.
   - Biểu đồ mini SVG (**Sparkline**) hiển thị diễn biến dòng tiền/dư nợ qua toàn bộ ván chơi.
   - Tóm tắt **1–2 bài học tài chính cụ thể** rút ra từ chính quyết định trong ván vừa chơi, huy hiệu **"Kỷ lục mới!"**, nút **"Chơi lại săn Hạng S"** và **"Về Hồ sơ khó"**.
6. **`hardCasesRecordsService.ts`** (`web/src/services/hardCasesRecordsService.ts`):
   - Lưu kỷ lục cá nhân cục bộ theo từng UID (`moneycare_academy_hard_cases_records_v1_${uid}`), chống đếm trùng theo `runId`, tự dọn dẹp an toàn nếu JSON trong `localStorage` bị hỏng.

### B. Nâng cấp 4 Mini-Game trong tab "Hồ sơ khó"
1. **Game 1 – Boss Battle: 7 ngày với 200k** (`bossBattle200k.ts`, `BossBattleView.tsx`):
   - Gameplay **Vuốt thẻ sinh tồn** với `SwipeDecisionCard`, `GameHudBar` (có Preview Dot) và `ViBeGameMascot`.
   - Bổ sung **1–2 Thẻ Sự Kiện Bất Ngờ (Random Event Cards)** mỗi ván (thủng lốp xe, mưa rào, hoàn tiền nhỏ, bạn rủ gấp...) hỗ trợ inject RNG khi chạy unit test.
   - Bảo toàn 100% quy tắc chống lách luật (nhịn ăn / bỏ nhu cầu thiết yếu = Thất bại) và công thức xếp hạng `S / A / B / C / Thất bại` rõ ràng.
2. **Game 2 – Gánh xôi khởi nghiệp (7 ngày)** (`stickyRiceGame.ts`, `StickyRiceGameView.tsx`):
   - Thanh dự báo **Thời tiết & Sự kiện sáng** cho 7 ngày + hình minh họa **Xe xôi SVG động** đầy/vơi theo số suất chuẩn bị & thời tiết.
   - Thanh trượt (slider), nút tăng/giảm nhanh (`±5 suất`), preset chọn nhanh và huy hiệu **Điểm hòa vốn** tính trực tiếp theo giá vốn + định phí 50.000 đ/ngày.
   - Màn **mô phỏng mở bán tua nhanh 2,8 giây (`06:00 → 10:00`)** đếm suất bán, doanh thu tăng dần, đồng xu bay và nút **"Bỏ qua"** để xem ngay tổng kết Lãi/Lỗ trong ngày.
3. **Game 3 – Mất việc bất ngờ (30 ngày / 6 chặng)** (`jobLossGame.ts`, `JobLossGameView.tsx`):
   - Nâng cấp sang **Vuốt thẻ sinh tồn** với HUD 4 chỉ số (`Dự phòng`, `Nợ / HĐ`, `Tìm việc %`, `Thiết yếu`), **Thẻ Sự Kiện Bất Ngờ** theo chặng và chấm hạng `S / A / B / C / Thất bại`.
4. **Game 4 – Thẻ tín dụng không phải tiền miễn phí (3 kỳ sao kê)** (`creditCardGame.ts`, `CreditCardGameView.tsx`):
   - Chọn mức chi tiêu trong kỳ + vuốt chọn kế hoạch thanh toán (`SwipeDecisionCard`).
   - **Cảnh báo hiệu ứng quả cầu tuyết lãi kép** hiển thị trực tiếp khi kéo/xem trước phương án trả tối thiểu hoặc bỏ qua kỳ hạn.
   - Màn kết quả so sánh trực quan **Tiền mua hàng ban đầu** vs **Tổng thực tế phải gánh (đã trả + dư nợ còn lại)** và số tiền lãi/phí đội thêm.
5. **Arcade Hub (`HardCasesTab.tsx`) & Tích hợp (`AcademyPage.tsx`)**:
   - Nâng cấp thẻ game với độ khó `1–3 ⭐`, nhãn thể loại (`Vuốt thẻ sinh tồn`, `Quản lý quầy hàng`, `Vuốt thẻ lãi kép`), trạng thái `Đang chơi` / `Hạng cao nhất` / `Chưa chơi`, bộ đếm số game đã chinh phục & số Hạng S, cùng thông báo trung thực về lưu cục bộ trên máy & hỗ trợ chơi offline.

---

## 2. Danh sách file đã tạo mới & chỉnh sửa

### File tạo mới
- `web/src/components/academy/gamekit/GameHudBar.tsx`
- `web/src/components/academy/gamekit/SwipeDecisionCard.tsx`
- `web/src/components/academy/gamekit/ViBeGameMascot.tsx`
- `web/src/components/academy/gamekit/GameResultScreen.tsx`
- `web/src/utils/gameSound.ts`
- `web/src/services/hardCasesRecordsService.ts`
- `web/src/services/hardCasesArcade.test.ts`
- `MONEYCARE_HARD_CASES_GAME_CHECKPOINTS.md`
- `MONEYCARE_HARD_CASES_GAME_UPGRADE_REPORT.md`

### File chỉnh sửa
- `web/src/styles/global.css` (thêm 4 keyframe GPU nhẹ `gameFloatDelta`, `gameDangerShake`, `gameMascotBob`, `gameCoinPop`, tự tắt khi `prefers-reduced-motion: reduce`)
- `web/src/data/bossBattle200k.ts` & `web/src/components/academy/BossBattleView.tsx`
- `web/src/data/stickyRiceGame.ts` & `web/src/components/academy/StickyRiceGameView.tsx`
- `web/src/data/jobLossGame.ts` & `web/src/components/academy/JobLossGameView.tsx`
- `web/src/data/creditCardGame.ts` & `web/src/components/academy/CreditCardGameView.tsx`
- `web/src/components/academy/HardCasesTab.tsx`
- `web/src/pages/AcademyPage.tsx`

---

## 3. Kiểm chứng quy tắc gọn nhẹ & Production Build

- **Dependency audit:** `web/package.json` và `web/package-lock.json` **không thay đổi** — 0 game engine nặng, 0 thư viện ngoài thêm mới, 0 file âm thanh MP3/WAV trong bundle.
- **Lệnh build:** `tsc -b && vite build` trong `web/`:
  - **Exit code:** `0` (`0` lỗi TypeScript).
  - **Số module:** `2,103 modules transformed`.
  - **Kích thước output:**
    - `dist/index.html`: `1.79 kB` (gzip `0.86 kB`)
    - `dist/assets/index-*.css`: `101.32 kB` (gzip `15.62 kB`)
    - `dist/assets/index-*.js`: `2,295.17 kB` (gzip `619.32 kB`)

---

## 4. Kết quả kiểm thử (Unit Tests + Interactive/Responsive/Offline QA)

### A. Unit Tests (16/16 bộ test PASS — 0 lỗi)
| Bộ kiểm thử | Kết quả |
|---|---|
| `src/services/hardCasesArcade.test.ts` *(Mới: Random events, Rank S/F, break-even, compound identity, UID records, corrupt JSON, Web Audio safety)* | **PASS (6/6)** |
| `src/data/bossBattle200k.test.ts` & `src/services/bossBattleStorageService.test.ts` | **PASS** |
| `src/data/stickyRiceGame.test.ts` & `src/services/stickyRiceStorageService.test.ts` | **PASS** |
| `src/data/jobLossGame.test.ts` & `src/services/jobLossStorageService.test.ts` | **PASS** |
| `src/data/creditCardGame.test.ts` & `src/services/creditCardStorageService.test.ts` | **PASS** |
| `src/utils/finance.test.ts` & `src/utils/financeContextBuilder.test.ts` | **PASS** |
| `src/services/academyService.test.ts` *(XP, Level, Streak)* | **PASS** |
| `src/data/academyRoadmap.test.ts` & `src/services/academyRoadmapService.test.ts` *(90 bài Lộ trình)* | **PASS** |
| `src/utils/transactionFormat.test.ts` & `src/utils/pwaPolicy.test.ts` | **PASS** |

### B. Kiểm thử trình duyệt thật (Headless Chrome CDP trên bản production `web/dist` — 43/43 PASS)
- **Môi trường:** Chạy hoàn toàn **OFFLINE** (`Network.emulateNetworkConditions({ offline: true })`, tắt HTTP disk cache sau khi Service Worker precache xong app shell).
- **Responsive Viewports:** Kiểm tra `375×812`, `390×844`, `430×932` trên Arcade Hub, 4 màn chơi game và màn kết quả → **0px tràn ngang (`docOverflow = 0px`)** trên toàn bộ màn hình.
- **Tương tác thực tế đã xác minh:**
  - Vuốt thẻ bằng chuột/pointer trên `SwipeDecisionCard` + chọn nút trực tiếp.
  - Bật/tắt tiếng trên `GameHudBar` và lưu trạng thái `true/false` trong `localStorage`.
  - Xử lý **2 Thẻ Sự Kiện Bất Ngờ** trong Boss Battle và **2 Thẻ Sự Kiện Bất Ngờ** trong Mất việc bất ngờ.
  - Thanh trượt số suất, điểm hòa vốn, xe xôi SVG và nút **"Bỏ qua"** trong mô phỏng bán sáng Gánh xôi.
  - Cảnh báo lãi kép **quả cầu tuyết** khi xem trước trả tối thiểu & bảng so sánh **Tiền mua hàng ban đầu vs Tổng thực tế phải gánh** trong Thẻ tín dụng.
  - Biểu đồ **Sparkline SVG**, huy hiệu **"Kỷ lục mới!"**, lưu đủ kỷ lục 4/4 mini-game theo UID.
  - **0 lỗi runtime**, **0 console error ngoài dự kiến**.

---

## 5. Xác minh an toàn & cô lập dữ liệu

- Không ghi bất kỳ dữ liệu mini-game hay kỷ lục nào lên **Cloud Firestore**; không sửa `firestore.rules`.
- Không sửa đổi dữ liệu thật của người dùng: Giao dịch (`moneycare_transactions_${uid}`), Số dư, Ngân sách, Thống kê, Hồ sơ, Dashboard, Firebase Auth, App Check, Firebase AI Logic.
- Không làm thay đổi **XP, Level, Streak** (tab `Hôm nay`) và tiến độ **90 bài học** (tab `Lộ trình`).
- Tương thích ngược hoàn toàn với các key `localStorage` ván chơi cũ của cả 4 game (không crash khi có dữ liệu đang chơi dở từ phiên bản trước).

---

## 6. Checklist đề xuất cho bạn chơi thử & nghiệm thu

1. Mở MoneyCare Academy → chuyển sang tab **"Hồ sơ khó"** và kiểm tra giao diện Arcade Hub (4 thẻ game, độ khó sao, thể loại, bộ đếm Hạng S).
2. Vào **Boss Battle – 7 ngày với 200k**: thử kéo vuốt thẻ Trái/Phải (nhìn chấm Preview Dot trên thanh HUD), thử bật/tắt tiếng `🔊/🔇`, trải nghiệm Thẻ Sự Kiện Bất Ngờ và xem màn chấm hạng + biểu đồ Sparkline cuối ván.
3. Vào **Gánh xôi khởi nghiệp**: kéo thanh trượt số suất (xem xe xôi SVG & điểm hòa vốn thay đổi), bấm **"Mở bán ca sáng"** xem tua nhanh `06:00 → 10:00` và thử nút **"Bỏ qua"**.
4. Vào **Mất việc bất ngờ** & **Thẻ tín dụng**: thử xem trước trả tối thiểu để thấy cảnh báo lãi kép quả cầu tuyết và bảng so sánh tiền mua ban đầu vs tổng thực tế phải gánh ở màn kết quả.
5. Thử tắt mạng (Offline) và mở lại một ván game để xác nhận chơi mượt 100% không cần internet.
6. Khi bạn hài lòng, báo mình biết để tiến hành deploy Firebase Hosting (hoặc điều chỉnh độ khó/nhịp độ game nếu cần).
