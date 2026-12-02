# PHANTOM BBS 1986 — Technical Design Specification (.kiro/specs/design.md)

## Architecture Overview
```
phantom-bbs-1986/
├── .kiro/
│   ├── specs/ (requirements.md, design.md, tasks.md)
│   ├── steering/ (product.md, tech.md)
│   └── hooks/ (crt-accessibility-guard.json)
├── index.html          # CRT Bezel Shell, Status Bar, F1-F6 Function Keys, 6 Modules
├── styles.css          # Authentic CRT Scanlines, Phosphor Bloom, 4 Themes, Hardware Bezel
├── synth.js            # Procedural Web Audio API: 56k Modem Handshake, Mechanical Keys, Arcade SFX
├── apps.js             # Teletext Engine, Phantom AI Oracle, BBS Forum, GhostWriter Editor, Kiro Inspector
├── arcade.js           # 60fps Canvas ASCII Space Invaders ("Phantom Invaders")
└── main.js             # Boot Sequence, CRT Controls, F1-F6 Keyboard Navigation
```

## Key Engineering Decisions
1. **100% Procedural Audio (`synth.js`):** Zero MP3/WAV dependencies; uses Web Audio oscillators, FM modulation, and filtered noise bursts to recreate an authentic 1986 V.34 56k dial-up handshake and IBM Model M keyclicks.
2. **Accessible CRT Layering:** Scanline and curvature overlays use `pointer-events: none` and can be toggled off instantly (`CRT FX: ON/OFF`) for accessibility compliance.
3. **Resilient State Persistence:** BBS posts, GhostWriter drafts, phosphor theme preference, and Arcade high scores persist in `localStorage`.
