# Steering: Technical Standards (.kiro/steering/tech.md)
- Pure ES6 Modules (`type="module"`), zero build toolchain required, instant GitHub Pages deployment.
- Strict separation of concerns: `synth.js` (audio), `arcade.js` (60fps game loop), `apps.js` (AI/BBS/Teletext/Editor), `main.js` (OS kernel & shortcuts).
- Accessibility: All CRT scanline overlays must never block clicks (`pointer-events: none`) and must include a 1-click `CRT FX OFF` toggle.
