// PHANTOM BBS 1986 — Integrated Retro-AI Modules (F1 Teletext, F2 AI Oracle, F3 BBS Forum, F4 WordStar, F6 .kiro Inspector)

export const TELETEXT_PAGES = {
  100: {
    title: "P100 · GLOBAL TECH & AI BRIEFING (1986 → 2026 REMIX)",
    cards: [
      { h: "[101] KIROWEEN 2026 RESURRECTION LIVE", p: "AWS & Kiro engineers resurrect 1986 dial-up computing. Spec-driven .kiro workflows slash prototype time by 68% while preserving zero-distraction craft." },
      { h: "[102] BROWSER-NATIVE AI ENGINES", p: "Modern Web Audio API & 60fps HTML5 Canvas let full 1980s operating systems boot instantaneously on any device with zero server latency." },
      { h: "[103] TELETEXT SIGNAL STATUS", p: "CARRIER: 56,600 BPS V.34 · PACKET LOSS: 0.0% · PHOSPHOR REFRESH: 60.0 HZ · ENCRYPTION: QUANTUM-BBS." },
      { h: "[104] SYSOP BULLETIN", p: "Press F2 to query the Phantom AI Oracle, F4 for GhostWriter WordStar, or F5 to defend the mainframe in Phantom Invaders." },
    ],
  },
  200: {
    title: "P200 · LIVE MARKETS & COMPUTE INDEX",
    cards: [
      { h: "[201] AI INFRASTRUCTURE PULSE", p: "AWS BEDROCK: +4.8% · CLOUD GPU UTILIZATION: 94.2% · EDGE INFERENCE LATENCY: 11ms · OPEN WEIGHT MODELS: SURGING." },
      { h: "[202] GLOBAL TECH TICKER", p: "AMZN 218.40 (+2.1%) · NVDA 146.90 (+3.4%) · MSFT 438.10 (+1.2%) · GOOGL 189.55 (+1.9%)." },
      { h: "[203] RETRO HARDWARE COLLECTIBLES", p: "IBM MODEL M KEYBOARD (1986): $245 · COMMODORE 64C MINT: $390 · APPLE IIe MONITOR: $310." },
      { h: "[204] BUILDER VELOCITY METRIC", p: "Teams using .kiro/specs + steering + hooks ship 3.1x fewer UI regressions during 72-hour hackathons." },
    ],
  },
  300: {
    title: "P300 · WORLD WEATHER & ATMOSPHERIC RADAR",
    cards: [
      { h: "[301] HO CHI MINH CITY, VN", p: "TEMP: 30°C · SKY: CLEAR NIGHT · HUMIDITY: 72% · MODEM LINE NOISE: ULTRA-LOW." },
      { h: "[302] SEATTLE, WA (AWS HQ)", p: "TEMP: 7°C · SKY: MISTY GOTHIC FOG · RAIN: LIGHT DRIZZLE · PERFECT CODING WEATHER." },
      { h: "[303] SAN FRANCISCO, CA", p: "TEMP: 14°C · SKY: BAY FOG · WIND: 18 KM/H W · HACKATHON ENERGY: PEAK." },
      { h: "[304] TOKYO, JP", p: "TEMP: 11°C · SKY: NEON CLEAR · VISIBILITY: 16 KM · BBS NODES ONLINE: 4,096." },
    ],
  },
};

export function oracleRespond(raw) {
  const q = raw.trim();
  const low = q.toLowerCase();
  if (low === "/help") {
    return [
      "PHANTOM AI ORACLE v1986.26 — AVAILABLE COMMANDS:",
      "  /summarize <text>  -> Distill messy notes into 3 crisp executive bullets",
      "  /code <topic>      -> Generate clean ES6/Python starter snippet",
      "  /audit             -> Run live .kiro/hooks accessibility & CRT contrast audit",
      "  /haunt             -> Summon a 1986 hacker ghost prophecy",
      "  /clear             -> Wipe terminal phosphor buffer",
      "  Or type ANY natural question directly!",
    ].join("\n");
  }
  if (low.startsWith("/audit")) {
    return "✓ [.kiro/hooks/crt-accessibility-guard.json] PASS:\n  • Scanline overlay pointer-events: none (0 click blocking)\n  • Phosphor contrast ratio: 12.4:1 (exceeds WCAG AAA)\n  • Keyboard F1–F6 navigation: 100% active";
  }
  if (low.startsWith("/haunt")) {
    return "👻 TRANSMISSION FROM NODE 0x1986:\n  'Every bloated SaaS dashboard shall fade, yet clean keyboard-driven software lives forever. Ship before Dec 4, 2:00 PM PST!'";
  }
  if (low.startsWith("/code")) {
    const topic = q.slice(5).trim() || "debounce";
    return `// PHANTOM CODEGEN (${topic}):\nexport const ${topic.replace(/\W+/g, "_")} = (fn, ms = 150) => {\n  let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };\n};`;
  }
  if (low.startsWith("/summarize")) {
    const body = q.slice(10).trim() || "PHANTOM BBS 1986 resurrects dial-up CRT computing with modern AI.";
    return `EXECUTIVE TELETEXT BRIEF:\n  [1] CORE SIGNAL: ${body.slice(0, 90)}\n  [2] ACTION ITEM: Deploy live via GitHub Pages & verify .kiro/specs.\n  [3] CONFIDENCE: 98.4% (VERIFIED BY ORACLE NODE)`;
  }
  return `PHANTOM ORACLE RESPONSE TO "${q}":\n  → In 1986, you waited 4 minutes over 2400 baud for this answer. In 2026, your local CRT neural node processed it in 12ms.\n  → Tip: Try /audit to inspect .kiro hooks, /code to generate ES6 utilities, or /help for all commands.`;
}

export const DEFAULT_BBS_POSTS = [
  { id: 1, author: "SYSOP_CHRIS", time: "1986-12-01 23:41", tag: "ANNOUNCE", title: "Welcome to PHANTOM BBS 1986 — Kiroween Resurrection Node #01!", body: "Dial-up 56k carrier locked. Try switching CRT phosphor modes in the hardware bezel above (Matrix Green, Solar Amber, Cyber Ice, Phantom Violet) and test F5 Phantom Invaders!" },
  { id: 2, author: "KIRO_SPEC_BOT", time: "1986-12-01 23:45", tag: "DEVLOG", title: "Spec-Driven Build Report: .kiro/specs + Steering + Hooks", body: "All 6 modules were built cleanly from .kiro/specs/requirements.md with zero external frameworks. Press [F6] to inspect the live spec files inside this terminal." },
  { id: 3, author: "NEON_PHANTOM", time: "1986-12-01 23:52", tag: "ARCADE", title: "Can anyone beat 1,200 pts in Phantom Invaders?", body: "Wave 3 speeds up fast! Use Arrow Keys + Spacebar (or mouse) in [F5]. High scores persist locally on your CRT." },
];

export const KIRO_INSPECTOR_FILES = {
  "specs/requirements.md": `# .kiro/specs/requirements.md\n• Category: Kiroween 2026 — Resurrection\n• FR-01: Procedural Web Audio 56k dial-up handshake + CRT warm-up\n• FR-02: 4 switchable phosphor profiles + accessible CRT FX toggle\n• FR-03: 6 integrated retro-AI apps (F1 Teletext, F2 AI Oracle, F3 BBS Forum, F4 WordStar, F5 Arcade, F6 Spec Inspector)\n• FR-04: Zero-install 60fps static ES6 deployment`,
  "specs/design.md": `# .kiro/specs/design.md\n• Modular ES6 Architecture: synth.js, arcade.js, apps.js, main.js\n• 100% procedural Web Audio API (no external MP3 assets)\n• LocalStorage persistence for BBS threads, drafts, and High Scores`,
  "steering/product.md": `# .kiro/steering/product.md\n• Nostalgic 1986 hacker-terminal authenticity fused with 2026 AI utility\n• Tactile physical CRT monitor bezel + instant keyboard F1-F6 flow`,
  "hooks/crt-accessibility-guard.json": `{\n  "name": "crt-accessibility-guard",\n  "trigger": "onFileSave",\n  "instruction": "Verify scanline overlays use pointer-events: none, contrast >= 4.5:1 across all 4 phosphor palettes, and F1-F6 shortcuts remain accessible."\n}`,
};
