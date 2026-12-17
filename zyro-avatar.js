/* Shared 2.5D Articulated Avatar Engine for Portfolio (Zyro replacement) */
(function () {
  if (window.ZyroAvatar) return;

  var AVATARS = [
    { id: "01", wave: true, le: [117, 123, 82, 149], re: [196, 202, 82, 149], fc: "#995f3c", neckY: 179, shLX: 123, shRX: 196, shY: 195, hipY: 256 },
    { id: "02", le: [115, 120, 92, 154], re: [200, 204, 92, 154], fc: "#f8771f", neckY: 194, shLX: 124, shRX: 196, shY: 210, hipY: 266 },
    { id: "03", le: [119, 125, 91, 154], re: [193, 200, 92, 154], fc: "#29a140", neckY: 191, shLX: 122, shRX: 196, shY: 207, hipY: 256 },
    { id: "04", le: [116, 122, 75, 135], re: [196, 203, 75, 135], fc: "#ed6190", neckY: 166, shLX: 124, shRX: 200, shY: 182, hipY: 263 },
    { id: "05", le: [113, 118, 84, 147], re: [200, 205, 84, 147], fc: "#8a5bd4", neckY: 180, shLX: 120, shRX: 197, shY: 196, hipY: 265 },
    { id: "06", le: [108, 115, 75, 135], re: [203, 211, 75, 135], fc: "#185d66", neckY: 167, shLX: 123, shRX: 196, shY: 183, hipY: 268 },
    { id: "07", le: [115, 119, 81, 137], re: [200, 205, 80, 136], fc: "#e34733", neckY: 174, shLX: 121, shRX: 196, shY: 190, hipY: 260 },
    { id: "08", le: [115, 121, 93, 154], re: [198, 204, 93, 154], fc: "#eedbc6", neckY: 190, shLX: 124, shRX: 196, shY: 206, hipY: 262 },
    { id: "09", le: [119, 124, 85, 150], re: [195, 201, 85, 150], fc: "#f3dd67", neckY: 184, shLX: 121, shRX: 197, shY: 200, hipY: 268 },
    { id: "10", le: [120, 123, 91, 152], re: [196, 199, 91, 152], fc: "#61bdf0", neckY: 178, shLX: 120, shRX: 198, shY: 194, hipY: 261 },
    { id: "11", le: [111, 117, 98, 154], re: [203, 209, 98, 154], fc: "#abd34f", neckY: 193, shLX: 124, shRX: 196, shY: 209, hipY: 266 },
    { id: "12", le: [114, 120, 75, 132], re: [199, 205, 75, 132], fc: "#296cf5", neckY: 182, shLX: 112, shRX: 205, shY: 198, hipY: 256 }
  ];

  var style = document.createElement("style");
  style.textContent =
    "#semiIcon{width:28px!important;height:28px!important;border-radius:50%;object-fit:cover;display:block;flex:none}" +
    "#semiPreview{width:84px!important;height:84px!important;object-fit:contain;flex:none;background:#F3ECDD;border-radius:14px;padding:6px;box-sizing:border-box}" +
    "#semi.zyro-host{width:88px!important;height:98px!important;perspective:750px;pointer-events:none;filter:drop-shadow(0 8px 12px rgba(22,19,15,0.16))}" +
    "@media (max-width:760px),(pointer:coarse){#semi.zyro-host{width:62px!important;height:70px!important;filter:none}}" +
    ".zyro-stage{width:100%;height:calc(100% - 10px);position:relative;transform-style:preserve-3d;transform-origin:50% 92%;will-change:transform}" +
    ".zyro-part{position:absolute;inset:0;width:100%;height:100%;transform-style:preserve-3d;will-change:transform;pointer-events:none}" +
    ".zyro-part img{width:100%;height:100%;display:block;object-fit:contain;pointer-events:none}" +
    ".zyro-shadow{width:54%;height:9px;margin:0 auto;background:radial-gradient(ellipse at center,rgba(22,19,15,0.26) 0%,rgba(22,19,15,0) 72%);border-radius:50%;will-change:transform,opacity}" +
    ".zyro-lid{position:absolute;border-radius:999px;background:var(--face-color,#995f3c);transform-origin:top center;transform:scaleY(0);transition:transform .065s ease-in-out;overflow:hidden;pointer-events:none}" +
    ".zyro-lid::after{content:'';position:absolute;left:12%;right:12%;bottom:20%;height:2px;border-radius:2px;background:rgba(22,19,15,0.85);opacity:0;transition:opacity .04s}" +
    ".zyro-blink .zyro-lid,.zyro-sleep .zyro-lid{transform:scaleY(1)}" +
    ".zyro-blink .zyro-lid::after,.zyro-sleep .zyro-lid::after{opacity:1}" +
    ".zyro-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:6px}" +
    ".zyro-av-btn{border:1.5px solid #E3DACA;background:#FFFDF8;border-radius:12px;padding:5px;cursor:pointer;aspect-ratio:1;display:grid;place-items:center;transition:transform .14s,border-color .14s,box-shadow .14s,background .14s}" +
    ".zyro-av-btn:hover{transform:translateY(-2px);border-color:#16130F}" +
    ".zyro-av-btn[aria-pressed='true']{border:2px solid #16130F;background:#F3ECDD;box-shadow:2.5px 2.5px 0 #16130F}" +
    ".zyro-av-btn img{width:100%;height:100%;object-fit:contain;display:block;filter:drop-shadow(0 3px 4px rgba(22,19,15,0.14))}";
  document.head.appendChild(style);

  function pct(v) { return (v / 320 * 100).toFixed(2) + "%"; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function byId(id) {
    for (var i = 0; i < AVATARS.length; i++) if (AVATARS[i].id === id) return AVATARS[i];
    return AVATARS[0];
  }
  function applyEye(el, box) {
    var padX = 2.5, padY = 2;
    el.style.left = pct(box[0] - padX);
    el.style.width = pct(box[1] - box[0] + padX * 2);
    el.style.top = pct(box[2] - padY);
    el.style.height = pct(box[3] - box[2] + padY * 2);
  }

  function renderGrid(container, selectedId, onSelect) {
    if (!container) return;
    container.className = "zyro-grid";
    container.innerHTML = AVATARS.map(function (av) {
      var pressed = av.id === selectedId ? "true" : "false";
      return '<button type="button" class="zyro-av-btn" data-av="' + av.id + '" aria-pressed="' + pressed + '" aria-label="Avatar ' + av.id + '">' +
        '<img src="assets/avatars/avatar-' + av.id + '.webp" alt="Avatar ' + av.id + '" loading="lazy" decoding="async">' +
        "</button>";
    }).join("");
    container.addEventListener("click", function (e) {
      var b = e.target.closest("[data-av]");
      if (!b) return;
      var id = b.getAttribute("data-av");
      container.querySelectorAll("[data-av]").forEach(function (x) {
        x.setAttribute("aria-pressed", String(x === b));
      });
      if (onSelect) onSelect(id);
    });
  }

  function setActiveGrid(container, id) {
    if (!container) return;
    container.querySelectorAll("[data-av]").forEach(function (x) {
      x.setAttribute("aria-pressed", String(x.getAttribute("data-av") === id));
    });
  }

  function createCompanion(hostEl) {
    hostEl.classList.add("zyro-host");
    hostEl.innerHTML =
      '<div class="zyro-stage">' +
        '<div class="zyro-part zp-leg-l"><img decoding="async"></div>' +
        '<div class="zyro-part zp-leg-r"><img decoding="async"></div>' +
        '<div class="zyro-part zp-torso"><img decoding="async"></div>' +
        '<div class="zyro-part zp-arm-l"><img decoding="async"></div>' +
        '<div class="zyro-part zp-arm-r"><img decoding="async"></div>' +
        '<div class="zyro-part zp-head"><img decoding="async"><div class="zyro-lid zlid-l"></div><div class="zyro-lid zlid-r"></div></div>' +
        '<div class="zyro-part zp-wave" style="display:none"><img decoding="async"><div class="zyro-lid wlid-l"></div><div class="zyro-lid wlid-r"></div></div>' +
      "</div>" +
      '<div class="zyro-shadow"></div>';

    var stage = hostEl.querySelector(".zyro-stage");
    var shadow = hostEl.querySelector(".zyro-shadow");
    var pLegL = hostEl.querySelector(".zp-leg-l");
    var pLegR = hostEl.querySelector(".zp-leg-r");
    var pTorso = hostEl.querySelector(".zp-torso");
    var pArmL = hostEl.querySelector(".zp-arm-l");
    var pArmR = hostEl.querySelector(".zp-arm-r");
    var pHead = hostEl.querySelector(".zp-head");
    var pWave = hostEl.querySelector(".zp-wave");

    var lidL = hostEl.querySelector(".zlid-l");
    var lidR = hostEl.querySelector(".zlid-r");
    var wlidL = hostEl.querySelector(".wlid-l");
    var wlidR = hostEl.querySelector(".wlid-r");

    var RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var av = AVATARS[0];
    var walkPhase = 0, walkBlend = 0, jumpVel = 0, jumpY = 0, squash = 0, waveTimer = 0;
    var facingYaw = 0, headPitch = 0, headYaw = 0, headRoll = 0, lean = 0;
    var lookDx = 0, lookDy = 0, tAcc = 0, nextBlink = 2.2 + Math.random() * 2.5, blinkTm = 0;
    var state = "idle";

    function setAvatar(id) {
      av = byId(id);
      var base = "assets/avatars/rig/" + av.id;
      pHead.querySelector("img").src = base + "/head.webp";
      pTorso.querySelector("img").src = base + "/torso.webp";
      pArmL.querySelector("img").src = base + "/arm_l.webp";
      pArmR.querySelector("img").src = base + "/arm_r.webp";
      pLegL.querySelector("img").src = base + "/leg_l.webp";
      pLegR.querySelector("img").src = base + "/leg_r.webp";
      if (av.wave) pWave.querySelector("img").src = "assets/avatars/avatar-" + av.id + "-wave.webp";

      pHead.style.setProperty("--face-color", av.fc);
      pWave.style.setProperty("--face-color", av.fc);
      applyEye(lidL, av.le); applyEye(lidR, av.re);
      applyEye(wlidL, av.le); applyEye(wlidR, av.re);

      pHead.style.transformOrigin = "50% " + pct(av.neckY);
      pTorso.style.transformOrigin = "50% " + pct(av.hipY);
      pArmL.style.transformOrigin = pct(av.shLX) + " " + pct(av.shY);
      pArmR.style.transformOrigin = pct(av.shRX) + " " + pct(av.shY);
      pLegL.style.transformOrigin = "43% " + pct(av.hipY);
      pLegR.style.transformOrigin = "57% " + pct(av.hipY);
      waveTimer = 0;
    }

    function doHop(withWave) {
      if (RM) return;
      if (jumpY === 0) { jumpVel = -195; squash = -0.07; }
      if (withWave && av.wave) waveTimer = 1.5;
    }

    function lookAt(dx, dy) { lookDx = dx; lookDy = dy; }

    function draw(dt, vx, vy) {
      dt = Math.min(0.04, dt || 0.016);
      tAcc += dt;
      vx = vx || 0; vy = vy || 0;

      // Natural blinking & sleeping
      var sleeping = state === "sleeping";
      pHead.classList.toggle("zyro-sleep", sleeping);
      pWave.classList.toggle("zyro-sleep", sleeping);
      nextBlink -= dt;
      if (nextBlink <= 0 && !sleeping) {
        blinkTm = 0.125;
        nextBlink = Math.random() < 0.25 ? 0.26 : (2.4 + Math.random() * 2.8);
      }
      blinkTm = Math.max(0, blinkTm - dt);
      var isBlink = blinkTm > 0;
      pHead.classList.toggle("zyro-blink", isBlink);
      pWave.classList.toggle("zyro-blink", isBlink);

      if (RM) return;

      var speed = Math.hypot(vx, vy);
      var targetWalk = Math.min(1, speed / 150);
      walkBlend = lerp(walkBlend, targetWalk, 1 - Math.exp(-10 * dt));
      if (walkBlend > 0.02) walkPhase += dt * (6.2 + walkBlend * 5.2);

      if (jumpY < 0 || jumpVel !== 0) {
        jumpVel += 860 * dt;
        jumpY += jumpVel * dt;
        if (jumpY >= 0) { jumpY = 0; jumpVel = 0; squash = 0.08; }
      }
      squash = lerp(squash, 0, 1 - Math.exp(-11 * dt));

      if (waveTimer > 0) waveTimer = Math.max(0, waveTimer - dt);
      var isWaving = !!(av.wave && waveTimer > 0);
      [pLegL, pLegR, pTorso, pArmL, pArmR, pHead].forEach(function (el) { el.style.display = isWaving ? "none" : "block"; });
      pWave.style.display = isWaving ? "block" : "none";

      var rotEase = 1 - Math.exp(-9 * dt);
      facingYaw = lerp(facingYaw, Math.max(-16, Math.min(16, lookDx * 0.06)), rotEase);
      headYaw = lerp(headYaw, Math.max(-12, Math.min(12, lookDx * 0.045)), rotEase);
      headPitch = lerp(headPitch, Math.max(-8, Math.min(8, -lookDy * 0.032)), rotEase);
      headRoll = lerp(headRoll, Math.max(-5, Math.min(5, vx * 0.02)), rotEase);
      lean = lerp(lean, Math.max(-6, Math.min(6, vx * 0.025)) * walkBlend, rotEase);

      var stride = Math.sin(walkPhase) * walkBlend;
      var walkBounce = Math.abs(Math.sin(walkPhase)) * -3.6 * walkBlend;
      var breath = Math.sin(tAcc * 3.0);
      var sx = 1 + squash, sy = 1 - squash * 0.85;

      stage.style.transform =
        "translateY(" + (jumpY + walkBounce).toFixed(1) + "px) " +
        "rotateY(" + facingYaw.toFixed(2) + "deg) " +
        "rotateZ(" + (lean + breath * 0.6 * (1 - walkBlend)).toFixed(2) + "deg) " +
        "scale(" + sx.toFixed(3) + "," + sy.toFixed(3) + ")";

      var hOff = Math.max(0, -(jumpY + walkBounce));
      shadow.style.transform = "scale(" + Math.max(0.6, 1 - hOff * 0.012).toFixed(2) + ")";
      shadow.style.opacity = Math.max(0.32, 0.88 - hOff * 0.014).toFixed(2);

      var legLAng = stride * 12, legRAng = -stride * 12;
      pLegL.style.transform = "translateZ(-2px) translateY(" + (Math.max(0, stride) * -2.8).toFixed(1) + "px) rotate(" + legLAng.toFixed(1) + "deg)";
      pLegR.style.transform = "translateZ(-2px) translateY(" + (Math.max(0, -stride) * -2.8).toFixed(1) + "px) rotate(" + legRAng.toFixed(1) + "deg)";
      pTorso.style.transform = "translateZ(0px) scaleY(" + (1 + breath * 0.016 * (1 - walkBlend * 0.5)).toFixed(4) + ")";
      pArmL.style.transform = "translateZ(3px) rotate(" + (-stride * 10 + breath * 1.8).toFixed(1) + "deg)";
      pArmR.style.transform = "translateZ(3px) rotate(" + (stride * 10 - breath * 1.8).toFixed(1) + "deg)";
      pHead.style.transform = "translateZ(5px) rotateX(" + headPitch.toFixed(1) + "deg) rotateY(" + headYaw.toFixed(1) + "deg) rotateZ(" + (headRoll + breath * 0.8).toFixed(1) + "deg)";

      if (isWaving) {
        pWave.style.transform = "translateZ(4px) rotateX(" + (headPitch * 0.6).toFixed(1) + "deg) rotateY(" + (headYaw * 0.7).toFixed(1) + "deg) rotateZ(" + (Math.sin(tAcc * 14) * 3.8).toFixed(1) + "deg)";
      }
    }

    return {
      setAvatar: setAvatar,
      doHop: doHop,
      lookAt: lookAt,
      draw: draw,
      get state() { return state; },
      set state(v) { state = v; }
    };
  }

  window.ZyroAvatar = {
    AVATARS: AVATARS,
    renderGrid: renderGrid,
    setActiveGrid: setActiveGrid,
    createCompanion: createCompanion
  };
})();
