import { RetroSynth } from "./synth.js?v=6";
import { PhantomArcade } from "./arcade.js?v=6";
import { TELETEXT_PAGES, oracleRespond, DEFAULT_BBS_POSTS, KIRO_INSPECTOR_FILES } from "./apps.js?v=6";
import { FULL_I18N, STORY_I18N } from "./bbs-i18n.js?v=9";
import { fetchLiveHackerNews, fetchLiveWorldWeather, runRealKiroDomAudit, generateAsciiBanner, askLiveOracle } from "./live-feeds.js?v=10";

const synth = new RetroSynth();
const BBS_KEY = "phantom_bbs_posts_v1";
const DRAFT_KEY = "phantom_bbs_wordstar_v1";

// 1. Hardware Bezel Controls (4 World 1986 Neon City Themes + Custom Glowing Landmark SVGs)
const CITY_THEMES = {
  hk: {
    title: "PHANTOM BBS 1986 · HONG KONG NEON OS", sign: "九龍霓虹", node: "HONG KONG · 1986",
    wave: ["#ff2a85", "#ffd166", "#00f5d4"],
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M24 4v6M12 16c4-4 20-4 24 0M15 16v18c0 4 4 7 9 7s9-3 9-7V16M15 24h18M24 41v4" stroke="#ff2a85" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="24" r="4" fill="#ffd166"/></svg>`,
  },
  fuji: {
    title: "PHANTOM BBS 1986 · MT. FUJI TOKYO OS", sign: "富士東京", node: "FUJI JAPAN · 1986",
    wave: ["#ff2e55", "#ff85b3", "#7dd3fc"],
    svg: `<svg viewBox="0 0 48 48" fill="none"><circle cx="33" cy="13" r="6" fill="#ff2e55"/><path d="M4 39L19 16h10l15 23H4z" stroke="#ff5c93" stroke-width="2.5" stroke-linejoin="round"/><path d="M16.5 20l4.5 4 3-2.5 3 2.5 4.5-4L29 16H19l-2.5 4z" fill="#e0f2fe"/></svg>`,
  },
  green: {
    title: "PHANTOM BBS 1986 · NEW YORK CYBER OS", sign: "NYC 1986", node: "NEW YORK · 1986",
    wave: ["#00ff88", "#00d4ff", "#ffd60a"],
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M24 5v5M16 14l4 4M32 14l-4 4M14 22h20M18 22v19h12V22M12 41h24" stroke="#00ff88" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 10l4 8h-8l4-8z" fill="#ffd60a"/></svg>`,
  },
  amber: {
    title: "PHANTOM BBS 1986 · PARIS SUNSET OS", sign: "PARIS 86", node: "PARIS · 1986",
    wave: ["#ff4d6d", "#ffb703", "#38bdf8"],
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M24 4l-3 14-8 24h6l5-10 5 10h6l-8-24-3-14zM17 24h14M19 16h10" stroke="#ffb703" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="7" r="2.5" fill="#ff4d6d"/></svg>`,
  },
  ghost: {
    title: "PHANTOM BBS 1986 · LONDON SOHO OS", sign: "SOHO 86", node: "LONDON · 1986",
    wave: ["#c084fc", "#ff3366", "#22d3ee"],
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M24 4l5 10v28H19V14l5-10zM15 42h18" stroke="#c084fc" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24" cy="23" r="5" stroke="#22d3ee" stroke-width="2.2"/><path d="M24 20v3l2 2" stroke="#ff3366" stroke-width="2" stroke-linecap="round"/></svg>`,
  },
};

function applyCityTheme(p) {
  document.documentElement.setAttribute("data-phosphor", p);
  document.querySelectorAll("[data-set-phosphor]").forEach((b) => b.classList.toggle("active", b.dataset.setPhosphor === p));
  const c = CITY_THEMES[p] || CITY_THEMES.hk;
  const h1 = document.querySelector(".hk-hero-left h1");
  const kanji = document.querySelector(".hk-kanji");
  const nodeStrong = document.querySelector(".hk-sign-meta strong");
  const landmark = document.getElementById("city-landmark");
  if (h1) h1.textContent = c.title;
  if (kanji) kanji.textContent = c.sign;
  if (nodeStrong) nodeStrong.textContent = c.node;
  if (landmark) landmark.innerHTML = c.svg;
}

document.querySelectorAll("[data-set-phosphor]").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyCityTheme(btn.dataset.setPhosphor);
    synth.beep();
  });
});
applyCityTheme("hk");

document.getElementById("btn-crt-fx")?.addEventListener("click", (e) => {
  const scr = document.getElementById("crt-screen");
  const on = scr.classList.toggle("fx-on");
  e.currentTarget.textContent = on ? "CRT FX: ON" : "CRT FX: OFF";
  synth.keyClick();
});

document.getElementById("btn-audio")?.addEventListener("click", (e) => {
  const on = synth.toggle();
  e.currentTarget.textContent = on ? "AUDIO: ON" : "AUDIO: OFF";
});

// 2. Boot / 56k Dial-Up Handshake Overlay
const bootOverlay = document.getElementById("boot-overlay");
const bootStatus = document.getElementById("boot-status");
document.getElementById("btn-power-on")?.addEventListener("click", () => {
  synth.dialModem();
  bootStatus.textContent = "ATDT 1-800-KIRO-1986 ... NEGOTIATING V.34 56,600 BPS CARRIER ...";
  setTimeout(() => {
    bootStatus.textContent = "CONNECT 56600 / ARQ / V90 — WELCOME TO PHANTOM BBS 1986!";
  }, 1250);
  setTimeout(() => {
    bootOverlay.hidden = true;
  }, 2250);
});
document.getElementById("btn-skip-dial")?.addEventListener("click", () => {
  synth.beep();
  bootOverlay.hidden = true;
});

// 3. F1–F6 Module Navigation + Deep-Link Hash Routing (#teletext, #oracle, #bbs, #writer, #arcade, #kiro)
const VALID_TABS = new Set(["teletext", "oracle", "bbs", "writer", "arcade", "kiro"]);
let arcade = null;
function switchTab(tab, pushHash = true) {
  if (!VALID_TABS.has(tab)) tab = "teletext";
  document.querySelectorAll(".fn-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
  document.querySelectorAll(".view-pane").forEach((p) => { p.hidden = p.id !== `pane-${tab}`; });
  if (pushHash && location.hash !== `#${tab}`) history.replaceState(null, "", `#${tab}`);
  synth.keyClick();
  if (tab !== "arcade" && arcade) arcade.stop();
}
document.querySelectorAll(".fn-btn").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
window.addEventListener("hashchange", () => {
  const h = location.hash.replace(/^#/, "");
  if (VALID_TABS.has(h)) switchTab(h, false);
});
window.addEventListener("keydown", (e) => {
  const map = { F1: "teletext", F2: "oracle", F3: "bbs", F4: "writer", F5: "arcade", F6: "kiro" };
  if (map[e.key]) { e.preventDefault(); switchTab(map[e.key]); }
});

// 4. [F1] Teletext Renderer
let curLang = "en";
let curTelePage = 100;
let liveHN = null;
let liveHNTime = "";
let liveWeather = null;
let liveWeatherTime = "";

function renderTeletext(pageNum) {
  curTelePage = pageNum;
  const pack = FULL_I18N[curLang] || FULL_I18N.en;
  const pg = (pack.teletext && pack.teletext[pageNum]) || TELETEXT_PAGES[pageNum] || TELETEXT_PAGES[100];
  let cards = pg.cards;
  let title = pg.title;
  if (pageNum === 100 && liveHN) {
    cards = liveHN;
    title = `${pg.title} · ● LIVE HACKER NEWS (API · ${liveHNTime})`;
  } else if (pageNum === 300 && liveWeather) {
    cards = liveWeather;
    title = `${pg.title} · ● OPEN-METEO LIVE (${liveWeatherTime})`;
  }
  document.getElementById("tt-title").textContent = title;
  document.getElementById("tt-grid").innerHTML = cards.map((c) => `
    <div class="crt-box">
      <h3>${c.h}</h3>
      <p>${c.p}${c.url ? ` <a href="${c.url}" target="_blank" rel="noopener" style="color:var(--crt-accent);font-weight:800;">[OPEN ↗]</a>` : ""}</p>
    </div>
  `).join("");
  document.querySelectorAll("[data-tt]").forEach((b) => b.classList.toggle("active", Number(b.dataset.tt) === pageNum));
}

// Fetch real live 2026 Hacker News & Open-Meteo World Weather with real UTC timestamp!
fetchLiveHackerNews().then((items) => {
  if (items) {
    liveHN = items;
    liveHNTime = new Date().toISOString().slice(11, 19) + " UTC";
    if (curTelePage === 100) renderTeletext(100);
  }
});
fetchLiveWorldWeather().then((items) => {
  if (items) {
    liveWeather = items;
    liveWeatherTime = new Date().toISOString().slice(11, 19) + " UTC";
    if (curTelePage === 300) renderTeletext(300);
  }
});
document.querySelectorAll("[data-tt]").forEach((b) => b.addEventListener("click", () => { synth.keyClick(); renderTeletext(Number(b.dataset.tt)); }));
renderTeletext(100);

// 5. [F2] Phantom AI Oracle Terminal
const termLog = document.getElementById("term-log");
const termInput = document.getElementById("term-input");
function appendTerm(text, cls = "") {
  const div = document.createElement("div");
  div.className = `term-line ${cls}`;
  div.style.whiteSpace = "pre-wrap";
  div.textContent = text;
  termLog.appendChild(div);
  termLog.scrollTop = termLog.scrollHeight;
}
appendTerm("PHANTOM AI ORACLE NODE [CONNECTED 56.6K] — TYPE /help, /audit, /code, /haunt OR ANY QUESTION.", "sys");

async function submitOracle() {
  const val = termInput.value.trim();
  if (!val) return;
  synth.keyClick();
  const low = val.toLowerCase();
  if (low === "/clear") { termLog.innerHTML = ""; termInput.value = ""; return; }
  if (low.startsWith("/key ")) {
    const k = val.slice(5).trim();
    if (k === "off") { localStorage.removeItem("phantom_bbs_gemini_key"); appendTerm("✓ Gemini BYOK cleared (using Live Wikipedia Knowledge Feed).", "sys"); }
    else { localStorage.setItem("phantom_bbs_gemini_key", k); appendTerm("✓ Gemini API Key saved in local browser storage! Ask any question for live Gemini 3 Flash answers.", "sys"); }
    termInput.value = "";
    return;
  }
  appendTerm(`SYSOP@1986> ${val}`, "user");
  termInput.value = "";

  if (low.startsWith("/audit")) { appendTerm(runRealKiroDomAudit()); synth.beep(); return; }
  if (low.startsWith("/art")) { appendTerm(generateAsciiBanner(val.slice(4).trim() || "KIRO 1986")); synth.beep(); return; }
  if (low.startsWith("/hn")) { appendTerm(liveHN ? liveHN.map((x) => `${x.h}\n  ${x.p}`).join("\n") : "Fetching live Hacker News feed..."); synth.beep(); return; }
  if (low === "/help" || low.startsWith("/code") || low.startsWith("/haunt") || low.startsWith("/summarize")) {
    appendTerm(oracleRespond(val)); synth.beep(); return;
  }

  // Real Live AI / Knowledge Query (Gemini BYOK or Live Wikipedia REST API!)
  appendTerm("... DIALING NEURAL KNOWLEDGE NODE ...", "sys");
  const liveAns = await askLiveOracle(val);
  appendTerm(liveAns || oracleRespond(val));
  synth.beep();
}
document.getElementById("btn-term-send")?.addEventListener("click", submitOracle);
termInput?.addEventListener("keydown", (e) => { synth.keyClick(); if (e.key === "Enter") submitOracle(); });
document.querySelectorAll("[data-quick-cmd]").forEach((b) => {
  b.addEventListener("click", () => { termInput.value = b.dataset.quickCmd; submitOracle(); });
});

// 6. [F3] Dial-Up BBS Forum
function loadPosts() {
  try {
    const saved = JSON.parse(localStorage.getItem(BBS_KEY) || "null");
    const base = (FULL_I18N[curLang] || FULL_I18N.en).bbsPosts || DEFAULT_BBS_POSTS;
    return saved && saved.length ? [...saved, ...base] : base;
  } catch {
    return (FULL_I18N[curLang] || FULL_I18N.en).bbsPosts || DEFAULT_BBS_POSTS;
  }
}
function renderBBS() {
  const posts = loadPosts();
  document.getElementById("bbs-list").innerHTML = posts.map((p) => `
    <div class="bbs-post">
      <div class="bbs-post-head"><span>[${p.tag}] ${p.title}</span><span>@${p.author} · ${p.time}</span></div>
      <div style="font-size:12px;line-height:1.5;">${p.body}</div>
    </div>
  `).join("");
}
document.getElementById("bbs-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("bbs-title").value.trim();
  const body = document.getElementById("bbs-body").value.trim();
  if (!title || !body) return;
  const saved = (() => { try { return JSON.parse(localStorage.getItem(BBS_KEY) || "[]"); } catch { return []; } })();
  saved.unshift({ id: Date.now(), author: "CHRIS_1986", time: new Date().toLocaleTimeString(), tag: "LIVE", title, body });
  localStorage.setItem(BBS_KEY, JSON.stringify(saved));
  document.getElementById("bbs-title").value = "";
  document.getElementById("bbs-body").value = "";
  synth.beep();
  renderBBS();
});
renderBBS();

// 7. [F4] GhostWriter WordStar 1986 Editor
const writerArea = document.getElementById("writer-area");
writerArea.value = localStorage.getItem(DRAFT_KEY) || `# PHANTOM BBS 1986 — SYSOP FIELD NOTES\n\nWelcome to distraction-free CRT writing.\nType your ideas here, click [AI OUTLINE] or [AI POLISH], or export directly to Markdown.\n`;
writerArea.addEventListener("input", () => {
  localStorage.setItem(DRAFT_KEY, writerArea.value);
  document.getElementById("writer-wc").textContent = `${writerArea.value.trim().split(/\s+/).filter(Boolean).length} WORDS`;
});
document.getElementById("btn-ai-outline")?.addEventListener("click", () => {
  synth.beep();
  writerArea.value += `\n\n## AI-GENERATED OUTLINE\n1. Hook: Resurrecting 1986 dial-up speed with 2026 AI clarity\n2. Core Demo: 56k Handshake -> Teletext -> Oracle CLI -> Phantom Invaders\n3. Spec-Driven Proof: .kiro/specs, steering, and accessibility hooks\n`;
  writerArea.dispatchEvent(new Event("input"));
});
document.getElementById("btn-export-md")?.addEventListener("click", () => {
  synth.beep();
  const blob = new Blob([writerArea.value], { type: "text/markdown" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "PHANTOM_BBS_1986_NOTE.md";
  a.click();
});

// 8. [F5] Phantom Invaders Arcade
arcade = new PhantomArcade(document.getElementById("arcade-canvas"), synth, {
  score: document.getElementById("arc-score"),
  hi: document.getElementById("arc-hi"),
  wave: document.getElementById("arc-wave"),
  lives: document.getElementById("arc-lives"),
});
document.getElementById("btn-arc-start")?.addEventListener("click", () => { synth.beep(); arcade.start(); });

// 9. [F6] .kiro Spec Inspector
function renderKiroFile(key) {
  document.getElementById("kiro-code").textContent = KIRO_INSPECTOR_FILES[key] || "";
  document.querySelectorAll("[data-kfile]").forEach((b) => b.classList.toggle("active", b.dataset.kfile === key));
}
document.querySelectorAll("[data-kfile]").forEach((b) => b.addEventListener("click", () => { synth.keyClick(); renderKiroFile(b.dataset.kfile); }));
renderKiroFile("specs/requirements.md");

// 10. Live CRT Clock
setInterval(() => {
  const el = document.getElementById("os-clock");
  if (el) el.textContent = new Date().toLocaleTimeString([], { hour12: false });
}, 1000);

// === V2 UPGRADE: 60FPS LIVE 56K OSCILLOSCOPE + CHIPTUNE + 5-LANGUAGE SWITCHER ===
document.getElementById("btn-music")?.addEventListener("click", (e) => {
  const on = synth.toggleMusic();
  e.currentTarget.textContent = on ? "♪ CHIPTUNE: ON" : "♪ CHIPTUNE: OFF";
  e.currentTarget.classList.toggle("active", on);
});

function applyBbsLang(lang) {
  curLang = lang;
  const t = FULL_I18N[lang] || FULL_I18N.en;
  const tabs = ["teletext", "oracle", "bbs", "writer", "arcade", "kiro"];
  const icons = ["📺", "🔮", "☎️", "💾", "🕹️", "👻"];
  tabs.forEach((tb, i) => {
    const btn = document.querySelector(`.fn-btn[data-tab="${tb}"]`);
    if (btn) btn.innerHTML = `<span class="fn-ico">${icons[i]}</span><span>[F${i + 1}] ${t.tabs[i]}</span>`;
  });
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el && val) el.textContent = val; };
  const setPh = (id, val) => { const el = document.getElementById(id); if (el && val) el.placeholder = val; };

  setTxt("hero-desc", t.heroDesc);
  setTxt("pill-1", t.p1);
  setTxt("pill-2", t.p2);
  setTxt("pill-3", t.p3);
  setTxt("city-status", t.cityStatus);
  setTxt("scope-title", t.scopeTitle);
  setTxt("nodes-title", t.nodesTitle);

  // [F1] Teletext buttons & active page
  const ttBtns = document.querySelectorAll("#pane-teletext .tt-pages button");
  ttBtns.forEach((b, i) => { if (t.ttBtns[i]) b.textContent = t.ttBtns[i]; });
  renderTeletext(curTelePage);

  // [F2] AI Oracle CLI
  setTxt("oracle-head", t.oracleHead);
  setPh("term-input", t.oraclePh);
  setTxt("btn-term-send", t.oracleBtn);

  // [F3] BBS Forum (header, ALL posts, form, placeholders, submit button)
  setTxt("bbs-head", t.bbsHead);
  setTxt("bbs-form-head", t.bbsFormHead);
  setPh("bbs-title", t.bbsSubPh);
  setPh("bbs-body", t.bbsBodyPh);
  setTxt("bbs-send-btn", t.bbsSend);
  renderBBS();

  // [F4] WordStar Editor
  setTxt("writer-head", t.writerHead);
  setTxt("btn-ai-outline", t.writerOutline);
  setTxt("btn-export-md", t.writerExport);

  // [F5] Arcade HUD
  setTxt("lbl-arc-score", t.arcScore);
  setTxt("lbl-arc-hi", t.arcHi);
  setTxt("lbl-arc-lives", t.arcLives);
  setTxt("btn-arc-start", t.arcStart);

  // [F6] Kiro Specs + Footer + Boot Overlay
  setTxt("kiro-head", t.kiroHead);
  setTxt("footer-l", t.footerL);
  setTxt("footer-r", t.footerR);
  setTxt("boot-status", t.bootStatus);
  setTxt("btn-power-on", t.bootDial);
  setTxt("btn-skip-dial", t.bootSkip);

  // Story Manifesto Modal (5 languages)
  const st = STORY_I18N[lang] || STORY_I18N.en;
  setTxt("btn-open-story", st.btn);
  setTxt("story-title", st.title);
  const sBody = document.getElementById("story-body");
  if (sBody) {
    sBody.innerHTML = st.chapters.map((c) => `<div class="story-chap"><h4>${c.h}</h4><p>${c.p}</p></div>`).join("");
  }
}

const storyModal = document.getElementById("story-modal");
document.getElementById("btn-open-story")?.addEventListener("click", () => { synth.beep(); storyModal.hidden = false; });
document.getElementById("story-close")?.addEventListener("click", () => { synth.keyClick(); storyModal.hidden = true; });
storyModal?.addEventListener("click", (e) => { if (e.target === storyModal) storyModal.hidden = true; });

document.getElementById("bbs-lang")?.addEventListener("change", (e) => {
  applyBbsLang(e.target.value);
  synth.beep();
});
applyBbsLang("en");
const stampFeedUtc = () => {
  const el = document.getElementById("tt-updated-utc");
  if (el) el.textContent = new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";
};
stampFeedUtc();
setInterval(stampFeedUtc, 60000);
const initHash = location.hash.replace(/^#/, "");
if (VALID_TABS.has(initHash)) switchTab(initHash, false);

// Live 60fps 56k Modem Carrier Oscilloscope Canvas (Multi-Color HK Neon Gradient!)
const scopeCanvas = document.getElementById("scope-canvas");
if (scopeCanvas) {
  const sctx = scopeCanvas.getContext("2d");
  let phase = 0;
  function drawScope() {
    const W = scopeCanvas.width, H = scopeCanvas.height;
    const curKey = document.documentElement.getAttribute("data-phosphor") || "hk";
    const city = CITY_THEMES[curKey] || CITY_THEMES.hk;
    const fg = city.wave[2];
    sctx.fillStyle = "rgba(8, 6, 18, 0.36)";
    sctx.fillRect(0, 0, W, H);

    sctx.strokeStyle = "rgba(255,255,255,0.06)";
    sctx.lineWidth = 1;
    for (let x = 0; x < W; x += 48) { sctx.beginPath(); sctx.moveTo(x, 0); sctx.lineTo(x, H); sctx.stroke(); }
    sctx.beginPath(); sctx.moveTo(0, H / 2); sctx.lineTo(W, H / 2); sctx.stroke();

    sctx.save();
    const grad = sctx.createLinearGradient(0, 0, W, 0);
    grad.addColorStop(0, city.wave[0]);
    grad.addColorStop(0.5, city.wave[1]);
    grad.addColorStop(1, city.wave[2]);
    sctx.strokeStyle = grad;
    sctx.shadowColor = city.wave[0];
    sctx.shadowBlur = 12;
    sctx.lineWidth = 2.6;
    sctx.beginPath();
    for (let x = 0; x < W; x += 4) {
      const y = H / 2
        + Math.sin(x * 0.032 + phase) * 34
        + Math.sin(x * 0.085 - phase * 1.9) * 16
        + Math.cos(x * 0.14 + phase * 3.1) * 7;
      if (x === 0) sctx.moveTo(x, y);
      else sctx.lineTo(x, y);
    }
    sctx.stroke();
    sctx.restore();

    sctx.fillStyle = city.wave[1];
    sctx.font = "700 11px 'JetBrains Mono', monospace";
    sctx.fillText(`RX: 56.6 KBPS · SNR: 38.4 dB · CRC: OK · PKTS: ${Math.floor(phase * 140)}`, 12, 20);
    phase += 0.055;
    requestAnimationFrame(drawScope);
  }
  drawScope();
}
