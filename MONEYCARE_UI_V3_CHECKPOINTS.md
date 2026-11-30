# MONEYCARE V3 — CHECKPOINT PROGRESS TRACKER
## MoneyCare Blue Horizon – Premium Modern Fintech

> **Git Baseline:** Branch `main`, latest commit `261c579` (`feat(academy): update roadmap and financial simulation games`), local uncommitted UI V2 edits preserved (NO reset, NO commit, NO push, NO deploy).  
> **Approved Aesthetic Reference:** MoneyCare Blue Horizon — Nền xanh dương gradient có chiều sâu & sóng mềm, Balance Card xanh đậm kèm minh họa heo tiết kiệm, thẻ Thu/Chi trắng-pastel có sóng đáy, MoneyCare AI kèm mascot robot thân thiện, MoneyCare Academy xanh tím kèm mũ tốt nghiệp & sách, thẻ Ngân sách trắng, Giao dịch gần đây trên nền xanh và BottomNavigation trắng với nút `+` nổi bật.

---

## Bảng Audit toàn bộ Route & Màn hình (`web/src/app/router.tsx`)

| STT | Route | Component | Chức năng hiện tại | Vấn đề UI hiện tại (V2 -> V3) | Ưu tiên | Checkpoint | Trạng thái |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `/home` | `DashboardPage` | Số dư, Thu/Chi, AI, Academy, Ngân sách, GD gần đây | Nền xám trắng đơn điệu, thiếu nền Blue Horizon, thiếu minh họa heo tiết kiệm/robot AI/sách Academy, Academy chưa dùng gradient xanh-tím | Cao nhất | CP1 | PASS |
| 2 | `/transactions` | `TransactionHistoryPage` | Tìm kiếm, lọc nâng cao, tab Tất cả/Thu/Chi, chọn tháng, danh sách nhóm ngày | Nền trắng phẳng, chưa có header Blue Horizon và bề mặt card nổi trên nền xanh nhạt | Cao | CP2 | PASS |
| 3 | `/transactions/new`, `/transactions/:id/edit` | `TransactionFormPage` | Thêm/sửa giao dịch, định dạng tiền VND, chọn danh mục, ngày dd/MM/yyyy, ghi chú | Cần header xanh đồng bộ, vùng nhập liệu sáng sắc nét với điểm nhấn Royal Blue V3 | Cao | CP3 | PASS |
| 4 | `/analytics`, `/budget` | `AnalyticsPage`, `BudgetPage` | Thống kê Recharts (cột/tròn), tổng quan dòng tiền, hạn mức ngân sách tháng & danh mục | Cần nâng cấp Header Blue Horizon, thẻ chart & ngân sách nổi khối mềm mại | Cao | CP4 | PASS |
| 5 | `/profile` | `ProfilePage` | Thông tin tài khoản, sửa hồ sơ, cài đặt, đồng bộ, đăng xuất | Cần banner đầu trang Blue Horizon, thẻ cài đặt và modal đồng bộ V3 | Trung bình | CP5 | PASS |
| 6 | `/ai-assistant` | `AIAssistantPage` + 7 `components/ai/*` | Trợ lý AI Firebase AI Logic, quyền riêng tư, gợi ý, lịch sử hội thoại | Nâng cấp Header Blue Horizon + mascot AI V3, giữ vùng chat sáng dễ đọc | Cao | CP6 | PASS |
| 7 | `/academy` (3 tabs + Lesson + 4 Games) | `AcademyPage` + 11 `components/academy/*` | Hôm nay (XP/Level/Streak/Quiz), Lộ trình 90 bài tự do, Hồ sơ khó (4 game) | Đồng bộ header & bảng màu V3 Blue Horizon + xanh tím học tập, nâng cấp giao diện cả 4 game views | Cao | CP7 | PASS |
| 8 | `/login`, `/register` | `LoginPage`, `RegisterPage` | Đăng nhập, đăng ký, quên mật khẩu (Firebase Auth) | Nâng cấp nền Blue Horizon nhẹ + form card kính/trắng sắc nét, đồng bộ nút & input | Trung bình | CP8 | PASS |
| 9 | `/`, `/splash`, `/onboarding/1..3` + Common | `SplashPage`, `Onboarding1..3Page`, `Toast`, `ConfirmDialog`, `LoadingState`, `EmptyState`, `MobileFrame` | Splash, 3 bước Onboarding, phản hồi hệ thống | Đồng bộ Splash & Onboarding với Blue Horizon V3, hoàn thiện các dialog/trạng thái phụ | Trung bình | CP9 | PASS |

---

## Nhật ký tiến độ từng Checkpoint

- **CP1 (Design System V3 + Illustrations + Dashboard):** PASS — Build + `finance.test.ts` + 5/5 viewports (0 overflow, 0 console errors), chụp `v3_dashboard_390px.png`.
- **CP2 (Danh sách giao dịch):** PASS — Build + `transactionHistoryAndForm.test.ts` + `transactionFormat.test.ts` + 5/5 viewports, chụp `v3_transactions_390px.png`.
- **CP3 (Thêm & Sửa giao dịch):** PASS — Build + `transactionService.test.ts` + 5/5 viewports, chụp `v3_add_transaction_390px.png`.
- **CP4 (Thống kê & Ngân sách):** PASS — Build + `finance.test.ts` + 5/5 viewports (0 overflow, 0 console errors), chụp `v3_analytics_390px.png` và `v3_budget_390px.png`.
- **CP5 (Cá nhân & Cài đặt):** PASS — Build + 5/5 viewports (0 overflow, 0 console errors), chụp `v3_profile_390px.png`.
- **CP6 (MoneyCare AI Chatbot):** PASS — Build + `aiConversationService.test.ts` + `financeContextBuilder.test.ts` + 5/5 viewports (0 overflow, 0 console errors), chụp `v3_ai_assistant_390px.png`.
- **CP7 (MoneyCare Academy + 4 trò chơi):** PASS — Build + 12/12 Academy & Hard Case unit tests + 5/5 viewports (0 overflow, 0 console errors), chụp `v3_academy_today_390px.png`, `v3_academy_roadmap_390px.png`, `v3_academy_hardcases_390px.png`, `v3_academy_boss_battle_390px.png`.
- **CP8 (Login & Register):** PASS — Build + `authErrors.test.ts` (11/11) + 5/5 viewports (0 overflow, 0 console errors), chụp `v3_login_390px.png` và `v3_register_390px.png`.
- **CP9 (Splash, Onboarding & Màn hình phụ):** PASS — Build + 5/5 viewports (0 overflow, 0 console errors), chụp `v3_splash_390px.png`, `v3_onboarding1_390px.png`, `v3_onboarding2_390px.png`, `v3_onboarding3_390px.png`.

> **TỔNG KẾT CHECKPOINT:** 9 / 9 Checkpoints PASS! Chuyển sang Full Application Regression QA.
