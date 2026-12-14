/* ==========================================================================
   SHARED PORTFOLIO CORE — FIGMA MULTIPLAYER CURSOR, NAV, THEME, LIGHTBOX
   Used across index.html, experience.html, projects.html, journey.html,
   contact.html, and project.html.
   ========================================================================== */
(function () {
  window.VP_ESC = function (str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };

  /* ====== THEME SWITCHER ====== */
  var themeBtn = document.getElementById("colorFlipperBtn");
  if (themeBtn && window.PORTFOLIO_THEME) {
    themeBtn.addEventListener("click", function () {
      window.PORTFOLIO_THEME.next();
    });
  }

  /* ====== FIGMA MULTIPLAYER + WATERING CAN CURSOR (ALL PAGES) ====== */
  var cursorTagEl = null;
  var cursorOuterEl = null;
  var DEFAULT_CURSOR_TAG = "Vedant · PM/QA";
  var supportsPointer = window.PointerEvent !== undefined;
  var inGarden = false;

  var FIGMA_ARROW_HTML =
    '<svg class="fc-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M4.5 3.5L19.5 10.8L12.6 13.4L9.8 20.2L4.5 3.5Z" fill="#2563eb" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>' +
    "</svg>" +
    '<span class="fc-tag" id="fcTag">' +
    DEFAULT_CURSOR_TAG +
    "</span>";

  var WATER_CAN_HTML =
    '<svg class="wc-svg" width="38" height="38" viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="6" y="4" width="6" height="2" fill="#111827"/>' +
    '<rect x="5" y="6" width="7" height="6" fill="#94a3b8" stroke="#111827" stroke-width="0.6"/>' +
    '<rect x="6" y="7" width="4" height="3" fill="#cbd5e1"/>' +
    '<rect x="12" y="5" width="2" height="5" fill="#475569"/>' +
    '<rect x="2" y="7" width="3" height="2" fill="#64748b"/>' +
    '<rect x="1" y="6" width="2" height="2" fill="#38bdf8"/>' +
    "</svg>" +
    '<span class="fc-tag wc-tag">Water Plants 💧</span>';

  function buildFigmaCursor() {
    var outer = document.getElementById("cursor-outer");
    var dot = document.getElementById("cursor-dot");
    if (!outer) return null;
    if (dot) dot.style.display = "none";

    outer.className = "figma-cursor";
    outer.innerHTML = FIGMA_ARROW_HTML;

    cursorOuterEl = outer;
    cursorTagEl = document.getElementById("fcTag");
    return outer;
  }

  function setWateringCursor(active) {
    if (!cursorOuterEl || inGarden === active) return;
    inGarden = active;
    if (active) {
      cursorOuterEl.classList.add("watering-mode");
      cursorOuterEl.innerHTML = WATER_CAN_HTML;
      cursorTagEl = null;
    } else {
      cursorOuterEl.classList.remove("watering-mode", "pouring");
      cursorOuterEl.innerHTML = FIGMA_ARROW_HTML;
      cursorTagEl = document.getElementById("fcTag");
    }
  }

  function inferCursorLabel(el) {
    if (!el) return DEFAULT_CURSOR_TAG;
    if (el.dataset && el.dataset.cursorLabel) return el.dataset.cursorLabel;
    if (el.classList.contains("proj-card")) return "Inspect Case ↗";
    if (el.classList.contains("video-play-overlay")) return "Play Video ▶";
    if (el.classList.contains("journey-card")) return "Preview Story";
    if (el.classList.contains("proof-card")) return "Zoom Proof";
    if (el.classList.contains("tc-trigger")) return "Toggle QA Case";
    if (el.classList.contains("qa-tab")) return "Switch Domain";
    if (el.classList.contains("filter-btn")) return "Filter View";
    if (el.classList.contains("theme-pill")) return "Flip Theme";
    if (el.classList.contains("resume-btn")) return "Open Docs ↗";
    if (el.classList.contains("send-btn")) return "Submit Form";
    if (el.classList.contains("pillar-card")) return "Explore Area →";
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") return "Type Here";
    if (el.tagName === "A") return "Open Link";
    if (el.tagName === "BUTTON") return "Click";
    return DEFAULT_CURSOR_TAG;
  }

  window.VP_BIND_CURSOR = function (selector) {
    if (!cursorOuterEl) return;
    document.querySelectorAll(selector).forEach(function (el) {
      if (el.dataset.cursorBound) return;
      el.dataset.cursorBound = "1";
      el.addEventListener("mouseenter", function () {
        cursorOuterEl.classList.add("cursor-hover");
        if (cursorTagEl) cursorTagEl.textContent = inferCursorLabel(el);
      });
      el.addEventListener("mouseleave", function () {
        cursorOuterEl.classList.remove("cursor-hover");
        if (cursorTagEl) cursorTagEl.textContent = DEFAULT_CURSOR_TAG;
      });
    });
  };

  var figmaCursor = buildFigmaCursor();
  if (figmaCursor) {
    var ox = window.innerWidth / 2,
      oy = window.innerHeight / 2,
      mx = ox,
      my = oy,
      visible = false;

    function showCursorAt(x, y) {
      mx = x;
      my = y;
      if (!visible) {
        visible = true;
        ox = mx;
        oy = my;
        figmaCursor.style.display = "flex";
        figmaCursor.style.opacity = "1";
        document.documentElement.classList.add("has-figma-cursor");
      }
    }

    function hideCursor() {
      visible = false;
      figmaCursor.style.opacity = "0";
      document.documentElement.classList.remove("has-figma-cursor");
    }

    if (supportsPointer) {
      document.addEventListener("pointermove", function (e) {
        if (e.pointerType === "touch") {
          hideCursor();
          return;
        }
        showCursorAt(e.clientX, e.clientY);
      });
      document.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "touch") {
          hideCursor();
          return;
        }
        figmaCursor.classList.add("cursor-down");
      });
      document.addEventListener("pointerup", function () {
        figmaCursor.classList.remove("cursor-down");
      });
    } else {
      document.addEventListener("mousemove", function (e) {
        showCursorAt(e.clientX, e.clientY);
      });
      document.addEventListener("mousedown", function () {
        figmaCursor.classList.add("cursor-down");
      });
      document.addEventListener("mouseup", function () {
        figmaCursor.classList.remove("cursor-down");
      });
    }

    document.addEventListener("mouseleave", hideCursor);
    window.addEventListener("blur", hideCursor);

    (function loop() {
      ox += (mx - ox) * 0.38;
      oy += (my - oy) * 0.38;
      figmaCursor.style.transform = "translate3d(" + ox + "px," + oy + "px,0)";
      requestAnimationFrame(loop);
    })();

    window.VP_BIND_CURSOR(
      "a,button,label,.ach-note,.exp-entry,.course-pill,.sticker,.pillar-card,.proj-card,.journey-card,.proof-card,.pager-card,.qa-tab,.tc-trigger,input,textarea"
    );
  }

  /* ====== INTERACTIVE PIXEL GARDEN IN FOOTER (WATERING CAN DELIGHT) ====== */
  var footerEl = document.querySelector("footer");
  if (footerEl) {
    var FLOWER_COLORS = [
      "#fde047",
      "#60a5fa",
      "#a78bfa",
      "#fb923c",
      "#f472b6",
      "#4ade80",
      "#2dd4bf",
      "#f87171",
      "#fde047",
      "#c084fc",
      "#38bdf8",
      "#fb7185"
    ];
    var PLANT_LABELS = [
      "Curiosity",
      "ShareHat",
      "QA Rigor",
      "Empathy",
      "Product",
      "Growth",
      "Testing",
      "Research",
      "Design",
      "Focus",
      "Ship It",
      "Craft"
    ];

    var gardenWrap = document.createElement("div");
    gardenWrap.className = "pixel-garden";
    gardenWrap.id = "pixelGarden";
    gardenWrap.innerHTML =
      '<div class="garden-hud">' +
      '  <span class="garden-hint">🪴 Move or tap over the sprouts to water them</span>' +
      '  <span class="garden-score" id="gardenScore">0 / 12 bloomed</span>' +
      "</div>" +
      '<div class="garden-bed" id="gardenBed"></div>' +
      '<div class="garden-soil" aria-hidden="true"></div>';

    footerEl.appendChild(gardenWrap);

    var bed = document.getElementById("gardenBed");
    var scoreEl = document.getElementById("gardenScore");
    var bloomCount = 0;

    function spawnDrops(plantEl) {
      if (cursorOuterEl && inGarden) {
        cursorOuterEl.classList.add("pouring");
        clearTimeout(cursorOuterEl._pourTimer);
        cursorOuterEl._pourTimer = setTimeout(function () {
          if (cursorOuterEl) cursorOuterEl.classList.remove("pouring");
        }, 260);
      }
      for (var d = 0; d < 4; d++) {
        var drop = document.createElement("span");
        drop.className = "water-drop";
        drop.style.left = 30 + Math.random() * 40 + "%";
        drop.style.animationDelay = d * 60 + "ms";
        plantEl.appendChild(drop);
        setTimeout(
          (function (node) {
            return function () {
              node.remove();
            };
          })(drop),
          650
        );
      }
    }

    FLOWER_COLORS.forEach(function (color, i) {
      var p = document.createElement("button");
      p.type = "button";
      p.className = "px-plant stage-0";
      p.setAttribute("aria-label", "Water " + PLANT_LABELS[i] + " plant");
      p.dataset.stage = "0";
      var h = 34 + (i % 3) * 10;
      p.innerHTML =
        '<span class="px-tooltip">' +
        PLANT_LABELS[i] +
        "</span>" +
        '<span class="px-flower" style="--fl:' +
        color +
        '">' +
        '  <i class="pf-top"></i><i class="pf-mid"></i><i class="pf-bot"></i>' +
        "</span>" +
        '<span class="px-stem" style="height:' +
        h +
        'px"><i class="px-leaf-l"></i><i class="px-leaf-r"></i></span>';

      function waterPlant() {
        spawnDrops(p);
        var st = parseInt(p.dataset.stage || "0", 10);
        if (st < 2) {
          st += 1;
          p.dataset.stage = String(st);
          p.className = "px-plant stage-" + st;
          if (st === 2) {
            bloomCount += 1;
            if (scoreEl) {
              scoreEl.textContent =
                bloomCount === FLOWER_COLORS.length
                  ? "🌸 12 / 12 Full Garden!"
                  : bloomCount + " / " + FLOWER_COLORS.length + " bloomed";
            }
            var sp = document.createElement("span");
            sp.className = "px-sparkle";
            sp.textContent = "✦";
            p.appendChild(sp);
            setTimeout(
              (function (node) {
                return function () {
                  node.remove();
                };
              })(sp),
              800
            );
          }
        }
      }

      var lastWater = 0;
      p.addEventListener("mouseenter", function () {
        var now = Date.now();
        if (now - lastWater > 260) {
          lastWater = now;
          waterPlant();
        }
      });
      p.addEventListener("click", function () {
        waterPlant();
      });

      bed.appendChild(p);
    });

    gardenWrap.addEventListener("pointerenter", function (e) {
      if (e.pointerType !== "touch") setWateringCursor(true);
    });
    gardenWrap.addEventListener("pointerleave", function () {
      setWateringCursor(false);
    });
  }

  /* ====== SCROLL PROGRESS & COMPACT NAV ====== */
  var prog = document.getElementById("progress");
  var nav = document.getElementById("nav");
  var scrollTick = false;

  function onScroll() {
    var s = window.scrollY;
    var m = document.documentElement.scrollHeight - window.innerHeight;
    if (prog) prog.style.width = (m > 0 ? (s / m) * 100 : 0) + "%";
    if (nav) nav.classList.toggle("scrolled", s > 40);
    scrollTick = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (scrollTick) return;
      scrollTick = true;
      requestAnimationFrame(onScroll);
    },
    { passive: true }
  );
  onScroll();

  /* ====== MOBILE DRAWER ====== */
  var navList = document.getElementById("navList");
  var hb = document.getElementById("hbBtn");
  var backdrop = document.getElementById("navBackdrop");

  function setMenu(open) {
    if (!navList || !hb) return;
    navList.classList.toggle("open", open);
    if (backdrop) backdrop.classList.toggle("open", open);
    hb.setAttribute("aria-expanded", open ? "true" : "false");
    hb.textContent = open ? "✕" : "☰";
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (hb) {
    hb.addEventListener("click", function () {
      setMenu(!navList.classList.contains("open"));
    });
  }
  if (backdrop) {
    backdrop.addEventListener("click", function () {
      setMenu(false);
    });
  }
  if (navList) {
    navList.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        setMenu(false);
      });
    });
  }

  /* ====== STICKERS & MARQUEE ====== */
  document.querySelectorAll(".sticker").forEach(function (el, i) {
    var angles = [-2.2, 1.8, -1.5, 2.2, -1.8, 1.4];
    el.style.transform = "rotate(" + angles[i % angles.length] + "deg)";
  });

  var mqTrack = document.getElementById("mqTrack");
  if (mqTrack) {
    var items = [
      "Product Strategy",
      "QA Test Suites",
      "Bug Triage",
      "sharehat.in (100+ Users)",
      "24+ Bugs Fixed",
      "4→1 Clicks UX",
      "Brevo Automation",
      "B2B Lead Gen",
      "SEO Content",
      "AR in Retail",
      "IIT Bombay",
      "Top 20 NEC"
    ];
    var txt = items
      .map(function (item) {
        return "<span>" + window.VP_ESC(item) + " ★</span>";
      })
      .join("");
    mqTrack.innerHTML = txt + txt;
  }

  /* ====== REVEALS & STAT COUNTERS ====== */
  var revealEls = document.querySelectorAll(".reveal,.reveal-l,.reveal-r,.reveal-scale");
  if (revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  }

  var statEls = document.querySelectorAll(".stat-num");
  if (statEls.length) {
    var counterIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          var el = e.target;
          var tgt = parseInt(el.dataset.target || "0", 10);
          var suf = el.dataset.suffix || "";
          var pre = el.dataset.prefix || "";
          var v = 0;
          var step = Math.max(1, Math.ceil(tgt / 34));
          var timer = setInterval(function () {
            v += step;
            if (v >= tgt) {
              v = tgt;
              clearInterval(timer);
            }
            el.textContent = pre + v + suf;
          }, 26);
          counterIO.unobserve(el);
        });
      },
      { threshold: 0.3 }
    );
    statEls.forEach(function (el) {
      counterIO.observe(el);
    });
  }

  /* ====== ACHIEVEMENT CONFETTI ====== */
  var confettiColors = ["#60a5fa", "#fde047", "#4ade80", "#fb923c", "#f87171", "#a78bfa", "#2dd4bf", "#f9a8d4"];
  document.querySelectorAll(".ach-note").forEach(function (card) {
    card.addEventListener("mouseenter", function () {
      for (var i = 0; i < 6; i++) {
        var c = document.createElement("span");
        c.className = "confetti";
        c.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        c.style.left = 20 + Math.random() * 60 + "%";
        c.style.top = "12%";
        c.style.transform = "rotate(" + Math.random() * 360 + "deg)";
        c.style.setProperty("--dx", Math.random() * 130 - 65 + "px");
        c.style.setProperty("--dy", -50 - Math.random() * 80 + "px");
        card.appendChild(c);
        setTimeout(
          (function (node) {
            return function () {
              node.remove();
            };
          })(c),
          950
        );
      }
    });
  });

  /* ====== SHARED LIGHTBOX MODAL ====== */
  var lb = document.getElementById("lightbox");
  var lbClose = document.getElementById("lbClose");
  var lbMedia = document.getElementById("lbMedia");
  var lbMeta = document.getElementById("lbMeta");
  var lbTitle = document.getElementById("lbTitle");
  var lbCaption = document.getElementById("lbCaption");

  window.VP_OPEN_LIGHTBOX = function (opts) {
    if (!lb) return;
    lbMeta.textContent = opts.meta || "";
    lbTitle.textContent = opts.title || "";
    lbCaption.textContent = opts.caption || "";
    lbMedia.innerHTML = "";
    var img = document.createElement("img");
    img.src = opts.image;
    img.alt = opts.title || "Preview";
    img.onerror = function () {
      lbMedia.innerHTML =
        '<div class="lb-illustrated">' +
        (opts.fallbackCharacter
          ? '<img src="' + window.VP_ESC(opts.fallbackCharacter) + '" alt="" class="lb-fallback-char" />'
          : '<span class="ph-icon">' + window.VP_ESC(opts.emoji || "✨") + "</span>") +
        '<p class="lb-fallback-note">' +
        window.VP_ESC(opts.badge || opts.meta || "Verified Milestone") +
        "</p></div>";
    };
    lbMedia.appendChild(img);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  };

  function closeLightbox() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    document.body.style.overflow = "";
  }

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lb) {
    lb.addEventListener("click", function (e) {
      if (e.target === lb) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeLightbox();
      setMenu(false);
    }
  });

  /* ====== CONTACT FORM (FormSubmit AJAX + smart fallback) ====== */
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      var btn = document.getElementById("sendBtn");
      var old = btn.textContent;
      var fd = new FormData(form);
      if (fd.get("_honey")) return;

      btn.disabled = true;
      btn.textContent = "Sending... ⏳";

      var ajaxUrl = form.action.indexOf("/ajax/") !== -1
        ? form.action
        : form.action.replace("formsubmit.co/", "formsubmit.co/ajax/");

      var payload = {
        name: String(fd.get("name") || "").trim(),
        email: String(fd.get("email") || "").trim(),
        message: String(fd.get("message") || "").trim(),
        _subject: String(fd.get("_subject") || "New Portfolio Message"),
        _captcha: String(fd.get("_captcha") || "false"),
        _template: String(fd.get("_template") || "table")
      };

      try {
        var res = await fetch(ajaxUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        });
        var data = {};
        try {
          data = await res.json();
        } catch (parseErr) {}

        if (res.ok && (data.success === true || data.success === "true")) {
          form.style.display = "none";
          document.getElementById("successCard").style.display = "block";
        } else if (data && data.message && /activat|confirm/i.test(data.message)) {
          alert(
            "One-time setup needed: FormSubmit sent an 'Activate Form' email to vedantpande0704@gmail.com. Open that email, click Activate Form once, then submit again!"
          );
          btn.disabled = false;
          btn.textContent = old;
        } else {
          throw new Error((data && data.message) || "Form submit failed");
        }
      } catch (err) {
        var subject = encodeURIComponent("Portfolio Inquiry from " + payload.name);
        var body = encodeURIComponent(
          "Name: " + payload.name + "\nEmail: " + payload.email + "\n\n" + payload.message
        );
        if (
          confirm(
            "Could not reach the form service right now. Open your email app to send directly to vedantpande0704@gmail.com?"
          )
        ) {
          window.location.href = "mailto:vedantpande0704@gmail.com?subject=" + subject + "&body=" + body;
        }
        btn.disabled = false;
        btn.textContent = old;
      }
    });
  }
})();
