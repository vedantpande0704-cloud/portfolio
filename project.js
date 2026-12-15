/* ==========================================================================
   EDITORIAL CASE STUDY RENDERER (Harpreet CoWork & SALT layout system)
   ========================================================================== */
(function () {
  var esc = function (str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };

  /* Mobile menu drawer */
  var menuBtn = document.getElementById("menuBtn");
  var menuSheet = document.getElementById("menuSheet");
  if (menuBtn && menuSheet) {
    menuBtn.addEventListener("click", function () {
      var open = !menuSheet.hidden;
      menuSheet.hidden = open;
      menuBtn.setAttribute("aria-expanded", String(!open));
    });
  }

  /* Lightbox */
  var lb = document.getElementById("lightbox");
  var lbClose = document.getElementById("lbClose");
  function closeLb() { if (lb) lb.hidden = true; }
  function openLb(item, proj) {
    if (!lb) return;
    document.getElementById("lbMeta").textContent = proj.title + " · " + (item.badge || "Exhibit");
    document.getElementById("lbTitle").textContent = item.label || "";
    document.getElementById("lbCaption").textContent = item.caption || "";
    document.getElementById("lbMedia").innerHTML =
      '<img src="' + esc(item.image) + '" alt="' + esc(item.label) + '" />';
    lb.hidden = false;
  }
  if (lbClose) lbClose.addEventListener("click", closeLb);
  if (lb) lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLb(); });

  var data = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.projects) || [];
  var root = document.getElementById("projectRoot");
  if (!root || !data.length) return;

  var params = new URLSearchParams(window.location.search);
  var requestedId = params.get("id");
  var idx = data.findIndex(function (p) { return p.id === requestedId; });
  if (idx === -1) idx = 0;

  var proj = data[idx];
  var nextProj = data[(idx + 1) % data.length];

  /* Match exact 4 stamp accent colors from the cardboard box */
  var ACCENTS = {
    sharehat: "#1E8A4C",
    "solar-cleaning-crm": "#29445B",
    "hom-clickerx": "#E5484F",
    kohost: "#2D5BE3"
  };
  var HOST_LABELS = {
    sharehat: "sharehat.in · P2P Desktop & Mobile",
    "solar-cleaning-crm": "solar.e204.store · Internal CRM",
    "hom-clickerx": "HouseOfMesh_Automation_v2.xlsx · 30 SKUs",
    kohost: "kohost.lovable.app · Event Operations"
  };
  var HERO_TITLES = {
    sharehat: "Zero-login file transfer that works on the <em>first</em> tap.",
    "solar-cleaning-crm": "Internal solar CRM built for <em>daily field</em> ops.",
    "hom-clickerx": "One 6-sheet Excel &amp; 36-link PDF that proved <em>51%</em> margin.",
    kohost: "One operations hub built for <em>real-time</em> college fests."
  };
  var SUMMARY_PROBLEM = {
    sharehat: "Moving text & files across shared PCs forced risky logins, while early V1 dropped WebRTC tabs and lost received files on exit.",
    "solar-cleaning-crm": "A two-partner solar wash team tracked 30-day cycles, unpaid bills, and 50/50 loan splits manually with zero budget for paid SaaS.",
    "hom-clickerx": "Chat orders caused wrong-product typos while hidden filament, power & shipping fees hid real 3D-print unit profitability.",
    kohost: "Running 30+ college competitions across disconnected score sheets caused manual tally collisions and sponsor tracking delays."
  };
  var SUMMARY_SHIPPED = {
    sharehat: "V1 → V3 live web app + Chrome Side Panel with QR pairing, 30s connection watchdog, remembered devices & Hindi mode.",
    "solar-cleaning-crm": "Right-sized internal CRM with 30-day cycle alerts, 1-tap WhatsApp deep links, exact-amount UPI QR & 50/50 loan ledgers.",
    "hom-clickerx": "8-page tap-to-order PDF catalog (36 WhatsApp links) paired with a 6-sheet Excel costing, order & payback engine.",
    kohost: "Unified organizer hub with sponsor status tracking, multi-judge concurrency scoring & live public leaderboards."
  };
  var SUMMARY_IMPACT = {
    sharehat: "100+ real users tested · 24+ bugs fixed · reduced pairing from 4 clicks to 1.",
    "solar-cleaning-crm": "100% of setup & equipment costs recovered · 14/18 logged field bugs fixed cleanly.",
    "hom-clickerx": "17 orders audited (19 items) · proved 70% clicker margin vs 24% planters.",
    kohost: "Rooted in 30+ events & BIZNOVA Fest (150+ participants) · zero score overwrites."
  };

  var acc = ACCENTS[proj.id] || "#1E8A4C";
  document.documentElement.style.setProperty("--acc", acc);
  document.title = proj.title + " — Vedant Pande";

  var numStr = "0" + (idx + 1);
  var statusHtml = proj.releaseStatus
    ? '<span class="status-chip"><i></i>' + esc(proj.releaseStatus.state) + " · " + esc(proj.releaseStatus.version) + "</span>"
    : "";

  var ctas = [
    proj.liveUrl ? '<a class="btn pri" href="' + esc(proj.liveUrl) + '" target="_blank" rel="noopener">' + esc(proj.liveLabel || "Open live") + " ↗</a>" : "",
    proj.reportPdf ? '<a class="btn hi" href="' + esc(proj.reportPdf) + '" target="_blank" rel="noopener">' + esc(proj.reportLabel || "Read report (PDF)") + " ↗</a>" : "",
    proj.reportPpt ? '<a class="btn" href="' + esc(proj.reportPpt) + '" download>' + esc(proj.reportPptLabel || "Deck (PPTX)") + " ↓</a>" : ""
  ];
  (proj.extraDocs || []).forEach(function (d) {
    ctas.push('<a class="btn" href="' + esc(d.url) + '"' + (d.download ? " download" : ' target="_blank" rel="noopener"') + ">" + esc(d.label) + "</a>");
  });

  var stageInner = proj.heroVideo
    ? '<video id="caseHeroVideo" src="' + esc(proj.heroVideo) + '" poster="' + esc(proj.previewImage || "") + '" preload="metadata" playsinline controls></video>' +
      '<button type="button" class="stage-play" id="caseVideoPlay" aria-label="Play demo video"><span>▶ Play product demo</span></button>'
    : '<img src="' + esc(proj.previewImage || proj.character) + '" alt="' + esc(proj.title) + '" />';

  var numsHtml = (proj.metrics && proj.metrics.length)
    ? '<div class="w"><div class="nums">' +
      proj.metrics.slice(0, 4).map(function (m) {
        return "<div><b>" + esc(m.value) + "</b><span>" + esc(m.label) + "</span></div>";
      }).join("") + "</div></div>"
    : "";

  var decisionHtml = proj.pmDecision
    ? '<div class="side-note"><b>PM Trade-Off · ' + esc(proj.pmDecision.title) + "</b>" +
      "<p>" + esc(proj.pmDecision.problem) + " → <mark>" + esc(proj.pmDecision.decision) + "</mark></p></div>"
    : "";

  var steps = (proj.howBuiltAndTested && proj.howBuiltAndTested.steps) || [];
  var stepsHtml = steps.length
    ? '<section class="sec" id="sec-build"><div class="w">' +
      '<p class="eb"><b>02</b> · How it was built</p>' +
      '<h2>What changed from first draft to live use.</h2>' +
      '<ol class="steps">' +
      steps.map(function (st, i) {
        return "<li><b>0" + (i + 1) + "</b><strong>" + esc(st.title) + "</strong>" + esc(st.detail) + "</li>";
      }).join("") +
      "</ol></div></section>"
    : "";

  var evoHtml = (proj.evolution && proj.evolution.length)
    ? '<section class="sec"><div class="w">' +
      '<p class="eb">Iterations</p><h2>Three versions, side by side.</h2>' +
      '<div class="clean-table-wrap"><table class="clean-table">' +
      "<thead><tr><th>Area</th><th>V1</th><th>V2</th><th>V3 (Live)</th></tr></thead><tbody>" +
      proj.evolution.map(function (r) {
        return "<tr><td><strong>" + esc(r.aspect) + "</strong></td><td>" + esc(r.v1) + "</td><td>" + esc(r.v2) + '</td><td class="v3">' + esc(r.v3) + "</td></tr>";
      }).join("") +
      "</tbody></table></div></div></section>"
    : "";

  var bugRows = proj.bugLog || [];
  var testCases = (proj.howBuiltAndTested && proj.howBuiltAndTested.testCases) || [];
  var qaItems = bugRows.length
    ? bugRows.map(function (b) {
        return {
          code: b.id, title: b.title,
          status: b.status || b.severity,
          open: !/fix|pass/i.test(b.status || ""),
          line1: "Environment: " + b.env + " · Severity: " + b.severity,
          line2: "Resolution: " + b.fix
        };
      })
    : testCases.map(function (tc) {
        return {
          code: tc.code, title: tc.area,
          status: tc.status || "PASS", open: false,
          line1: "Scenario: " + tc.scenario,
          line2: "Verified: " + tc.expected
        };
      });

  var qaHtml = "";
  if (qaItems.length) {
    var envChips = (proj.testEnvs || []).map(function (e) { return '<span class="uc-chip">' + esc(e) + "</span>"; }).join("");
    var limit = 4;
    qaHtml =
      '<section class="sec" id="sec-qa"><div class="w">' +
      '<p class="eb"><b>03</b> · QA Verification</p>' +
      "<h2>Tested under failure before shipping.</h2>" +
      (envChips ? '<div class="uc-envs">' + envChips + "</div>" : "") +
      '<div class="qa-list" id="qaList">' +
      qaItems.map(function (q, i) {
        return (
          '<div class="qa-row' + (i === 0 ? " open" : "") + '"' + (i >= limit ? " data-extra-qa hidden" : "") + ">" +
          '  <button type="button" class="qa-btn" aria-expanded="' + (i === 0 ? "true" : "false") + '">' +
          '    <span class="qa-left"><span class="qa-code">' + esc(q.code) + '</span><span class="qa-title">' + esc(q.title) + "</span></span>" +
          '    <span class="qa-tag' + (q.open ? " open" : "") + '">' + esc(q.status) + "</span>" +
          "  </button>" +
          '  <div class="qa-body"><span>' + esc(q.line1) + "</span><strong>" + esc(q.line2) + "</strong></div>" +
          "</div>"
        );
      }).join("") +
      "</div>" +
      (qaItems.length > limit ? '<div class="qa-more"><button type="button" class="btn sm" id="qaMoreBtn">Show all ' + qaItems.length + " logged checks ↓</button></div>" : "") +
      "</div></section>";
  }

  var proofItems = ((proj.howBuiltAndTested && proj.howBuiltAndTested.proofItems) || []).slice(0, 6);
  var exhibitsHtml = proofItems.length
    ? '<section class="sec" id="sec-proof"><div class="w">' +
      '<p class="eb"><b>04</b> · Exhibits</p>' +
      "<h2>Screens &amp; real output from the build.</h2>" +
      '<div class="ex-grid">' +
      proofItems.map(function (it, i) {
        return (
          '<button type="button" class="ex-card" data-proof-idx="' + i + '">' +
          '  <div class="ex-shot"><img src="' + esc(it.image) + '" alt="' + esc(it.label) + '" data-proof-img /></div>' +
          "  <strong>" + esc(it.label) + "</strong>" +
          "  <small>" + esc(it.caption) + "</small>" +
          "</button>"
        );
      }).join("") +
      "</div></div></section>"
    : "";

  root.innerHTML =
    '<nav class="casebar" aria-label="Case sections"><div class="casebar-in">' +
    '  <span class="casebar-id"><b>' + numStr + "</b> " + esc(proj.title) + "</span>" +
    '  <a href="#sec-overview">Start</a>' +
    '  <a href="#sec-why">Problem &amp; decision</a>' +
    '  <a href="#sec-build">How built</a>' +
    (qaItems.length ? '<a href="#sec-qa">QA checks</a>' : "") +
    (proofItems.length ? '<a href="#sec-proof">Exhibits</a>' : "") +
    "</div></nav>" +

    '<section class="x-hero" id="sec-overview"><div class="w">' +
    '  <p class="eb"><b>Case study</b> · ' + esc(proj.title) + " · " + esc(proj.timeline) + "</p>" +
    '  <h1 class="x-h1">' + (HERO_TITLES[proj.id] || esc(proj.title)) + "</h1>" +
    '  <p class="x-sub">' + esc(proj.tagline) + "</p>" +
    '  <dl class="x-band">' +
    '    <div><dt>Problem</dt><dd>' + esc(SUMMARY_PROBLEM[proj.id] || proj.whyBuilt) + "</dd></div>" +
    '    <div><dt>Role</dt><dd>' + esc(proj.role) + "</dd></div>" +
    '    <div><dt>Shipped</dt><dd>' + esc(SUMMARY_SHIPPED[proj.id] || proj.whatIsIt) + "</dd></div>" +
    '    <div><dt>Impact</dt><dd><mark>' + esc(SUMMARY_IMPACT[proj.id] || "") + "</mark></dd></div>" +
    "  </dl>" +
    '  <div class="x-cta">' + ctas.filter(Boolean).join("") + statusHtml + "</div>" +
    '</div><div class="w wide">' +
    '  <div class="stage-frame">' +
    '    <div class="stage-chrome"><span class="stage-dots"><i></i><i></i><i></i></span><span class="stage-url">' + esc(HOST_LABELS[proj.id] || proj.title) + "</span></div>" +
    '    <div class="stage-media">' + stageInner + "</div>" +
    "  </div>" +
    '  <p class="stage-cap">Captured from the real product &amp; documentation files.</p>' +
    "</div></section>" +

    numsHtml +

    '<section class="sec" id="sec-why"><div class="w two">' +
    '  <div><p class="eb"><b>01</b> · Context</p><h2>Why build it from scratch?</h2></div>' +
    '  <div><p class="quote">' + esc(proj.whyBuilt) + "</p><p>" + esc(proj.whatIsIt) + "</p>" + decisionHtml + "</div>" +
    "</div></section>" +

    stepsHtml +
    evoHtml +
    qaHtml +
    exhibitsHtml +

    '<div class="w"><nav class="next" aria-label="More case studies">' +
    '  <a href="project.html?id=' + encodeURIComponent(nextProj.id) + '"><span class="k">Next case study</span><span class="t">' + esc(nextProj.title) + " →</span></a>" +
    '  <a href="index.html"><span class="k">All work</span><span class="t">Back to the box</span></a>' +
    "</nav></div>";

  var videoEl = document.getElementById("caseHeroVideo");
  var playBtn = document.getElementById("caseVideoPlay");
  if (videoEl && playBtn) {
    playBtn.addEventListener("click", function () { playBtn.hidden = true; videoEl.play(); });
    videoEl.addEventListener("play", function () { playBtn.hidden = true; });
    videoEl.addEventListener("ended", function () { playBtn.hidden = false; });
  }

  root.querySelectorAll(".qa-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var row = btn.closest(".qa-row");
      if (!row) return;
      var open = row.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  var moreBtn = document.getElementById("qaMoreBtn");
  if (moreBtn) {
    moreBtn.addEventListener("click", function () {
      root.querySelectorAll("[data-extra-qa]").forEach(function (el) { el.hidden = false; });
      moreBtn.parentElement.remove();
    });
  }

  root.querySelectorAll("img[data-proof-img]").forEach(function (img) {
    img.addEventListener("error", function () {
      img.src = proj.character || "assets/characters/char-showing.png";
      img.style.objectFit = "contain";
    });
  });

  root.querySelectorAll(".ex-card").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var i = parseInt(btn.getAttribute("data-proof-idx"), 10);
      if (proofItems[i]) openLb(proofItems[i], proj);
    });
  });
})();
