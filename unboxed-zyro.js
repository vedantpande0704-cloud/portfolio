/* Shared Zyro Navbar Picker + Floating Companion for Unboxed subpages */
(function () {
  var hdr = document.querySelector(".hn");
  var navIn = document.querySelector(".hn-in");
  if (!hdr || !navIn || document.getElementById("semiBtn")) return;

  var RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var COARSE = matchMedia("(pointer: coarse)").matches;
  var COLOURS = [
    ["Haldi", "#F2B533"], ["Kesar", "#F28A2E"], ["Gulmohar", "#E4573D"],
    ["Mehendi", "#7E8F3C"], ["Jaipur blue", "#3F86D1"], ["Jamun", "#6B3F7C"], ["Chai", "#A8743E"]
  ];
  var SHAPES = ["round", "clover", "flower", "square"];
  var MATS = ["fabric", "glass", "glow", "plastic"];

  var st = document.createElement("style");
  st.textContent =
    "#semiBtn{display:inline-flex;align-items:center;gap:7px;border:1.5px solid #16130F;background:#FFFFFF;color:#16130F;border-radius:999px;height:38px;padding:0 13px 0 6px;cursor:pointer;font:700 13.5px var(--display);white-space:nowrap;flex:none}" +
    "#semiBtn canvas{width:26px;height:26px;display:block}" +
    ".hn-pop{position:absolute;top:62px;right:clamp(16px,3vw,32px);width:min(390px,calc(100vw - 32px));background:#FFFFFF;border:1.5px solid #16130F;border-radius:14px;box-shadow:4px 4px 0 #16130F;padding:16px;z-index:95;display:grid;gap:14px;max-height:calc(100vh - 84px);overflow:auto;color:#16130F;font-family:var(--display)}" +
    ".hn-pop[hidden]{display:none!important}" +
    ".hn-pop-head{display:flex;gap:14px;align-items:center}" +
    ".hn-pop-head canvas{width:84px;height:84px;flex:none;background:#F3ECDD;border-radius:14px}" +
    ".hn-pop-head b{display:block;font:800 18px var(--display)}" +
    ".hn-pop-head p{margin:2px 0 0;font:400 13.5px/1.4 var(--display);color:#4A4843}" +
    ".hn-lbl{font:500 11px/1.3 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:#6F6B64}" +
    ".hn-seg{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}" +
    ".hn-seg button{display:inline-flex;align-items:center;gap:6px;border:1.5px solid #E3DACA;background:#FFFDF8;color:#16130F;border-radius:999px;padding:6px 12px;font:600 13px var(--display);cursor:pointer;min-height:34px}" +
    ".hn-seg button i{width:12px;height:12px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.15)}" +
    ".hn-seg button[aria-pressed='true']{background:#16130F;color:#FBF7EE;border-color:#16130F}" +
    ".hn-switch{display:flex;justify-content:space-between;align-items:center;gap:10px;font:700 14px var(--display)}" +
    ".hn-switch button{width:46px;height:26px;border-radius:13px;border:0;background:#D8D0C1;position:relative;cursor:pointer;flex:none}" +
    ".hn-switch button::after{content:'';position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .2s}" +
    ".hn-switch button[aria-pressed='true']{background:#2FA866}" +
    ".hn-switch button[aria-pressed='true']::after{transform:translateX(20px)}" +
    "#semi{position:fixed;left:0;top:0;width:64px;height:64px;z-index:86;pointer-events:none;will-change:transform}" +
    "#semi-say{position:fixed;left:0;top:0;z-index:87;pointer-events:none;background:#16130F;color:#FBF7EE;border-radius:14px 14px 14px 4px;padding:9px 12px;font:500 14px/1.35 var(--display);max-width:250px;opacity:0;transform:translateY(4px);transition:opacity .2s,transform .2s}" +
    "#semi-say.on{opacity:1;transform:none}" +
    "#semi-say small{display:block;font:500 9.5px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:#FFD23F;margin-bottom:5px}";
  document.head.appendChild(st);

  var hiBtn = navIn.querySelector(".hn-hi") || navIn.querySelector(".hn-menu");
  var btn = document.createElement("button");
  btn.className = "hn-btn";
  btn.type = "button";
  btn.id = "semiBtn";
  btn.setAttribute("aria-label", "Zyro settings");
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "semiPop");
  btn.innerHTML = '<canvas id="semiIcon" width="56" height="56" aria-hidden="true"></canvas><span class="t">Zyro</span> &#9662;';
  if (hiBtn) navIn.insertBefore(btn, hiBtn);
  else navIn.appendChild(btn);

  var pop = document.createElement("div");
  pop.className = "hn-pop";
  pop.id = "semiPop";
  pop.hidden = true;
  pop.setAttribute("role", "dialog");
  pop.setAttribute("aria-label", "Choose your Zyro");
  pop.innerHTML =
    '<div class="hn-pop-head"><canvas id="semiPreview" width="168" height="168" aria-hidden="true"></canvas><div><b>Pick your Zyro</b><p>It came in the box. It has opinions. Every version is called Zyro.</p></div></div>' +
    '<div class="hn-switch">Zyro follows me <button type="button" id="semiOn" aria-pressed="true" aria-label="Zyro on"></button></div>' +
    '<div><span class="hn-lbl">Shape</span><div class="hn-seg" id="sShape">' +
    SHAPES.map(function (s) { return '<button type="button" data-v="' + s + '">' + s[0].toUpperCase() + s.slice(1) + "</button>"; }).join("") +
    "</div></div>" +
    '<div><span class="hn-lbl">Material</span><div class="hn-seg" id="sMat">' +
    MATS.map(function (m) { return '<button type="button" data-v="' + m + '">' + m[0].toUpperCase() + m.slice(1) + "</button>"; }).join("") +
    "</div></div>" +
    '<div><span class="hn-lbl">Colour</span><div class="hn-seg" id="sCol">' +
    COLOURS.map(function (c) { return '<button type="button" data-v="' + c[1] + '"><i style="background:' + c[1] + '"></i>' + c[0] + "</button>"; }).join("") +
    "</div></div>" +
    '<div><span class="hn-lbl">Mood</span><div class="hn-seg" id="sState">' +
    '<button type="button" data-v="idle">Idle</button>' +
    '<button type="button" data-v="working">Working (specs on)</button>' +
    '<button type="button" data-v="sleeping">Sleeping</button>' +
    "</div></div>" +
    '<div class="hn-seg"><button type="button" id="semiRandom">Surprise me</button></div>';
  hdr.appendChild(pop);

  var canvas = document.createElement("canvas");
  canvas.id = "semi";
  canvas.width = 128;
  canvas.height = 128;
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  var sayEl = document.createElement("div");
  sayEl.id = "semi-say";
  sayEl.setAttribute("role", "status");
  sayEl.setAttribute("aria-live", "polite");
  document.body.appendChild(sayEl);

  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("wb4:" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("wb4:" + k, JSON.stringify(v)); } catch (e) {} }
  };
  var hex = function (h) { h = h.replace("#", ""); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); };
  var shadeC = function (c, s, j) { return c.map(function (v) { var o = s <= 1 ? v * s : v + (255 - v) * (s - 1) * 0.7; o *= j; return Math.max(0, Math.min(255, o | 0)); }); };
  var LV = (function () { var v = [-0.45, -0.6, 0.66], m = Math.hypot(v[0], v[1], v[2]); return v.map(function (x) { return x / m; }); })();

  function polarPath(cx, cy, R, kind) {
    var p = new Path2D(), N = 140;
    for (var i = 0; i <= N; i++) {
      var t = i / N * Math.PI * 2, r = R;
      if (kind === "clover") r = R * (0.86 + 0.14 * Math.cos(4 * t));
      if (kind === "flower") r = R * (0.88 + 0.12 * Math.cos(5 * t));
      if (kind === "square") { var n = 4.5; r = R * 0.93 / Math.pow(Math.pow(Math.abs(Math.cos(t)), n) + Math.pow(Math.abs(Math.sin(t)), n), 1 / n); }
      var x = cx + Math.cos(t) * r, y = cy + Math.sin(t) * r;
      if (i) p.lineTo(x, y); else p.moveTo(x, y);
    }
    p.closePath();
    return p;
  }

  function makeSprite(W, kind, mat, color) {
    var c = document.createElement("canvas");
    c.width = c.height = W;
    var ctx = c.getContext("2d");
    var col = hex(color), cx = W / 2, cy = W / 2, R = W * 0.33, path = polarPath(cx, cy, R, kind);
    if (mat === "fabric") {
      ctx.fillStyle = "rgb(" + shadeC(col, 0.42, 1) + ")"; ctx.fill(path);
      var bx = R * 1.25, n = Math.round((bx * 2) * (bx * 2) * 0.45), hl = W * 0.034;
      ctx.lineCap = "round"; ctx.lineWidth = Math.max(1, W * 0.0105);
      for (var i = 0; i < n; i++) {
        var x = cx + (Math.random() * 2 - 1) * bx, y = cy + (Math.random() * 2 - 1) * bx;
        if (!ctx.isPointInPath(path, x, y)) continue;
        var nx = (x - cx) / R, ny = (y - cy) / R, d2 = nx * nx + ny * ny, nz = Math.sqrt(Math.max(0.04, 1 - d2));
        var m = Math.hypot(nx, ny, nz); nx /= m; ny /= m; nz /= m;
        var dif = Math.max(0, nx * LV[0] + ny * LV[1] + nz * LV[2]), s = 0.3 + 0.85 * dif + 0.3 * Math.pow(dif, 14);
        var a = Math.atan2(ny, nx) + (Math.random() - 0.5) * 1.5 + 0.25, len = hl * (0.5 + Math.random() * 0.8) * (0.35 + 0.65 * Math.min(1, Math.sqrt(d2)));
        ctx.strokeStyle = "rgb(" + shadeC(col, s, 0.9 + Math.random() * 0.2) + ")";
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); ctx.stroke();
      }
    } else if (mat === "glass") {
      var g = ctx.createRadialGradient(cx, cy + R * 0.1, R * 0.1, cx, cy, R);
      g.addColorStop(0, "rgba(" + col + ",.18)"); g.addColorStop(0.7, "rgba(" + col + ",.42)"); g.addColorStop(1, "rgba(" + shadeC(col, 0.75, 1) + ",.85)");
      ctx.fillStyle = g; ctx.fill(path); ctx.save(); ctx.clip(path);
      var c2 = ctx.createRadialGradient(cx + R * 0.25, cy + R * 0.55, 0, cx + R * 0.25, cy + R * 0.55, R * 0.6);
      c2.addColorStop(0, "rgba(" + shadeC(col, 1.4, 1) + ",.9)"); c2.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = c2; ctx.fillRect(0, 0, W, W);
      ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = W * 0.03; ctx.lineCap = "round";
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.78, Math.PI * 1.08, Math.PI * 1.42); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.95)"; ctx.beginPath(); ctx.arc(cx + R * 0.42, cy - R * 0.38, W * 0.022, 0, Math.PI * 2); ctx.fill();
      ctx.restore(); ctx.strokeStyle = "rgba(" + shadeC(col, 0.6, 1) + ",.6)"; ctx.lineWidth = W * 0.008; ctx.stroke(path);
    } else {
      var gr = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.45, R * 0.05, cx, cy, R * 1.15);
      if (mat === "glow") {
        gr.addColorStop(0, "#FFF6D8"); gr.addColorStop(0.35, "rgb(" + shadeC(col, 1.1, 1) + ")"); gr.addColorStop(1, "rgb(" + shadeC(col, 0.75, 1) + ")");
        ctx.save(); ctx.shadowColor = "rgba(" + col + ",.85)"; ctx.shadowBlur = W * 0.12; ctx.fillStyle = gr; ctx.fill(path); ctx.restore();
      } else {
        gr.addColorStop(0, "rgb(" + shadeC(col, 1.35, 1) + ")"); gr.addColorStop(0.45, "rgb(" + shadeC(col, 1, 1) + ")"); gr.addColorStop(1, "rgb(" + shadeC(col, 0.5, 1) + ")");
        ctx.fillStyle = gr; ctx.fill(path); ctx.save(); ctx.clip(path);
        ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(cx - R * 0.32, cy - R * 0.48, R * 0.26, R * 0.13, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
    }
    return { canvas: c, eyes: [[W * 0.4, W * 0.47], [W * 0.6, W * 0.47]], er: W * 0.034 };
  }

  function Buddy(c, sprite) {
    this.c = c; this.ctx = c.getContext("2d"); this.s = sprite;
    this.look = [0, 0]; this.tl = [0, 0]; this.hop = 0; this.hv = 0;
    this.blink = 0; this.nb = 2 + Math.random() * 3; this.state = "idle"; this.t = 0; this.squash = 0;
  }
  Buddy.prototype.doHop = function () { if (this.hop === 0 && !RM) this.hv = -1; };
  Buddy.prototype.lookAt = function (dx, dy) { var m = Math.hypot(dx, dy) || 1, k = Math.min(1, m / 120); this.tl = [dx / m * k, dy / m * k]; };
  Buddy.prototype.draw = function (dt) {
    var c = this.c, ctx = this.ctx, s = this.s, W = c.width; this.t += dt;
    if (this.state === "working" && this.hop === 0 && !RM && Math.sin(this.t * 4) > 0.985) this.hv = -0.55;
    if (this.hv || this.hop) { this.hop += this.hv * dt * 4.2; this.hv += dt * 5.5; if (this.hop > 0) { this.hop = 0; this.hv = 0; this.squash = 0.18; } }
    this.squash = Math.max(0, this.squash - dt * 1.2);
    this.look[0] += (this.tl[0] - this.look[0]) * Math.min(1, dt * 8);
    this.look[1] += (this.tl[1] - this.look[1]) * Math.min(1, dt * 8);
    this.nb -= dt; if (this.nb < 0) { this.blink = 0.14; this.nb = 2.5 + Math.random() * 3.5; }
    this.blink = Math.max(0, this.blink - dt);
    ctx.clearRect(0, 0, W, c.height);
    var lift = this.hop * W * 0.35, breathe = RM ? 0 : (this.state === "sleeping" ? Math.sin(this.t * 1.6) * 0.025 : Math.sin(this.t * 2.2) * 0.012);
    var sy = 1 - this.squash + breathe, sx = 1 + this.squash * 0.8 - breathe * 0.5, sh = 1 + lift / (W * 0.4);
    ctx.fillStyle = "rgba(0,0,0," + (0.2 / sh) + ")"; ctx.beginPath(); ctx.ellipse(W / 2, W * 0.86, W * 0.24 * Math.max(0.5, 1 / sh * 1.1), W * 0.04, 0, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.translate(W / 2, W * 0.84 + lift); ctx.scale(sx, sy); ctx.translate(-W / 2, -W * 0.84);
    ctx.drawImage(s.canvas, 0, 0, W, W);
    var asleep = this.state === "sleeping", er = s.er;
    s.eyes.forEach(function (pair) {
      var ex = pair[0], ey = pair[1], x = ex + this.look[0] * er * 1.6, y = ey + this.look[1] * er * 1.3;
      ctx.fillStyle = "#17120C";
      if (asleep) { ctx.strokeStyle = "#17120C"; ctx.lineWidth = Math.max(1.5, er * 0.45); ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(ex, ey - er * 0.3, er * 0.9, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke(); return; }
      var h = this.blink > 0 ? 0.12 : 1;
      ctx.beginPath(); ctx.ellipse(x, y, er, er * 1.45 * h, 0, 0, Math.PI * 2); ctx.fill();
      if (h === 1) { ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.beginPath(); ctx.arc(x - er * 0.35, y - er * 0.55, er * 0.32, 0, Math.PI * 2); ctx.fill(); }
    }, this);
    if (this.state === "working") {
      var x1 = s.eyes[0][0], y1 = s.eyes[0][1], x2 = s.eyes[1][0], y2 = s.eyes[1][1], r = er * 2.5;
      ctx.lineWidth = Math.max(1.6, W * 0.016); ctx.strokeStyle = "#1B1B1B"; ctx.fillStyle = "rgba(200,230,255,.28)";
      [[x1, y1], [x2, y2]].forEach(function (pt) { ctx.beginPath(); ctx.arc(pt[0], pt[1], r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
      ctx.beginPath(); ctx.moveTo(x1 + r, y1 - r * 0.2); ctx.quadraticCurveTo((x1 + x2) / 2, y1 - r * 0.6, x2 - r, y2 - r * 0.2); ctx.stroke();
    }
    ctx.restore();
    if (asleep && !RM) { ctx.fillStyle = "#6F6A62"; ctx.font = "600 " + (W * 0.11) + "px sans-serif"; var z = (this.t * 0.6) % 1; ctx.globalAlpha = 1 - z; ctx.fillText("z", W * 0.7 + z * W * 0.08, W * 0.3 - z * W * 0.15); ctx.globalAlpha = 1; }
  };

  var cfg = Object.assign({ shape: "flower", mat: "fabric", color: "#F28A2E", state: "idle", on: true }, store.get("semi", {}));
  var comp, icon, prev, sayTm;
  function say(txt, ms) {
    if (!cfg.on) return;
    sayEl.innerHTML = "<small>Zyro</small>" + txt;
    sayEl.classList.add("on");
    clearTimeout(sayTm);
    sayTm = setTimeout(function () { sayEl.classList.remove("on"); }, ms || 2800);
  }
  window.SEMI = { say: function (t) { say(t, 3000); } };

  function press(group, targetBtn) {
    group.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b === targetBtn)); });
  }
  function build() {
    comp = new Buddy(canvas, makeSprite(128, cfg.shape, cfg.mat, cfg.color)); comp.state = cfg.state;
    icon = new Buddy(document.getElementById("semiIcon"), makeSprite(56, cfg.shape, cfg.mat === "fabric" ? "plastic" : cfg.mat, cfg.color)); icon.state = cfg.state;
    prev = new Buddy(document.getElementById("semiPreview"), makeSprite(168, cfg.shape, cfg.mat, cfg.color)); prev.state = cfg.state;
    [["#sShape", "shape"], ["#sMat", "mat"], ["#sCol", "color"], ["#sState", "state"]].forEach(function (pair) {
      var g = document.querySelector(pair[0]), b = [].slice.call(g.querySelectorAll("button")).find(function (x) { return x.dataset.v === cfg[pair[1]]; });
      if (b) press(g, b);
    });
    document.getElementById("semiOn").setAttribute("aria-pressed", String(cfg.on));
    canvas.hidden = !cfg.on;
    if (!cfg.on) sayEl.classList.remove("on");
    store.set("semi", cfg);
  }
  build();

  [["#sShape", "shape"], ["#sMat", "mat"], ["#sCol", "color"], ["#sState", "state"]].forEach(function (pair) {
    document.querySelector(pair[0]).addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      cfg[pair[1]] = b.dataset.v; build(); comp.doHop();
    });
  });
  document.getElementById("semiRandom").addEventListener("click", function () {
    cfg.shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    cfg.mat = MATS[Math.floor(Math.random() * MATS.length)];
    cfg.color = COLOURS[Math.floor(Math.random() * COLOURS.length)][1];
    build(); comp.doHop(); say("New look. Same curiosity.");
  });
  document.getElementById("semiOn").addEventListener("click", function () {
    cfg.on = !cfg.on; build(); if (cfg.on) say("I'm back.");
  });

  btn.addEventListener("click", function () {
    var ms = document.getElementById("menuSheet"); if (ms && !ms.hidden) { ms.hidden = true; var mb = document.getElementById("menuBtn"); if (mb) mb.setAttribute("aria-expanded", "false"); }
    var willOpen = pop.hidden; pop.hidden = !willOpen; btn.setAttribute("aria-expanded", String(willOpen));
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest("#semiPop,#semiBtn")) { pop.hidden = true; btn.setAttribute("aria-expanded", "false"); }
  });

  var px = innerWidth - 96, py = innerHeight - 104, last = performance.now();
  if (!COARSE) addEventListener("pointermove", function (e) {
    var r = canvas.getBoundingClientRect();
    comp.lookAt(e.clientX - (r.left + 32), e.clientY - (r.top + 32));
  }, { passive: true });

  function tick(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    var tx = Math.max(16, innerWidth - 88), ty = Math.max(96, innerHeight - 94);
    px += (tx - px) * Math.min(1, dt * 6); py += (ty - py) * Math.min(1, dt * 6);
    if (!canvas.hidden) {
      canvas.style.transform = "translate(" + Math.round(px) + "px," + Math.round(py) + "px)";
      sayEl.style.transform = "translate(" + Math.max(12, Math.round(px - 220)) + "px," + Math.max(80, Math.round(py - 54)) + "px)";
      comp.draw(dt);
    }
    icon.draw(dt);
    if (!pop.hidden) prev.draw(dt);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
