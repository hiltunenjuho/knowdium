# knowdium! — Project Plan & Vision

## Core Concept
A fast, competitive, and social browser trivia platform powered by The Trivia API, evolving from a solo client-side trivia game into a structured multi-mode quiz platform with accounts, leaderboards, challenges, and progression.

## Strategic Pivot (Current Decision)
1. **Pause/Remove Broken Local Machine Translations:** Temporarily remove Finnish (`fi`) and Russian (`ru`) OPUS-MT browser translations so development focuses 100% on rock-solid English gameplay, clean architecture, and multiplayer/competitive features without translation bugs.
2. **Structured Game Modes:**
   - **Relaxed Mode:** Custom settings (categories, difficulty, question count, optional timer, hints). Unranked.
   - **Shared Mode:** Local pass-and-play / split-turn multiplayer on a single device.
   - **Party Mode:** TV/PC browser acts as the "Master Screen"; players join via QR code on their phones over WebRTC/WebSockets.
   - **Competitive Mode:** Standardized strict ruleset feeding the main global leaderboard.
   - **Daily & Weekly Challenges:** Deterministic seeded question sets per difficulty tier where all players compete on identical questions for dedicated challenge leaderboards.
3. **Progression & Economy:** User accounts (Google OAuth), profile badges earned from competitions/streaks, account credits for collectible items, and an in-app Bug Report tool.
