/* ==========================================================================
   UNBOXED CASE FILE RENDERER (project.html?id=<slug>)
   Clean, concise, scannable layout matching the Home page design system.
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

  /* Lightbox modal */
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
  var currentIndex = data.findIndex(function (p) { return p.id === requestedId; });
  if (currentIndex === -1) currentIndex = 0;

  var proj = data[currentIndex];
  var prevProj = data[(currentIndex - 1 + data.length) % data.length];
  var nextProj = data[(currentIndex + 1) % data.length];

  document.title = proj.title + " — Case File · Vedant Pande";

  var liveBadge = proj.releaseStatus
    ? '<span class="uc-badge"><span class="uc-live-dot"></span>' +
      esc(proj.releaseStatus.state) + " · " + esc(proj.releaseStatus.version) + "</span>"
    : "";

  var actionBtns = [
    proj.liveUrl
      ? '<a class="btn pri" href="' + esc(proj.liveUrl) + '" target="_blank" rel="noopener">' + esc(proj.liveLabel || "Open Live") + " ↗</a>"
      : "",
    proj.reportPdf
      ? '<a class="btn ' + (proj.liveUrl ? "" : "pri") + '" href="' + esc(proj.reportPdf) + '" target="_blank" rel="noopener">' + esc(proj.reportLabel || "Read Report (PDF)") + " ↗</a>"
      : "",
    proj.reportPpt
      ? '<a class="btn sm" href="' + esc(proj.reportPpt) + '" download>' + esc(proj.reportPptLabel || "Slides (PPTX)") + " ↓</a>"
      : ""
  ];
  (proj.extraDocs || []).forEach(function (doc) {
    actionBtns.push(
      '<a class="btn sm" href="' + esc(doc.url) + '"' +
      (doc.download ? " download" : ' target="_blank" rel="noopener"') + ">" +
      esc(doc.label) + "</a>"
    );
  });

  var metricsHtml = "";
  if (proj.metrics && proj.metrics.length) {
    metricsHtml =
      '<div class="uc-metrics">' +
      proj.metrics.slice(0, 4).map(function (m) {
        return '<div class="uc-metric"><b>' + esc(m.value) + '</b><small>' + esc(m.label) + "</small></div>";
      }).join("") +
      "</div>";
  }

  var heroMediaHtml = "";
  if (proj.heroVideo) {
    heroMediaHtml =
      '<div class="uc-media">' +
      '  <video id="caseHeroVideo" src="' + esc(proj.heroVideo) + '" poster="' + esc(proj.previewImage || "") + '" preload="metadata" playsinline controls></video>' +
      '  <button type="button" class="uc-video-play" id="caseVideoPlay" aria-label="Play demo video"><span>▶ Play Demo</span></button>' +
      "</div>";
  } else if (proj.previewImage) {
    heroMediaHtml =
      '<div class="uc-media"><img src="' + esc(proj.previewImage) + '" alt="' + esc(proj.title) + ' preview" /></div>';
  }

  var pmHtml = proj.pmDecision
    ? '<div class="uc-note">' +
      '  <div class="uc-k">PM Decision · Trade-off</div>' +
      '  <strong style="font-size:17px">' + esc(proj.pmDecision.title) + "</strong>" +
      '  <div class="uc-note-grid">' +
      '    <div class="uc-note-cell"><b>Idea</b><p>' + esc(proj.pmDecision.idea) + "</p></div>" +
      '    <div class="uc-note-cell"><b>Friction</b><p>' + esc(proj.pmDecision.problem) + "</p></div>" +
      '    <div class="uc-note-cell"><b>Call Made</b><p>' + esc(proj.pmDecision.decision) + "</p></div>" +
      "  </div>" +
      "</div>"
    : "";

  var steps = (proj.howBuiltAndTested && proj.howBuiltAndTested.steps) || [];
  var stepsHtml = steps.length
    ? '<section class="uc-section"><div class="uc-slip">' +
      '  <div class="uc-slip-head"><h2>How it was built &amp; tested</h2><span class="uc-badge">ORDER #' + esc(proj.ticketId || "CASE") + "</span></div>" +
      steps.map(function (st, idx) {
        return '<div class="uc-step-row"><span class="uc-num">0' + (idx + 1) + '</span><div><strong>' + esc(st.title) + '</strong><p>' + esc(st.detail) + "</p></div></div>";
      }).join("") +
      "</div></section>"
    : "";

  var evoHtml = "";
  if (proj.evolution && proj.evolution.length) {
    evoHtml =
      '<section class="uc-section"><div class="uc-slip">' +
      '  <div class="uc-slip-head"><h2>V1 → V3 Evolution</h2><span class="uc-badge">3 ITERATIONS</span></div>' +
      '  <div class="uc-table-wrap"><table class="uc-table">' +
      "    <thead><tr><th>Area</th><th>V1</th><th>V2</th><th>V3 (Live)</th></tr></thead><tbody>" +
      proj.evolution.map(function (r) {
        return "<tr><td><strong>" + esc(r.aspect) + "</strong></td><td>" + esc(r.v1) + "</td><td>" + esc(r.v2) + '</td><td class="v3">' + esc(r.v3) + "</td></tr>";
      }).join("") +
      "    </tbody></table></div></div></section>";
  }

  /* Combine Test Cases & Bugs cleanly — show top 4 by default with "Show more" toggle */
  var testCases = (proj.howBuiltAndTested && proj.howBuiltAndTested.testCases) || [];
  var bugRows = proj.bugLog || [];
  var qaHtml = "";
  if (testCases.length || bugRows.length) {
    var envChips = (proj.testEnvs || []).slice(0, 4).map(function (e) {
      return '<span class="uc-chip">' + esc(e) + "</span>";
    }).join("");

    var allQaItems = bugRows.length
      ? bugRows.map(function (b) {
          var isFixed = /fix|pass/i.test(b.status || "");
          return {
            code: b.id,
            title: b.title,
            badge: b.status || b.severity,
            openClass: isFixed ? "" : " open",
            a: "Environment: " + b.env + " (" + b.severity + ")",
            b: "Fix / Status: " + b.fix
          };
        })
      : testCases.map(function (tc) {
          return {
            code: tc.code,
            title: tc.area,
            badge: tc.status || "PASS",
            openClass: "",
            a: "Tested: " + tc.scenario,
            b: "Result: " + tc.expected
          };
        });

    var previewLimit = 4;
    var hasExtra = allQaItems.length > previewLimit;
    var rowsMarkup = allQaItems.map(function (item, idx) {
      var hiddenAttr = idx >= previewLimit ? ' data-extra-qa hidden' : "";
      var openCls = idx === 0 ? " open" : "";
      return (
        '<div class="uc-tc-item' + openCls + '"' + hiddenAttr + ">" +
        '  <button type="button" class="uc-tc-btn" aria-expanded="' + (idx === 0 ? "true" : "false") + '">' +
        '    <span class="uc-tc-left"><span class="uc-code">' + esc(item.code) + '</span><span class="uc-area">' + esc(item.title) + "</span></span>" +
        '    <span class="uc-pass' + item.openClass + '">' + esc(item.badge) + "</span>" +
        "  </button>" +
        '  <div class="uc-tc-body"><div>' + esc(item.a) + '</div><div><strong>' + esc(item.b) + "</strong></div></div>" +
        "</div>"
      );
    }).join("");

    qaHtml =
      '<section class="uc-section"><div class="uc-slip">' +
      '  <div class="uc-qa-head"><strong>QA Verification &amp; Bugs (' + allQaItems.length + ')</strong>' +
      (envChips ? '<div class="uc-envs">' + envChips + "</div>" : "") + "</div>" +
      '  <div id="qaList">' + rowsMarkup + "</div>" +
      (hasExtra ? '<div class="uc-more-wrap"><button type="button" class="btn sm" id="qaMoreBtn">Show all ' + allQaItems.length + " checks ↓</button></div>" : "") +
      "</div></section>";
  }

  /* Visual Proof Exhibits (max 6 crisp cards, lightbox zoom) */
  var proofItems = ((proj.howBuiltAndTested && proj.howBuiltAndTested.proofItems) || []).slice(0, 6);
  var proofsHtml = "";
  if (proofItems.length) {
    proofsHtml =
      '<section class="uc-section">' +
      '  <div class="uc-k" style="margin-bottom:10px">Exhibits &amp; Screenshots (Click to zoom)</div>' +
      '  <div class="uc-proofs">' +
      proofItems.map(function (it, idx) {
        return (
          '<button type="button" class="uc-proof" data-proof-idx="' + idx + '">' +
          '  <div class="uc-proof-img"><img src="' + esc(it.image) + '" alt="' + esc(it.label) + '" data-proof-img /></div>' +
          "  <strong>" + esc(it.label) + "</strong>" +
          "  <small>" + esc(it.caption) + "</small>" +
          "</button>"
        );
      }).join("") +
      "  </div></section>";
  }

  var helpsHtml = (proj.howItHelps || []).length
    ? '<section class="uc-section"><div class="uc-card"><div class="uc-k">Impact</div><ul class="uc-list">' +
      proj.howItHelps.slice(0, 3).map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") +
      "</ul></div></section>"
    : "";

  root.innerHTML =
    '<div class="uc-crumb"><a href="index.html">The Box</a><span>/</span><a href="projects.html">Case Files</a><span>/</span><span>' + esc(proj.title) + "</span></div>" +
    '<section class="uc-header">' +
    '  <div class="uc-bar" style="background:' + esc(proj.barColor || "var(--yellow)") + '"></div>' +
    '  <div class="uc-header-in">' +
    '    <div class="uc-top-row"><span class="uc-cat">' + esc(proj.category) + '</span><div style="display:flex;gap:8px;align-items:center">' + liveBadge + '<span class="uc-stamp">SOLVED · ' + esc(proj.ticketId || "FILE") + "</span></div></div>" +
    '    <h1 class="uc-title">' + esc(proj.title) + "</h1>" +
    '    <p class="uc-tagline">' + esc(proj.tagline) + "</p>" +
    '    <div class="uc-meta"><span>Role: ' + esc(proj.role) + "</span><span>Timeline: " + esc(proj.timeline) + "</span></div>" +
    '    <div class="uc-actions">' + actionBtns.filter(Boolean).join("") + '<a class="btn sm" href="projects.html">All Case Files</a></div>' +
    "  </div>" +
    "</section>" +
    metricsHtml +
    heroMediaHtml +
    '<div class="uc-duo">' +
    '  <div class="uc-card"><div class="uc-k">01 · Why Built</div><h2>The Problem</h2><p>' + esc(proj.whyBuilt) + "</p></div>" +
    '  <div class="uc-card"><div class="uc-k">02 · What It Is</div><h2>The Solution</h2><p>' + esc(proj.whatIsIt) + "</p></div>" +
    "</div>" +
    pmHtml +
    stepsHtml +
    evoHtml +
    qaHtml +
    proofsHtml +
    helpsHtml +
    '<nav class="uc-pager" aria-label="Case file navigation">' +
    '  <a class="uc-page-link" href="project.html?id=' + encodeURIComponent(prevProj.id) + '"><small>← Previous Case</small><strong>' + esc(prevProj.title) + "</strong></a>" +
    '  <a class="uc-page-link next" href="project.html?id=' + encodeURIComponent(nextProj.id) + '"><small>Next Case File →</small><strong>' + esc(nextProj.title) + "</strong></a>" +
    "</nav>";

  /* Video play button */
  var videoEl = document.getElementById("caseHeroVideo");
  var playBtn = document.getElementById("caseVideoPlay");
  if (videoEl && playBtn) {
    playBtn.addEventListener("click", function () { playBtn.hidden = true; videoEl.play(); });
    videoEl.addEventListener("play", function () { playBtn.hidden = true; });
    videoEl.addEventListener("ended", function () { playBtn.hidden = false; });
  }

  /* QA accordion */
  root.querySelectorAll(".uc-tc-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".uc-tc-item");
      if (!item) return;
      var open = item.classList.toggle("open");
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

  /* Proof fallback + Lightbox */
  root.querySelectorAll("img[data-proof-img]").forEach(function (img) {
    img.addEventListener("error", function () {
      img.src = proj.character || "assets/characters/char-showing.png";
      img.style.objectFit = "contain";
    });
  });

  root.querySelectorAll(".uc-proof").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = parseInt(btn.getAttribute("data-proof-idx"), 10);
      var item = proofItems[idx];
      if (item) openLb(item, proj);
    });
  });
})();
