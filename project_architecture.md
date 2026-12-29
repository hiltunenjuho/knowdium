# knowdium! — Architecture Map

> **Current Reality:** React 19 + TypeScript + Vite static SPA (`src/App.tsx`, `src/data/triviaApi.ts`) using `localStorage` for personal bests and Web Workers + Transformers.js for translations. No backend yet.

## Target Modular Architecture (ADHD-Friendly & AI-Scannable)
Split monolithic `src/App.tsx` into strict feature modules so every AI prompt touches only 1–2 small files:
- `src/features/game-modes/` (Relaxed, Shared, Party, Competitive, Challenges engines & strict scoring rules)
- `src/features/party/` (Host room state + QR mobile controller sync via PeerJS/WebRTC or lightweight backend room)
- `src/features/auth-profile/` (Google OAuth session, user profile, badges, collectible items inventory, credits)
- `src/features/leaderboards/` (Competitive & Daily/Weekly Challenge rankings)
- `src/features/feedback/` (In-app Bug Report modal + payload submission)

## Backend & Persistence (Planned)
- **Backend API:** Lightweight REST API (.NET 10 or Node/Cloudflare Workers) + PostgreSQL (Neon) for Google OAuth users, deterministic daily/weekly question seeds, verified score submissions, leaderboards, badges, credits, and bug reports.
