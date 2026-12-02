# MONEYCARE ACADEMY – HARD CASES ARCADE UPGRADE CHECKPOINTS

## Checkpoint 0 – Audit (COMPLETED)
- [x] Audited `AGENTS.md`, `GLOSSARY.md`, `web/src/styles/global.css`, `ViBeMascot.tsx`, `AcademyPage.tsx`, `HardCasesTab.tsx`.
- [x] Audited all 4 Hard Cases engines (`bossBattle200k.ts`, `stickyRiceGame.ts`, `jobLossGame.ts`, `creditCardGame.ts`) and views (`BossBattleView.tsx`, `StickyRiceGameView.tsx`, `JobLossGameView.tsx`, `CreditCardGameView.tsx`).
- [x] Audited all 4 UID-scoped `localStorage` services (`bossBattleStorageService.ts`, `stickyRiceStorageService.ts`, `jobLossStorageService.ts`, `creditCardStorageService.ts`) to guarantee full backward compatibility with existing Phase 3–4 saved games.
- [x] Verified `git status` — isolated strictly to Academy Hard Cases tab & game modules; zero impact on real transactions, budgets, profile, dashboard, Firebase Auth/Firestore/AI, XP, Level, Streak, or 90-day Roadmap.

## Checkpoint 1 – Shared Mini-Game Kit (COMPLETED)
- [x] `web/src/utils/gameSound.ts` (Web Audio API pure synth + mute persistence + autoplay-safe)
- [x] `web/src/services/hardCasesRecordsService.ts` (UID-scoped personal records & safe JSON migration/fallback)
- [x] `web/src/components/academy/gamekit/ViBeGameMascot.tsx` (5 moods: confident, thinking, sweating, celebrating, bankrupt)
- [x] `web/src/components/academy/gamekit/GameHudBar.tsx` (Animated count-up/down, floating delta, danger pulse, preview dots, audio toggle)
- [x] `web/src/components/academy/gamekit/SwipeDecisionCard.tsx` (60fps Pointer swipe left/right + 3rd option support + button/keyboard fallback + double-submit lock)
- [x] `web/src/components/academy/gamekit/GameResultScreen.tsx` (Rank S/A/B/C/F, SVG sparkline, dynamic lessons, new record badge)
- [x] Lightweight CSS animations in `web/src/styles/global.css`

## Checkpoint 2 – Game 1: Boss Battle (7 ngày với 200k) (COMPLETED)
- [x] Pure random events + rank formula (`S/A/B/C/F`) + dynamic lessons in `bossBattle200k.ts`
- [x] Interactive Swipe Survival UI in `BossBattleView.tsx`

## Checkpoint 3 – Game 2: Gánh xôi khởi nghiệp (7 ngày) (COMPLETED)
- [x] Weather/context metadata + break-even calculator + rank formula in `stickyRiceGame.ts`
- [x] Interactive Prep (dynamic SVG cart + slider) + 2.8s fast-forward selling simulation (with Skip) in `StickyRiceGameView.tsx`

## Checkpoint 4 – Game 3 & 4 (Mất việc bất ngờ & Thẻ tín dụng) (COMPLETED)
- [x] Pure random events + rank formula in `jobLossGame.ts` + Swipe Survival UI in `JobLossGameView.tsx`
- [x] Rank formula & total paid vs original cost summary in `creditCardGame.ts` + Swipe + Compound Interest visualizer in `CreditCardGameView.tsx`

## Checkpoint 5 – Arcade Hub & Personal Records (COMPLETED)
- [x] Upgrade `HardCasesTab.tsx` cards with difficulty stars, genre badge, best rank / in-progress state, honest offline disclosure
- [x] Wire personal records recording on game completion in `AcademyPage.tsx` (strictly localStorage per UID)

## Checkpoint 6 – Verification & Acceptance Report (COMPLETED)
- [x] Unit tests for all 4 game engines, ranking, random events, sound/records, corrupt localStorage fallback + full regression suite (16/16 suites PASSED)
- [x] `tsc -b && vite build` (0 TypeScript errors, 2103 modules, zero heavy game engines or audio assets)
- [x] Interactive & responsive QA on 375px / 390px / 430px in Headless Chrome (43/43 checks PASSED: 0px horizontal overflow, 0 console/runtime errors, 100% offline PWA verified)
- [x] Write `MONEYCARE_HARD_CASES_GAME_UPGRADE_REPORT.md`
