# knowdium! — Implementation Roadmap

## Completed
- [x] Initial React + TypeScript + Vite game loop (Classic, Blitz, Survival) with The Trivia API integration and WebGL/WebM BrandHero.

## Phase 1: Cleanup & Modular Refactor
- [ ] Remove buggy FI/RU browser translation worker (`translationWorker.ts`, `translateTrivia.ts`) and simplify UI to English-only until high-quality server-side translations are viable.
- [ ] Refactor `src/App.tsx` into clean feature folders (`game-modes/`, `ui/`, `api/`) and implement the new **Relaxed Mode** vs. **Competitive Mode** rulesets.
- [ ] Add an in-app **Bug Report** button & modal (capturing question ID, game mode, and user note).

## Phase 2: Accounts, Leaderboards & Challenges
- [ ] Set up backend API + Neon PostgreSQL database and implement **Google OAuth 2.0** sign-in.
- [ ] Build **Competitive Mode** server-validated scoring and main leaderboard.
- [ ] Build **Daily & Weekly Challenges** (fixed question sets per difficulty) with dedicated leaderboards.

## Phase 3: Social Modes & Progression Economy
- [ ] Build **Shared Mode** (multi-player local turn-based scoring on one device).
- [ ] Build **Party Mode** (PC/TV Master screen + QR-paired smartphone controllers).
- [ ] Implement **Badges**, **Credits**, and a **Collectible Items** shop/showcase on user profiles.
