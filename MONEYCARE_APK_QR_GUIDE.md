# MoneyCare V3.5 — Hướng Dẫn Đóng Gói Android APK (TWA) & Mã QR Demo Lớp

Tài liệu này tổng hợp đầy đủ hiện trạng đóng gói **Android TWA APK** từ bản PWA đang chạy trên Firebase Hosting (`https://moneycare-2cde5.web.app`), cấu hình **Digital Asset Links** (`/.well-known/assetlinks.json`), script xuất **mã QR độ phân giải cao (1024×1024 PNG)** cho Slide 01, và các bước phát hành cuối cùng.

---

## 1. Thông Tin Đóng Gói APK (TWA Chuẩn Google)

- **Thư mục project TWA độc lập:** `android-twa/` (tách biệt hoàn toàn, không đụng tới thư mục `app/` cũ và không thay đổi bất kỳ logic nào của `web/` hay `firestore.rules`).
- **Thư viện TWA chính thức:**
  - `com.google.androidbrowserhelper:androidbrowserhelper:2.8.0`
  - `com.google.androidbrowserhelper:locationdelegation:1.1.2` (hỗ trợ ủy quyền quyền GPS liền mạch)
  - `androidx.browser:browser:1.10.0`
- **Metadata ứng dụng:**
  - **Tên hiển thị:** `MoneyCare`
  - **Package ID (`applicationId`):** `com.moneycare.app`
  - **Phiên bản:** `versionName = "3.5.0"` (`versionCode = 1`)
  - **SDK:** `minSdk = 24` (Android 7.0+) · `compileSdk = 36` · `targetSdk = 36`
  - **Host & Launch URL:** `https://moneycare-2cde5.web.app/`
  - **Chế độ hiển thị:** `portrait`, splash screen xanh dương `#123FC7` + icon MoneyCare
  - **Chữ ký số:** PKCS12 release keystore local (`android-twa/moneycare-release.keystore`, đã chặn trong `.gitignore`), bật đủ V1 + V2 + V3 signing.
- **File APK release đã build thành công:**
  - Nguồn Gradle: `android-twa/app/build/outputs/apk/release/app-release.apk`
  - Bản phát hành (sau khi chạy script bước 3 bên dưới): `release-artifacts/MoneyCare-v3.5.apk`

---

## 2. Cấu Hình Digital Asset Links (Ẩn Thanh Địa Chỉ Trình Duyệt)

Để khi mở file `.apk` trên Android, ứng dụng chạy **full màn hình 100% như app Native** (không còn thanh URL của Chrome):

1. **File xác thực đã tạo:** `web/public/.well-known/assetlinks.json`
   - `package_name`: `com.moneycare.app`
   - `sha256_cert_fingerprints`:
     ```text
     7A:85:9F:7A:B8:C6:02:63:24:39:BE:27:D4:01:6C:8A:69:03:4A:A5:89:4F:52:2E:7A:BD:AD:29:C2:73:26:21
     ```
2. **Cấu hình `firebase.json` đã bổ sung chuẩn Firebase Hosting:**
   - Thêm `"appAssociation": "NONE"` dưới `"hosting"` để Firebase không tự ghi đè `/.well-known/assetlinks.json` bằng mảng rỗng `[]`.
   - Gỡ `"**/.*"` khỏi `"hosting.ignore"` (thay bằng `"**/.DS_Store"`) để CLI không bỏ sót thư mục `.well-known/`.
   - Gắn header `Content-Type: application/json; charset=utf-8` và `Cache-Control: no-cache` cho `/.well-known/assetlinks.json`.

> **Lưu ý quan trọng:** Trước khi deploy Firebase Hosting, mở file APK trên điện thoại vẫn hoạt động đầy đủ nhưng tạm hiện thanh địa chỉ Chrome Custom Tab ở trên cùng. Ngay sau khi chạy `firebase deploy --only hosting`, đường dẫn `https://moneycare-2cde5.web.app/.well-known/assetlinks.json` sẽ hoạt động và ứng dụng tự ẩn hoàn toàn thanh địa chỉ (chạy fullscreen native).

---

## 3. Chạy 1 Lệnh Duy Nhất Để Hoàn Tất Copy APK, Build Web, Tạo & Kiểm Định Mã QR

> Lý do: IDE đang chờ bạn bấm xác nhận quyền chạy lệnh terminal cho các lệnh ghi/build ngoài `git status`. Bạn chỉ cần mở Terminal tại thư mục gốc `C:\Users\thien\AndroidStudioProjects\MoneyCare` và chạy **1 lệnh duy nhất**:

```bash
node scripts/verify-twa-release.mjs
```

Lệnh này sẽ tự động thực hiện và kiểm chứng toàn bộ:
1. Copy `android-twa/app/build/outputs/apk/release/app-release.apk` → `release-artifacts/MoneyCare-v3.5.apk` và in dung lượng chính xác.
2. Chạy `apksigner verify --verbose --print-certs` & `aapt2 dump badging` để xác nhận chữ ký hợp lệ và khớp `com.moneycare.app` + `SHA-256`.
3. Chạy `npm run build` trong `web/` và xác nhận `web/dist/.well-known/assetlinks.json` khớp 100% với APK.
4. Tự động tạo **2 ảnh mã QR độ phân giải cao `1024×1024` PNG** (Error Correction `H`) và giải mã ngược kiểm tra khớp từng ký tự URL:
   - `release-artifacts/qr/qr-moneycare-apk-android.png` → `https://github.com/chuongtht5407-eng/MoneyCare-QuanLyChiTieu/releases/download/v3.5/MoneyCare-v3.5.apk`
   - `release-artifacts/qr/qr-moneycare-pwa-ios.png` → `https://moneycare-2cde5.web.app`
5. Kiểm tra `git status --short` bảo đảm **0** file `.keystore`, `.jks`, `keystore.properties`, `.env.local` hay `.apk` bị đưa vào Git.

### Tạo lại mã QR với link tải APK khác (nếu đổi sang Google Drive / link khác):

```bash
npx -y -p qrcode -p jsqr -p pngjs node scripts/generate-qr.mjs --apk-url "https://link-tai-apk-cua-ban" --pwa-url "https://moneycare-2cde5.web.app" --verify
```

---

## 4. Kiểm Tra An Toàn Git (Đã Xác Minh)

`.gitignore` gốc đã bổ sung các quy tắc chặn tuyệt đối bí mật & file nhị phân nặng:
- `android-twa/*.keystore`, `android-twa/*.jks`, `*.keystore`, `*.jks`
- `android-twa/keystore.properties`, `android-twa/local.properties`
- `android-twa/.gradle/`, `android-twa/build/`, `android-twa/app/build/`
- `release-artifacts/`, `*.apk`

Đã kiểm tra `git status --short`: **KHÔNG có** bất kỳ file `.keystore`, `.jks`, `keystore.properties`, `.env.local` hay `.apk` nào nằm trong danh sách theo dõi hoặc untracked của Git.

---

## 5. Hai Bước Phát Hành Cuối Cùng (Chờ Bạn Xác Nhận Sau Khi Test APK Trên Máy Thật)

Trước tiên, hãy copy `release-artifacts/MoneyCare-v3.5.apk` (hoặc `android-twa/app/build/outputs/apk/release/app-release.apk`) sang điện thoại Android của bạn để cài thử (bật *Cài đặt ứng dụng từ nguồn không xác định*) và test Camera quét AI, Ghi âm, GPS, Lịch ảnh.

Khi đã hài lòng, thực hiện 2 bước phát hành cuối cùng:

### Bước A — Deploy `assetlinks.json` lên Firebase Hosting (để APK chạy Fullscreen)
Chạy tại thư mục gốc repo (sau khi `npm run build` trong `web/`):
```bash
npx firebase-tools deploy --only hosting
```
Sau khi deploy xong, mở kiểm tra trên trình duyệt:
`https://moneycare-2cde5.web.app/.well-known/assetlinks.json`
-> Phải trả về HTTP `200 OK` chứa đúng `com.moneycare.app` và mã `SHA-256`.

### Bước B — Đưa File `MoneyCare-v3.5.apk` Lên GitHub Releases (Tag `v3.5`)
*(Máy hiện chưa cài `gh` CLI nên kéo thả trực tiếp trên trình duyệt là nhanh nhất — mất ~15 giây):*
1. Mở: `https://github.com/chuongtht5407-eng/MoneyCare-QuanLyChiTieu/releases/new`
2. **Choose a tag:** gõ `v3.5` (Create new tag: `v3.5` on publish), chọn target `main`.
3. **Release title:** `MoneyCare v3.5 — Android APK Demo`
4. Kéo thả file **`release-artifacts/MoneyCare-v3.5.apk`** vào ô *Attach binaries by dropping them here*.
5. Bấm **Publish release**.
6. Kiểm tra lại đường dẫn tải trực tiếp khớp 100% với mã QR Android:
   `https://github.com/chuongtht5407-eng/MoneyCare-QuanLyChiTieu/releases/download/v3.5/MoneyCare-v3.5.apk`

> **Mẹo Slide 01 khi demo trên lớp:** Đặt 2 mã QR cạnh nhau — bên trái ghi **"Android: Quét tải APK cài trực tiếp"**, bên phải ghi **"iPhone / Dự phòng: Quét mở Web App (PWA)"**.
