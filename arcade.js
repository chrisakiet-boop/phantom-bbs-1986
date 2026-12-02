// [F5] PHANTOM INVADERS — 60fps Retro CRT ASCII Space Shooter with Persistent High Scores

const HS_KEY = "phantom_bbs_arcade_hs_v1";

export class PhantomArcade {
  constructor(canvas, synth, hud) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.synth = synth;
    this.hud = hud;
    this.W = canvas.width;
    this.H = canvas.height;
    this.running = false;
    this.keys = new Set();
    this.score = 0;
    this.wave = 1;
    this.lives = 3;
    this.highScore = Number(localStorage.getItem(HS_KEY) || "1200");
    this.playerX = this.W / 2;
    this.bullets = [];
    this.enemies = [];
    this.sparks = [];
    this.dir = 1;
    this.cd = 0;
    this.lastTs = performance.now();

    window.addEventListener("keydown", (e) => {
      if (!this.running) return;
      if (["ArrowLeft", "ArrowRight", "Space", "KeyA", "KeyD"].includes(e.code)) {
        this.keys.add(e.code);
        if (e.code === "Space") e.preventDefault();
      }
    });
    window.addEventListener("keyup", (e) => this.keys.delete(e.code));
    this.canvas.addEventListener("mousemove", (e) => {
      if (!this.running) return;
      const r = this.canvas.getBoundingClientRect();
      this.playerX = Math.max(28, Math.min(this.W - 28, ((e.clientX - r.left) / r.width) * this.W));
    });
    this.canvas.addEventListener("mousedown", () => { if (this.running) this.shoot(); });

    this.spawnWave();
    this.updateHud();
    this.draw();
  }

  start() {
    this.score = 0;
    this.wave = 1;
    this.lives = 3;
    this.bullets = [];
    this.sparks = [];
    this.playerX = this.W / 2;
    this.spawnWave();
    this.running = true;
    this.lastTs = performance.now();
    this.updateHud();
    this.loop(this.lastTs);
  }

  stop() { this.running = false; }

  spawnWave() {
    this.enemies = [];
    const glyphs = ["{@@}", "/MM\\", "<XX>", "[oo]"];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 9; col++) {
        this.enemies.push({
          x: 88 + col * 72,
          y: 52 + row * 40,
          glyph: glyphs[row],
          pts: (4 - row) * 50,
          alive: true,
        });
      }
    }
    this.dir = 1;
  }

  shoot() {
    if (this.cd > 0) return;
    this.cd = 0.2;
    this.bullets.push({ x: this.playerX, y: this.H - 42, vy: -520 });
    this.synth.laser();
  }

  updateHud() {
    if (this.hud.score) this.hud.score.textContent = String(this.score).padStart(5, "0");
    if (this.hud.hi) this.hud.hi.textContent = String(this.highScore).padStart(5, "0");
    if (this.hud.wave) this.hud.wave.textContent = `WAVE ${this.wave}`;
    if (this.hud.lives) this.hud.lives.textContent = "▲".repeat(Math.max(0, this.lives));
  }

  loop(ts) {
    if (!this.running) return;
    const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
    this.lastTs = ts;
    this.step(dt);
    this.draw();
    requestAnimationFrame((t) => this.loop(t));
  }

  step(dt) {
    if (this.cd > 0) this.cd -= dt;
    if (this.keys.has("ArrowLeft") || this.keys.has("KeyA")) this.playerX = Math.max(28, this.playerX - 360 * dt);
    if (this.keys.has("ArrowRight") || this.keys.has("KeyD")) this.playerX = Math.min(this.W - 28, this.playerX + 360 * dt);
    if (this.keys.has("Space")) this.shoot();

    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i];
      b.y += b.vy * dt;
      if (b.y < 0) { this.bullets.splice(i, 1); continue; }
      for (const e of this.enemies) {
        if (e.alive && Math.abs(b.x - e.x) < 22 && Math.abs(b.y - e.y) < 16) {
          e.alive = false;
          this.bullets.splice(i, 1);
          this.score += e.pts;
          if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem(HS_KEY, String(this.highScore));
          }
          this.synth.explode();
          for (let k = 0; k < 8; k++) {
            const a = Math.random() * Math.PI * 2;
            this.sparks.push({ x: e.x, y: e.y, vx: Math.cos(a) * 140, vy: Math.sin(a) * 140, life: 0.35 });
          }
          this.updateHud();
          break;
        }
      }
    }

    const alive = this.enemies.filter((e) => e.alive);
    if (!alive.length) {
      this.wave += 1;
      this.spawnWave();
      this.updateHud();
      return;
    }

    const spd = 48 + this.wave * 18 + (36 - alive.length) * 2.4;
    let hitEdge = false;
    for (const e of alive) {
      e.x += this.dir * spd * dt;
      if (e.x > this.W - 36 || e.x < 36) hitEdge = true;
    }
    if (hitEdge) {
      this.dir *= -1;
      for (const e of alive) {
        e.y += 18;
        if (e.y > this.H - 58) {
          this.lives -= 1;
          this.synth.explode();
          this.updateHud();
          if (this.lives <= 0) { this.running = false; return; }
          this.spawnWave();
          break;
        }
      }
    }

    this.sparks = this.sparks.filter((s) => { s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt; return s.life > 0; });
  }

  draw() {
    const ctx = this.ctx;
    const fg = getComputedStyle(document.documentElement).getPropertyValue("--crt-fg").trim() || "#33ff66";
    ctx.fillStyle = "rgba(3, 8, 5, 0.92)";
    ctx.fillRect(0, 0, this.W, this.H);

    ctx.fillStyle = fg;
    ctx.shadowColor = fg;
    ctx.shadowBlur = 10;
    ctx.font = "700 18px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";

    for (const e of this.enemies) {
      if (e.alive) ctx.fillText(e.glyph, e.x, e.y);
    }
    for (const b of this.bullets) {
      ctx.fillRect(b.x - 2, b.y - 10, 4, 14);
    }
    for (const s of this.sparks) {
      ctx.fillText("*", s.x, s.y);
    }

    // Player ASCII Cannon
    ctx.fillText("/^▲^\\", this.playerX, this.H - 22);

    if (!this.running && this.lives <= 0) {
      ctx.fillStyle = "rgba(0,0,0,0.75)";
      ctx.fillRect(0, 0, this.W, this.H);
      ctx.fillStyle = fg;
      ctx.font = "800 32px 'JetBrains Mono', monospace";
      ctx.fillText("SYSTEM BREACHED — GAME OVER", this.W / 2, this.H / 2 - 10);
      ctx.font = "700 16px 'JetBrains Mono', monospace";
      ctx.fillText("CLICK [START ARCADE] TO REBOOT", this.W / 2, this.H / 2 + 28);
    }
  }
}
