/* ==========================================================================
   PROJECT CASE STUDY PAGE RENDERER (project.html?id=<slug>)
   Includes Statuspage pill, TestRail summary bar, Linear/Jira Bug Log,
   3-version Evolution table, PRD Trade-Off, and Productboard Roadmap.
   ========================================================================== */
(function () {
  var data = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.projects) || [];
  var root = document.getElementById("projectRoot");
  if (!root || !data.length) return;

  var esc = window.VP_ESC;
  var params = new URLSearchParams(window.location.search);
  var requestedId = params.get("id");
  var currentIndex = data.findIndex(function (p) {
    return p.id === requestedId;
  });
  if (currentIndex === -1) currentIndex = 0;

  var proj = data[currentIndex];
  var prevProj = data[(currentIndex - 1 + data.length) % data.length];
  var nextProj = data[(currentIndex + 1) % data.length];

  document.title = proj.title + " — Case Study · Vedant Pande";

  var releasePillHtml = proj.releaseStatus
    ? '<span class="status-pill"><span class="pulse-dot" aria-hidden="true"></span><span>' +
      esc(proj.releaseStatus.state) +
      " · " +
      esc(proj.releaseStatus.version) +
      "</span></span>"
    : "";

  var liveBtnHtml = proj.liveUrl
    ? '<a class="resume-btn" href="' +
      esc(proj.liveUrl) +
      '" target="_blank" rel="noopener">🔗 ' +
      esc(proj.liveLabel || "Open Live Project") +
      " ↗</a>"
    : '<span class="case-status-chip">✅ ' + esc(proj.statusLabel || "Documented Case Study") + "</span>";

  var reportBtnHtml = proj.reportPdf
    ? '<a class="' +
      (proj.liveUrl ? "secondary-btn" : "resume-btn") +
      '" href="' +
      esc(proj.reportPdf) +
      '" target="_blank" rel="noopener">📄 ' +
      esc(proj.reportLabel || "View Full Report (PDF)") +
      "</a>"
    : "";

  var pptBtnHtml = proj.reportPpt
    ? '<a class="secondary-btn" href="' +
      esc(proj.reportPpt) +
      '" download>📊 ' +
      esc(proj.reportPptLabel || "Download Deck (PPTX)") +
      "</a>"
    : "";

  var extraDocsHtml = (proj.extraDocs || [])
    .map(function (doc) {
      return (
        '<a class="secondary-btn" href="' +
        esc(doc.url) +
        '"' +
        (doc.download ? " download" : ' target="_blank" rel="noopener"') +
        ">" +
        esc(doc.label) +
        "</a>"
      );
    })
    .join("");

  var tagsHtml = (proj.tags || [])
    .map(function (t) {
      return '<span class="skill-tag hard">' + esc(t) + "</span>";
    })
    .join("");

  var metricsHtml = "";
  if (proj.metrics && proj.metrics.length) {
    metricsHtml =
      '<section class="case-metrics-wrap">' +
      '  <div class="case-metrics-grid">' +
      proj.metrics
        .map(function (m) {
          return (
            '<div class="case-metric hard-shadow">' +
            '  <div class="case-metric-val">' +
            esc(m.value) +
            "</div>" +
            '  <div class="case-metric-lbl">' +
            esc(m.label) +
            "</div>" +
            "</div>"
          );
        })
        .join("") +
      "  </div>" +
      "</section>";
  }

  var heroMediaHtml = proj.heroVideo
    ? '<div class="case-hero-video">' +
      '  <video id="caseHeroVideo" src="' +
      esc(proj.heroVideo) +
      '" poster="' +
      esc(proj.previewImage || "") +
      '" preload="metadata" playsinline controls></video>' +
      '  <button type="button" class="video-play-overlay" id="caseVideoPlay" aria-label="Play demo video">' +
      '    <span class="vpo-btn">▶ Play Demo</span>' +
      "  </button>" +
      "</div>"
    : proj.previewImage
    ? '<div class="case-hero-mockup"><img src="' +
      esc(proj.previewImage) +
      '" alt="' +
      esc(proj.title) +
      ' product mockup" /></div>'
    : '<div class="case-hero-mascot"><img src="' +
      esc(proj.character) +
      '" alt="' +
      esc(proj.characterAlt || proj.title) +
      '" /></div>';

  var stepsHtml = ((proj.howBuiltAndTested && proj.howBuiltAndTested.steps) || [])
    .map(function (st, idx) {
      return (
        '<div class="case-step hard-shadow">' +
        '<div class="case-step-num">0' +
        (idx + 1) +
        "</div>" +
        "<h3>" +
        esc(st.title) +
        "</h3>" +
        "<p>" +
        esc(st.detail) +
        "</p>" +
        "</div>"
      );
    })
    .join("");

  var evolutionHtml = "";
  if (proj.evolution && proj.evolution.length) {
    evolutionHtml =
      '<div class="evo-wrap">' +
      '  <h3 class="proof-heading">🔄 Three Versions, Side by Side</h3>' +
      '  <div class="evo-table-wrap hard-shadow">' +
      '    <table class="evo-table">' +
      "      <thead><tr><th>Area</th><th>V1 · ClipBoard</th><th>V2 · ShareHat</th><th>V3 · sharehat.in</th></tr></thead>" +
      "      <tbody>" +
      proj.evolution
        .map(function (row) {
          return (
            "<tr>" +
            "<td><strong>" +
            esc(row.aspect) +
            "</strong></td>" +
            "<td>" +
            esc(row.v1) +
            "</td>" +
            "<td>" +
            esc(row.v2) +
            "</td>" +
            '<td class="evo-v3">' +
            esc(row.v3) +
            "</td>" +
            "</tr>"
          );
        })
        .join("") +
      "      </tbody>" +
      "    </table>" +
      "  </div>" +
      "</div>";
  }

  var testCases = (proj.howBuiltAndTested && proj.howBuiltAndTested.testCases) || [];
  var tcSectionHtml = "";
  if (testCases.length) {
    var envChips = (proj.testEnvs || [])
      .map(function (e) {
        return '<span class="env-chip">' + esc(e) + "</span>";
      })
      .join("");

    var testRunHtml =
      '<div class="testrail-bar hard-shadow">' +
      '  <div class="tr-top">' +
      '    <div class="tr-title"><span class="ticket-id">TEST RUN</span><strong>' +
      testCases.length +
      " / " +
      testCases.length +
      " Scenarios Passed (100%)</strong></div>" +
      (envChips ? '<div class="tr-envs">' + envChips + "</div>" : "") +
      "  </div>" +
      '  <div class="tr-track" aria-hidden="true"><div class="tr-fill"></div></div>' +
      "</div>";

    var tcRowsHtml = testCases
      .map(function (tc, idx) {
        var open = idx === 0;
        return (
          '<div class="tc-item' +
          (open ? " open" : "") +
          '">' +
          '  <button type="button" class="tc-trigger" aria-expanded="' +
          (open ? "true" : "false") +
          '">' +
          '    <span class="tc-left">' +
          '      <span class="tc-code">' +
          esc(tc.code) +
          "</span>" +
          '      <span class="tc-area">' +
          esc(tc.area) +
          "</span>" +
          "    </span>" +
          '    <span class="tc-right">' +
          '      <span class="tc-status">' +
          esc(tc.status || "PASS") +
          "</span>" +
          '      <span class="tc-chevron" aria-hidden="true">▾</span>' +
          "    </span>" +
          "  </button>" +
          '  <div class="tc-body"><div class="tc-body-inner">' +
          '    <div><strong>Scenario Tested:</strong> ' +
          esc(tc.scenario) +
          "</div>" +
          '    <div><strong>Found &amp; Fixed:</strong> ' +
          esc(tc.expected) +
          "</div>" +
          "  </div></div>" +
          "</div>"
        );
      })
      .join("");

    tcSectionHtml =
      '<div class="tc-wrap">' +
      '  <h3 class="proof-heading">🧾 QA Test Suite (Click Any Case to Inspect)</h3>' +
      testRunHtml +
      '  <div class="tc-list hard-shadow">' +
      tcRowsHtml +
      "  </div>" +
      "</div>";
  }

  // Linear / Jira Bug & Issue Log
  var bugLogHtml = "";
  if (proj.bugLog && proj.bugLog.length) {
    bugLogHtml =
      '<div class="buglog-wrap">' +
      '  <div class="buglog-head">' +
      '    <h3 class="proof-heading" style="margin-bottom:0">🐛 Bug Triage &amp; Fix Log</h3>' +
      '    <div class="bug-filters" role="tablist" aria-label="Filter bugs by severity">' +
      '      <button type="button" class="filter-btn active" data-sev="all">All (' +
      proj.bugLog.length +
      ")</button>" +
      '      <button type="button" class="filter-btn" data-sev="Critical">Critical</button>' +
      '      <button type="button" class="filter-btn" data-sev="High">High</button>' +
      '      <button type="button" class="filter-btn" data-sev="Medium">Medium</button>' +
      "    </div>" +
      "  </div>" +
      '  <div class="bug-list" id="bugList"></div>' +
      "</div>";
  }

  var proofItems = (proj.howBuiltAndTested && proj.howBuiltAndTested.proofItems) || [];
  var proofHtml = proofItems
    .map(function (item, idx) {
      return (
        '<button type="button" class="proof-card hard-shadow" data-proof-idx="' +
        idx +
        '">' +
        '<div class="proof-media">' +
        '<img src="' +
        esc(item.image) +
        '" alt="' +
        esc(item.label) +
        '" loading="lazy" data-proof-img />' +
        '<div class="illustrated-fallback" hidden>' +
        '  <span class="if-badge">' +
        esc(item.badge || "Verified") +
        "</span>" +
        '  <img src="' +
        esc(proj.character) +
        '" alt="" class="if-char" />' +
        "</div>" +
        "</div>" +
        '<div class="proof-body">' +
        "<strong>" +
        esc(item.label) +
        "</strong>" +
        "<small>" +
        esc(item.caption) +
        "</small>" +
        "</div>" +
        "</button>"
      );
    })
    .join("");

  var helpsHtml = (proj.howItHelps || [])
    .map(function (h) {
      return "<li>" + esc(h) + "</li>";
    })
    .join("");

  var pmDecisionHtml = "";
  if (proj.pmDecision) {
    pmDecisionHtml =
      '<div class="prd-callout hard-shadow">' +
      '  <div class="prd-head"><span class="ticket-id">PRD TRADE-OFF</span><h3>' +
      esc(proj.pmDecision.title) +
      "</h3></div>" +
      '  <div class="prd-grid">' +
      '    <div class="prd-cell"><span class="prd-lbl">💡 Idea Explored</span><p>' +
      esc(proj.pmDecision.idea) +
      "</p></div>" +
      '    <div class="prd-cell"><span class="prd-lbl">⚠️ Friction Found</span><p>' +
      esc(proj.pmDecision.problem) +
      "</p></div>" +
      '    <div class="prd-cell prd-win"><span class="prd-lbl">✅ Final Decision</span><p>' +
      esc(proj.pmDecision.decision) +
      "</p></div>" +
      "  </div>" +
      "</div>";
  }

  var roadmapHtml = "";
  if (proj.roadmap) {
    roadmapHtml =
      '<div class="roadmap-callout hard-shadow">' +
      '  <div class="prd-head"><span class="ticket-id">RELEASE ROADMAP</span><h3>Shipped Versions &amp; What’s Next</h3></div>' +
      '  <div class="roadmap-grid">' +
      '    <div class="roadmap-col">' +
      '      <h4>✅ Shipped Releases</h4>' +
      proj.roadmap.shipped
        .map(function (r) {
          return (
            '<div class="rm-item"><span class="rm-ver shipped">' +
            esc(r.ver) +
            "</span><span>" +
            esc(r.text) +
            "</span></div>"
          );
        })
        .join("") +
      "    </div>" +
      '    <div class="roadmap-col">' +
      '      <h4>🗺 Planned Next</h4>' +
      proj.roadmap.next
        .map(function (r) {
          return (
            '<div class="rm-item"><span class="rm-ver next">' +
            esc(r.ver) +
            "</span><span>" +
            esc(r.text) +
            "</span></div>"
          );
        })
        .join("") +
      "    </div>" +
      "  </div>" +
      "</div>";
  }

  root.innerHTML =
    '<div class="doc-crumb" style="margin-top:0.5rem">' +
    '  <span>📁 Workspace</span><span>/</span><a href="projects.html">Projects</a><span>/</span><span>' +
    esc(proj.title) +
    "</span>" +
    (proj.ticketId ? '<span class="crumb-badge">' + esc(proj.ticketId) + "</span>" : "") +
    "</div>" +
    '<section class="case-hero">' +
    '  <div class="case-hero-card hard-shadow">' +
    '    <div class="case-bar" style="background:' +
    esc(proj.barColor) +
    '"></div>' +
    '    <div class="case-hero-inner' +
    (proj.heroVideo ? " has-video" : "") +
    '">' +
    '      <div class="case-hero-copy">' +
    '        <div class="proj-cat-row" style="margin-bottom:0.4rem">' +
    '          <div class="proj-cat">' +
    esc(proj.categoryEmoji) +
    " " +
    esc(proj.category) +
    "</div>" +
    '          <div class="proj-meta-right">' +
    releasePillHtml +
    (proj.ticketId ? '<span class="ticket-id">' + esc(proj.ticketId) + "</span>" : "") +
    "          </div>" +
    "        </div>" +
    '        <h1 class="case-title">' +
    esc(proj.title) +
    "</h1>" +
    '        <p class="case-tagline">' +
    esc(proj.tagline) +
    "</p>" +
    '        <div class="case-meta-row">' +
    '          <div class="meta-chip"><strong>Role:</strong> ' +
    esc(proj.role) +
    "</div>" +
    '          <div class="meta-chip"><strong>Timeline:</strong> ' +
    esc(proj.timeline) +
    "</div>" +
    "        </div>" +
    '        <div class="skill-tags" style="margin-top:1rem">' +
    tagsHtml +
    "</div>" +
    '        <div class="hero-actions" style="margin-top:1.5rem">' +
    liveBtnHtml +
    reportBtnHtml +
    pptBtnHtml +
    extraDocsHtml +
    '          <a href="projects.html" class="secondary-btn">← All Projects</a>' +
    "        </div>" +
    "      </div>" +
    heroMediaHtml +
    "    </div>" +
    "  </div>" +
    "</section>" +
    metricsHtml +
    '<section class="case-section">' +
    '  <div class="tape-row"><h2 class="tape yellow">01 · What Is It? 💡</h2></div>' +
    '  <div class="case-box hard-shadow">' +
    '    <p class="case-lead">' +
    esc(proj.whatIsIt) +
    "</p>" +
    "  </div>" +
    "</section>" +
    '<section class="case-section">' +
    '  <div class="tape-row"><h2 class="tape red">02 · Why Was It Built? 🎯</h2></div>' +
    '  <div class="case-box hard-shadow">' +
    '    <p class="case-lead">' +
    esc(proj.whyBuilt) +
    "</p>" +
    "  </div>" +
    "</section>" +
    '<section class="case-section">' +
    '  <div class="tape-row"><h2 class="tape green">03 · Build &amp; Quality Testing 🧪</h2></div>' +
    '  <div class="case-box hard-shadow">' +
    '    <p class="case-lead">' +
    esc((proj.howBuiltAndTested && proj.howBuiltAndTested.summary) || "") +
    "</p>" +
    '    <div class="case-steps-grid">' +
    stepsHtml +
    "</div>" +
    "  </div>" +
    evolutionHtml +
    tcSectionHtml +
    bugLogHtml +
    '  <div class="proof-wrap">' +
    '    <h3 class="proof-heading">📸 ' +
    esc((proj.howBuiltAndTested && proj.howBuiltAndTested.proofTitle) || "Verification & Proof") +
    "</h3>" +
    '    <div class="proof-grid">' +
    proofHtml +
    "</div>" +
    "  </div>" +
    "</section>" +
    '<section class="case-section">' +
    '  <div class="tape-row"><h2 class="tape purple">04 · How It Helps 🌟</h2></div>' +
    '  <div class="case-box hard-shadow">' +
    '    <ul class="case-impact-list">' +
    helpsHtml +
    "</ul>" +
    "  </div>" +
    pmDecisionHtml +
    roadmapHtml +
    "</section>" +
    '<section class="case-section">' +
    '  <div class="case-pager">' +
    '    <a class="pager-card hard-shadow" href="project.html?id=' +
    encodeURIComponent(prevProj.id) +
    '">' +
    '      <small>← Previous Project</small>' +
    "      <strong>" +
    esc(prevProj.categoryEmoji) +
    " " +
    esc(prevProj.title) +
    "</strong>" +
    "    </a>" +
    '    <a class="pager-card hard-shadow pager-next" href="project.html?id=' +
    encodeURIComponent(nextProj.id) +
    '">' +
    '      <small>Next Project →</small>' +
    "      <strong>" +
    esc(nextProj.categoryEmoji) +
    " " +
    esc(nextProj.title) +
    "</strong>" +
    "    </a>" +
    "  </div>" +
    "</section>";

  // Bug log renderer & filter
  var bugListEl = document.getElementById("bugList");
  var activeSev = "all";
  function renderBugs() {
    if (!bugListEl || !proj.bugLog) return;
    var rows = proj.bugLog.filter(function (b) {
      return activeSev === "all" || b.severity === activeSev;
    });
    bugListEl.innerHTML = rows
      .map(function (b) {
        return (
          '<div class="bug-row hard-shadow">' +
          '  <div class="bug-row-top">' +
          '    <div class="bug-ids">' +
          '      <span class="ticket-id">' +
          esc(b.id) +
          "</span>" +
          '      <span class="sev-chip sev-' +
          esc(b.severity.toLowerCase()) +
          '">' +
          esc(b.severity) +
          "</span>" +
          '      <span class="env-chip">' +
          esc(b.env) +
          "</span>" +
          "    </div>" +
          '    <span class="tc-status">' +
          esc(b.status) +
          "</span>" +
          "  </div>" +
          '  <div class="bug-title"><strong>Issue:</strong> ' +
          esc(b.title) +
          "</div>" +
          '  <div class="bug-fix"><strong>Fix:</strong> ' +
          esc(b.fix) +
          "</div>" +
          "</div>"
        );
      })
      .join("");
  }
  if (bugListEl) {
    renderBugs();
    root.querySelectorAll("[data-sev]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeSev = btn.getAttribute("data-sev") || "all";
        root.querySelectorAll("[data-sev]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderBugs();
      });
    });
  }

  root.querySelectorAll(".tc-trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".tc-item");
      if (!item) return;
      var willOpen = !item.classList.contains("open");
      item.classList.toggle("open", willOpen);
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  });

  root.querySelectorAll("img[data-proof-img]").forEach(function (img) {
    img.addEventListener("error", function () {
      img.hidden = true;
      var fb = img.parentElement.querySelector(".illustrated-fallback");
      if (fb) fb.hidden = false;
    });
  });

  root.querySelectorAll(".proof-card").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = parseInt(btn.getAttribute("data-proof-idx"), 10);
      var item = proofItems[idx];
      if (!item || !window.VP_OPEN_LIGHTBOX) return;
      window.VP_OPEN_LIGHTBOX({
        meta: proj.title + " · " + (item.badge || "QA"),
        title: item.label,
        caption: item.caption,
        image: item.image,
        badge: item.badge,
        fallbackCharacter: proj.character,
        emoji: proj.categoryEmoji
      });
    });
  });

  var heroVideoEl = document.getElementById("caseHeroVideo");
  var heroPlayBtn = document.getElementById("caseVideoPlay");
  if (heroVideoEl && heroPlayBtn) {
    heroPlayBtn.addEventListener("click", function () {
      heroPlayBtn.hidden = true;
      heroVideoEl.play();
    });
    heroVideoEl.addEventListener("play", function () {
      heroPlayBtn.hidden = true;
    });
    heroVideoEl.addEventListener("ended", function () {
      heroPlayBtn.hidden = false;
    });
  }

  if (window.VP_BIND_CURSOR) {
    window.VP_BIND_CURSOR(".proof-card,.pager-card,.resume-btn,.secondary-btn,.tc-trigger,.filter-btn,.video-play-overlay");
  }
})();
