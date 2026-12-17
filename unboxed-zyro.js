/* Shared 2.5D Avatar Navbar Picker + Floating Companion for Unboxed subpages */
(function () {
  var hdr = document.querySelector(".hn");
  var navIn = document.querySelector(".hn-in");
  if (!hdr || !navIn || document.getElementById("semiBtn") || !window.ZyroAvatar) return;

  var COARSE = matchMedia("(pointer: coarse)").matches;

  var st = document.createElement("style");
  st.textContent =
    "#semiBtn{display:inline-flex;align-items:center;gap:7px;border:1.5px solid #16130F;background:#FFFFFF;color:#16130F;border-radius:999px;height:38px;padding:0 13px 0 6px;cursor:pointer;font:700 13.5px var(--display);white-space:nowrap;flex:none}" +
    ".hn-pop{position:absolute;top:62px;right:clamp(16px,3vw,32px);width:min(390px,calc(100vw - 32px));background:#FFFFFF;border:1.5px solid #16130F;border-radius:14px;box-shadow:4px 4px 0 #16130F;padding:16px;z-index:95;display:grid;gap:14px;max-height:calc(100vh - 84px);overflow:auto;color:#16130F;font-family:var(--display)}" +
    ".hn-pop[hidden]{display:none!important}" +
    ".hn-pop-head{display:flex;gap:14px;align-items:center}" +
    ".hn-pop-head b{display:block;font:800 18px var(--display)}" +
    ".hn-pop-head p{margin:2px 0 0;font:400 13.5px/1.4 var(--display);color:#4A4843}" +
    ".hn-lbl{font:500 11px/1.3 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:#6F6B64}" +
    ".hn-switch{display:flex;justify-content:space-between;align-items:center;gap:10px;font:700 14px var(--display)}" +
    ".hn-switch button{width:46px;height:26px;border-radius:13px;border:0;background:#D8D0C1;position:relative;cursor:pointer;flex:none}" +
    ".hn-switch button::after{content:'';position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .2s}" +
    ".hn-switch button[aria-pressed='true']{background:#2FA866}" +
    ".hn-switch button[aria-pressed='true']::after{transform:translateX(20px)}" +
    "#semi{position:fixed;left:0;top:0;z-index:86;pointer-events:none;will-change:transform}" +
    "#semi-say{position:fixed;left:0;top:0;z-index:87;pointer-events:none;background:#16130F;color:#FBF7EE;border-radius:14px 14px 14px 4px;padding:9px 12px;font:500 14px/1.35 var(--display);max-width:250px;opacity:0;transform:translateY(4px);transition:opacity .2s,transform .2s}" +
    "#semi-say.on{opacity:1;transform:none}" +
    "#semi-say small{display:block;font:500 9.5px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:#FFD23F;margin-bottom:5px}";
  document.head.appendChild(st);

  var hiBtn = navIn.querySelector(".hn-hi") || navIn.querySelector(".hn-menu");
  var btn = document.createElement("button");
  btn.className = "hn-btn";
  btn.type = "button";
  btn.id = "semiBtn";
  btn.setAttribute("aria-label", "Choose your avatar");
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "semiPop");
  btn.innerHTML = '<img id="semiIcon" alt="" aria-hidden="true"><span class="t">Zyro</span> &#9662;';
  if (hiBtn) navIn.insertBefore(btn, hiBtn);
  else navIn.appendChild(btn);

  var pop = document.createElement("div");
  pop.className = "hn-pop";
  pop.id = "semiPop";
  pop.hidden = true;
  pop.setAttribute("role", "dialog");
  pop.setAttribute("aria-label", "Choose your avatar");
  pop.innerHTML =
    '<div class="hn-pop-head"><img id="semiPreview" alt="" aria-hidden="true"><div><b>Choose your avatar</b><p>Pick your character. It walks with you across every page.</p></div></div>' +
    '<div class="hn-switch">Zyro follows me <button type="button" id="semiOn" aria-pressed="true" aria-label="Zyro on"></button></div>' +
    '<div><span class="hn-lbl">Avatars</span><div id="sAvatar"></div></div>';
  hdr.appendChild(pop);

  var host = document.createElement("div");
  host.id = "semi";
  host.setAttribute("aria-hidden", "true");
  document.body.appendChild(host);

  var sayEl = document.createElement("div");
  sayEl.id = "semi-say";
  sayEl.setAttribute("role", "status");
  sayEl.setAttribute("aria-live", "polite");
  document.body.appendChild(sayEl);

  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("wb4:" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("wb4:" + k, JSON.stringify(v)); } catch (e) {} }
  };

  var cfg = Object.assign({ avatar: "01", on: true }, store.get("semi", {}));
  if (!/^(0[1-9]|1[0-2])$/.test(cfg.avatar || "")) cfg.avatar = "01";

  var comp = ZyroAvatar.createCompanion(host);
  var sayTm;
  function say(txt, ms) {
    if (!cfg.on) return;
    sayEl.innerHTML = "<small>Zyro</small>" + txt;
    sayEl.classList.add("on");
    clearTimeout(sayTm);
    sayTm = setTimeout(function () { sayEl.classList.remove("on"); }, ms || 2800);
  }
  window.SEMI = { say: function (t) { say(t, 3000); } };

  function syncUI() {
    var src = "assets/avatars/avatar-" + cfg.avatar + ".webp";
    document.getElementById("semiIcon").src = "assets/avatars/pfp/" + cfg.avatar + ".webp";
    document.getElementById("semiPreview").src = src;
    comp.setAvatar(cfg.avatar);
    ZyroAvatar.setActiveGrid(document.getElementById("sAvatar"), cfg.avatar);
    document.getElementById("semiOn").setAttribute("aria-pressed", String(cfg.on));
    host.hidden = false;
    if (!cfg.on) sayEl.classList.remove("on");
    store.set("semi", cfg);
  }

  ZyroAvatar.renderGrid(document.getElementById("sAvatar"), cfg.avatar, function (id) {
    cfg.avatar = id;
    syncUI();
    comp.doHop(true);
  });
  syncUI();

  document.getElementById("semiOn").addEventListener("click", function () {
    cfg.on = !cfg.on;
    syncUI();
    if (cfg.on) { comp.doHop(true); say("I'm back."); }
  });

  btn.addEventListener("click", function () {
    var ms = document.getElementById("menuSheet");
    if (ms && !ms.hidden) {
      ms.hidden = true;
      var mb = document.getElementById("menuBtn");
      if (mb) mb.setAttribute("aria-expanded", "false");
    }
    var willOpen = pop.hidden;
    pop.hidden = !willOpen;
    btn.setAttribute("aria-expanded", String(willOpen));
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest("#semiPop,#semiBtn")) {
      pop.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    }
  });

  var mx = innerWidth - 110, my = innerHeight - 120, moved = false;
  var px = mx, py = my, vx = 0, vy = 0, last = performance.now();
  if (!COARSE) addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch") return;
    mx = e.clientX; my = e.clientY; moved = true;
  }, { passive: true });

  function tick(now) {
    if (document.hidden) { last = now; requestAnimationFrame(tick); return; }
    var dt = Math.min(0.04, (now - last) / 1000); last = now;
    var docked = !cfg.on || COARSE || !moved;
    var tx = docked ? Math.max(16, innerWidth - 104) : Math.max(12, Math.min(innerWidth - 104, mx + 26));
    var ty = docked ? Math.max(96, innerHeight - 116) : Math.max(72, Math.min(innerHeight - 116, my - 36));
    var dx = tx - px, dy = ty - py, dist = Math.hypot(dx, dy);
    var activeDist = Math.max(0, dist - 10);
    var tvx = dist > 1 ? (dx / dist) * Math.min(260, activeDist * 3.2) : 0;
    var tvy = dist > 1 ? (dy / dist) * Math.min(260, activeDist * 3.2) : 0;
    var ease = 1 - Math.exp(-8 * dt);
    vx += (tvx - vx) * ease; vy += (tvy - vy) * ease;
    px += vx * dt; py += vy * dt;
    host.style.transform = "translate3d(" + px.toFixed(1) + "px," + py.toFixed(1) + "px,0)";
    sayEl.style.transform = "translate(" + Math.max(12, Math.round(px - 220)) + "px," + Math.max(80, Math.round(py - 54)) + "px)";
    comp.lookAt(mx - (px + 44), my - (py + 44));
    comp.draw(dt, vx, vy);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
