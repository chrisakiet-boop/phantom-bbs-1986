# PHANTOM BBS 1986 — Kowloon Neon AI-Resurrected CRT Operating System

> **Kiroween 2026 Hackathon Submission · Category: Resurrection**
> **Live Demo:** https://chrisakiet-boop.github.io/phantom-bbs-1986/
> **Demo Video (1080p):** https://www.youtube.com/watch?v=VXMeHM6TScA
> **Deep Links:** [`#teletext`](https://chrisakiet-boop.github.io/phantom-bbs-1986/#teletext) · [`#oracle`](https://chrisakiet-boop.github.io/phantom-bbs-1986/#oracle) · [`#bbs`](https://chrisakiet-boop.github.io/phantom-bbs-1986/#bbs) · [`#writer`](https://chrisakiet-boop.github.io/phantom-bbs-1986/#writer) · [`#arcade`](https://chrisakiet-boop.github.io/phantom-bbs-1986/#arcade) · [`#kiro`](https://chrisakiet-boop.github.io/phantom-bbs-1986/#kiro)

---

## Why We Resurrected 1986 (The Quiet Internet Manifesto)
Modern web apps drown users in infinite feeds, popups, and sterile dashboards. In 1986, dialing into a Bulletin Board System (BBS) felt calm, tactile, and electric: one keyboard, six function keys (`F1–F6`), zero distractions. **PHANTOM BBS 1986** resurrects that 1986 CRT & Teletext experience and remixes it with **live 2026 public data streams**, **procedural Web Audio**, **5 retro-neon world city themes**, and **5-language localization**.

---

## How We Built It with Kiro (`.kiro/` Spec-Driven Workflow)
Rather than vibe-coding ad hoc, we structured the entire application around Kiro's spec-driven architecture inside [`.kiro/`](./.kiro/):

1. **Requirements Spec ([`.kiro/specs/requirements.md`](./.kiro/specs/requirements.md)):**
   - Authored EARS-format functional requirements (`FR-01` through `FR-04`) defining the procedural 56k dial-up handshake, 5 switchable city themes, 6 keyboard-driven modules, and zero-install GitHub Pages performance.
2. **Technical Design & Task Breakdown ([`.kiro/specs/design.md`](./.kiro/specs/design.md), [`.kiro/specs/tasks.md`](./.kiro/specs/tasks.md)):**
   - Separated concerns into 7 focused ES6 modules (`synth.js`, `arcade.js`, `apps.js`, `live-feeds.js`, `bbs-i18n.js`, `main.js`) with zero bundler overhead.
3. **Product & Tech Steering ([`.kiro/steering/product.md`](./.kiro/steering/product.md), [`.kiro/steering/tech.md`](./.kiro/steering/tech.md)):**
   - Enforced strict rules: zero external audio MP3s (100% Web Audio API synthesis), lossless 5-language DOM rendering (`EN / VI / CN / JP / KR`), and clean offline fallback when live APIs are unreachable.
4. **Accessibility Agent Hook ([`.kiro/hooks/crt-accessibility-guard.json`](./.kiro/hooks/crt-accessibility-guard.json)):**
   - Enforces `pointer-events: none` on CRT scanlines so clicks are never blocked, contrast compliance across all 5 city palettes, and a 1-click `CRT FX: OFF` toggle.
   - Judges can run `/audit` live inside `[F2] AI ORACLE` or inspect the spec files directly inside `[F6] .KIRO`.

---

## Live Data Sources & Transparency
- **P100 Tech Teletext:** Live top stories fetched directly in-browser from the official **Hacker News Firebase API** (`hacker-news.firebaseio.com/v0/topstories.json`) with exact UTC fetch timestamp and direct source links.
- **P300 Weather Teletext:** Real-time satellite temperature, wind speed, and humidity fetched from **Open-Meteo** (`api.open-meteo.com/v1/forecast`) for Hong Kong, Mt. Fuji/Tokyo, New York, and Paris/London with exact UTC fetch timestamp.
- **Local Persistence:** BBS posts, WordStar drafts, and Phantom Invaders high scores are stored transparently in browser `localStorage` (zero fake backend claims).

## License
MIT License — see [LICENSE](./LICENSE).
