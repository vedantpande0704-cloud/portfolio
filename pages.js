/* ==========================================================================
   PAGE-SPECIFIC RENDERERS: QA SWITCHER, FEATURED PROJECTS, DIRECTORY & JOURNEY
   ========================================================================== */
(function () {
  var DATA = window.PORTFOLIO_DATA || { qaShowcase: [], projects: [], journey: [] };
  var esc = window.VP_ESC;

  /* ====== 0. INTERACTIVE "ISSUE -> TEST -> SOLVED" SWITCHER (index.html) ====== */
  var qaTabs = document.getElementById("qaTabs");
  var qaPanel = document.getElementById("qaPanel");
  var qaItems = DATA.qaShowcase || [];
  var activeQaIdx = 0;

  function renderQaPanel(animate) {
    if (!qaTabs || !qaPanel || !qaItems.length) return;

    qaTabs.innerHTML = qaItems
      .map(function (item, idx) {
        var active = idx === activeQaIdx;
        return (
          '<button type="button" role="tab" aria-selected="' +
          (active ? "true" : "false") +
          '" class="qa-tab' +
          (active ? " active" : "") +
          '" data-qa-idx="' +
          idx +
          '">' +
          esc(item.emoji) +
          " " +
          esc(item.tabLabel) +
          "</button>"
        );
      })
      .join("");

    var cur = qaItems[activeQaIdx];
    qaPanel.classList.remove("qa-animate");
    if (animate) void qaPanel.offsetWidth;

    qaPanel.innerHTML =
      '<div class="qa-panel-grid">' +
      '  <div class="qa-stages">' +
      '    <div class="qa-panel-head">' +
      '      <div class="qa-meta-chips">' +
      (cur.ticket ? '<span class="ticket-id">' + esc(cur.ticket) + "</span>" : "") +
      (cur.severity ? '<span class="sev-chip">' + esc(cur.severity) + "</span>" : "") +
      '        <span class="qa-badge">' +
      esc(cur.badge) +
      "</span>" +
      (cur.env ? '<span class="env-chip">' + esc(cur.env) + "</span>" : "") +
      "      </div>" +
      '      <a class="qa-case-link" href="project.html?id=' +
      encodeURIComponent(cur.projectId) +
      '">Full Case Study →</a>' +
      "    </div>" +
      '    <div class="qa-cards-row">' +
      '      <div class="qa-stage-box">' +
      '        <span class="qa-step-tag issue">01 · Issue Found</span>' +
      "        <p>" +
      esc(cur.issue) +
      "</p>" +
      "      </div>" +
      '      <div class="qa-stage-box">' +
      '        <span class="qa-step-tag test">02 · How I Tested</span>' +
      "        <p>" +
      esc(cur.testApproach) +
      "</p>" +
      "      </div>" +
      '      <div class="qa-stage-box">' +
      '        <span class="qa-step-tag solved">03 · Solved &amp; Impact</span>' +
      "        <p>" +
      esc(cur.outcome) +
      "</p>" +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      '  <div class="qa-panel-mascot">' +
      '    <img src="' +
      esc(cur.character) +
      '" alt="" />' +
      "  </div>" +
      "</div>";

    if (animate) qaPanel.classList.add("qa-animate");

    qaTabs.querySelectorAll(".qa-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextIdx = parseInt(btn.getAttribute("data-qa-idx"), 10);
        if (nextIdx !== activeQaIdx) {
          activeQaIdx = nextIdx;
          renderQaPanel(true);
        }
      });
    });

    if (window.VP_BIND_CURSOR) window.VP_BIND_CURSOR(".qa-tab,.qa-case-link");
  }

  if (qaTabs && qaPanel && qaItems.length) {
    renderQaPanel(false);
  }

  /* ====== SHARED PROJECT CARD BUILDER ====== */
  function buildProjectCardHtml(p) {
    var previewContent = p.previewImage
      ? '<img class="proj-preview-img" src="' + esc(p.previewImage) + '" alt="' + esc(p.title) + '" loading="lazy" />'
      : '<span class="proj-preview-badge" aria-hidden="true">' +
        esc(p.categoryEmoji) +
        '</span><img class="proj-preview-char" src="' +
        esc(p.character) +
        '" alt="' +
        esc(p.characterAlt || p.title) +
        '" loading="lazy" />';

    var tags = (p.tags || [])
      .slice(0, 3)
      .map(function (t) {
        return "<span>" + esc(t) + "</span>";
      })
      .join("");

    var tcCount =
      p.howBuiltAndTested && p.howBuiltAndTested.testCases ? p.howBuiltAndTested.testCases.length : 0;

    return (
      '<a class="proj-card hard-shadow" href="project.html?id=' +
      encodeURIComponent(p.id) +
      '">' +
      '  <span class="fh fh-tl card-fh" aria-hidden="true"></span>' +
      '  <span class="fh fh-tr card-fh" aria-hidden="true"></span>' +
      '  <span class="fh fh-bl card-fh" aria-hidden="true"></span>' +
      '  <span class="fh fh-br card-fh" aria-hidden="true"></span>' +
      '  <div class="proj-bar" style="background:' +
      esc(p.barColor) +
      '"></div>' +
      '  <div class="proj-preview">' +
      previewContent +
      '    <div class="proj-overlay"><span>Inspect Case Study →</span></div>' +
      "  </div>" +
      '  <div class="proj-body">' +
      '    <div class="proj-cat-row">' +
      '      <div class="proj-cat">' +
      esc(p.categoryEmoji) +
      " " +
      esc(p.category) +
      "</div>" +
      '      <div class="proj-meta-right">' +
      (p.releaseStatus ? '<span class="live-mini"><span class="pulse-dot"></span>' + esc(p.releaseStatus.version) + "</span>" : "") +
      (tcCount ? '<span class="qa-pass-mini">✓ ' + tcCount + "/" + tcCount + " QA</span>" : "") +
      (p.ticketId ? '<span class="ticket-id">' + esc(p.ticketId) + "</span>" : "") +
      "      </div>" +
      "    </div>" +
      '    <h3 class="proj-name">' +
      esc(p.title) +
      "</h3>" +
      '    <p class="proj-desc">' +
      esc(p.tagline) +
      "</p>" +
      '    <div class="proj-tags">' +
      tags +
      "</div>" +
      '    <div class="proj-cta-foot"><span>Issue · Test Cases · Impact</span><span>Open →</span></div>' +
      "  </div>" +
      "</a>"
    );
  }

  /* ====== 1. HOME: FEATURED 3 PROJECTS ====== */
  var featuredGrid = document.getElementById("featuredProjects");
  if (featuredGrid) {
    featuredGrid.innerHTML = (DATA.projects || []).slice(0, 3).map(buildProjectCardHtml).join("");
    if (window.VP_BIND_CURSOR) window.VP_BIND_CURSOR(".proj-card");
  }

  /* ====== 2. PROJECTS DIRECTORY PAGE (projects.html) ====== */
  var projectsGrid = document.getElementById("projectsGrid");
  var projFilter = "all";

  function renderProjectsDirectory() {
    if (!projectsGrid) return;
    var list = (DATA.projects || []).filter(function (p) {
      return projFilter === "all" || p.filterGroup === projFilter;
    });
    projectsGrid.innerHTML = list.map(buildProjectCardHtml).join("");
    if (window.VP_BIND_CURSOR) window.VP_BIND_CURSOR(".proj-card");
  }

  if (projectsGrid) {
    document.querySelectorAll("[data-proj-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        projFilter = btn.getAttribute("data-proj-filter") || "all";
        document.querySelectorAll("[data-proj-filter]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderProjectsDirectory();
      });
    });
    renderProjectsDirectory();
  }

  /* ====== 3. EVENTS & JOURNEY GALLERY (journey.html) ====== */
  var journeyGrid = document.getElementById("journeyGrid");
  var journeyFilter = "all";

  function renderJourney() {
    if (!journeyGrid) return;
    var list = (DATA.journey || []).filter(function (j) {
      return journeyFilter === "all" || j.category === journeyFilter;
    });

    journeyGrid.innerHTML = list
      .map(function (item) {
        if (!item.image) {
          var linksHtml =
            item.links && item.links.length
              ? '<div class="edu-links" style="margin-top:auto;padding-top:0.6rem">' +
                item.links
                  .map(function (lk) {
                    return (
                      '<a class="mini-link-btn" href="' +
                      esc(lk.url) +
                      '" target="_blank" rel="noopener">' +
                      esc(lk.label) +
                      "</a>"
                    );
                  })
                  .join("") +
                "</div>"
              : "";

          return (
            '<div class="journey-card journey-honor hard-shadow">' +
            '  <div class="ach-bar" style="background:' +
            esc(item.accent || "var(--yellow)") +
            '"></div>' +
            '  <div class="jh-body">' +
            '    <div class="ach-top-meta">' +
            '      <span class="ach-icon">' +
            esc(item.emoji || "🏆") +
            "</span>" +
            (item.badge ? '<span class="ticket-id">' + esc(item.badge) + "</span>" : "") +
            "    </div>" +
            '    <div class="journey-meta" style="margin-top:0.35rem">' +
            '      <span class="journey-cat" style="background:' +
            esc(item.accent || "var(--yellow)") +
            '">' +
            esc(item.categoryLabel) +
            "</span>" +
            '      <span class="journey-year">' +
            esc(item.year) +
            "</span>" +
            "    </div>" +
            '    <h3 class="journey-title">' +
            esc(item.title) +
            "</h3>" +
            '    <p class="journey-cap">' +
            esc(item.caption) +
            "</p>" +
            linksHtml +
            "  </div>" +
            "</div>"
          );
        }

        return (
          '<button type="button" class="journey-card hard-shadow" data-jid="' +
          esc(item.id) +
          '">' +
          '  <div class="journey-frame">' +
          '    <img src="' +
          esc(item.image) +
          '" alt="' +
          esc(item.title) +
          '" loading="lazy" data-journey-img />' +
          '    <div class="illustrated-fallback" hidden>' +
          '      <span class="if-badge">' +
          esc(item.emoji || "✨") +
          " " +
          esc(item.year) +
          "</span>" +
          '      <img src="' +
          esc(item.character || "assets/characters/char-walking.png") +
          '" alt="" class="if-char" />' +
          "    </div>" +
          "  </div>" +
          '  <div class="journey-meta">' +
          '    <span class="journey-cat" style="background:' +
          esc(item.accent || "var(--yellow)") +
          '">' +
          esc(item.categoryLabel) +
          "</span>" +
          (item.badge ? '<span class="ticket-id">' + esc(item.badge) + "</span>" : "") +
          '    <span class="journey-year">' +
          esc(item.year) +
          "</span>" +
          "  </div>" +
          '  <h3 class="journey-title">' +
          esc(item.title) +
          "</h3>" +
          '  <p class="journey-cap">' +
          esc(item.caption) +
          "</p>" +
          "</button>"
        );
      })
      .join("");

    journeyGrid.querySelectorAll("img[data-journey-img]").forEach(function (img) {
      img.addEventListener("error", function () {
        img.hidden = true;
        var fb = img.parentElement.querySelector(".illustrated-fallback");
        if (fb) fb.hidden = false;
      });
    });

    journeyGrid.querySelectorAll("button.journey-card[data-jid]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var jid = btn.getAttribute("data-jid");
        var found = (DATA.journey || []).find(function (x) {
          return x.id === jid;
        });
        if (found && window.VP_OPEN_LIGHTBOX) {
          window.VP_OPEN_LIGHTBOX({
            meta: found.categoryLabel + " · " + found.year,
            title: found.title,
            caption: found.caption,
            image: found.image,
            badge: found.categoryLabel + " (" + found.year + ")",
            fallbackCharacter: found.character,
            emoji: found.emoji
          });
        }
      });
    });

    if (window.VP_BIND_CURSOR) window.VP_BIND_CURSOR(".journey-card,.filter-btn,.mini-link-btn");
  }

  if (journeyGrid) {
    document.querySelectorAll("[data-journey-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        journeyFilter = btn.getAttribute("data-journey-filter") || "all";
        document.querySelectorAll("[data-journey-filter]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderJourney();
      });
    });
    renderJourney();
  }
})();
