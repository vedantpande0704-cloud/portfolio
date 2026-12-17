/* ==========================================================================
   BESPOKE EDITORIAL CASE STUDY RENDERERS (4 distinct Harpreet-style layouts)
   + Exact .cw-chap equal-width live scroll-progress chapter bar
   ========================================================================== */
(function () {
  var esc = function (str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };

  /* Mobile menu */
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
  function openLb(item, projTitle) {
    if (!lb) return;
    document.getElementById("lbMeta").textContent = projTitle + " · " + (item.badge || "Exhibit");
    document.getElementById("lbTitle").textContent = item.label || "";
    document.getElementById("lbCaption").textContent = item.caption || "";
    document.getElementById("lbMedia").innerHTML = '<img src="' + esc(item.image) + '" alt="' + esc(item.label) + '" />';
    lb.hidden = false;
  }
  if (lbClose) lbClose.addEventListener("click", closeLb);
  if (lb) lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLb(); });

  var data = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.projects) || [];
  var root = document.getElementById("projectRoot");
  if (!root || !data.length) return;

  var params = new URLSearchParams(window.location.search);
  var reqId = params.get("id");
  var idx = data.findIndex(function (p) { return p.id === reqId; });
  if (idx === -1) idx = 0;

  var proj = data[idx];
  var nextProj = data[(idx + 1) % data.length];

  var META = {
    sharehat: { num: "01", short: "ShareHat", acc: "#1E8A4C", theme: "theme-cowork" },
    "solar-cleaning-crm": { num: "02", short: "Solar CRM", acc: "#29445B", theme: "theme-salt" },
    "hom-clickerx": { num: "03", short: "HOM CLICKERX", acc: "#E5484F", theme: "theme-toddle" },
    "edu-guides-nda": { num: "04", short: "Grades 6–10 Guides", acc: "#2D5BE3", theme: "theme-cobalt" }
  }[proj.id] || { num: "0" + (idx + 1), short: proj.title, acc: "#1E8A4C", theme: "theme-cowork" };

  document.documentElement.style.setProperty("--acc", META.acc);
  document.body.className = META.theme;
  document.title = proj.title + " — Vedant Pande";

  /* Shared helpers */
  function chapBar(chapters) {
    return (
      '<div class="cw-chap" id="cwChap"><div class="casebar">' +
      '<span class="cb-t"><b>' + META.num + "</b>" + esc(META.short) + "</span>" +
      '<nav class="chaps" id="chaps" aria-label="Chapters in this case study">' +
      chapters.map(function (c, i) {
        return '<a class="chap' + (i === 0 ? " on" : "") + '" href="#' + c[0] + '"><span>' + esc(c[1]) + '</span><i><b></b></i></a>';
      }).join("") +
      "</nav></div></div>"
    );
  }

  function ctaBar() {
    var out = [];
    if (proj.liveUrl) out.push('<a class="btn pri" href="' + esc(proj.liveUrl) + '" target="_blank" rel="noopener">' + esc(proj.liveLabel || "Open live") + " ↗</a>");
    if (proj.reportPdf) out.push('<a class="btn hi" href="' + esc(proj.reportPdf) + '" target="_blank" rel="noopener">' + esc(proj.reportLabel || "Read report (PDF)") + " ↗</a>");
    if (proj.reportPpt) out.push('<a class="btn" href="' + esc(proj.reportPpt) + '" download>' + esc(proj.reportPptLabel || "Deck (PPTX)") + " ↓</a>");
    (proj.extraDocs || []).forEach(function (d) {
      out.push('<a class="btn" href="' + esc(d.url) + '"' + (d.download ? " download" : ' target="_blank" rel="noopener"') + ">" + esc(d.label) + "</a>");
    });
    if (proj.releaseStatus) {
      out.push('<span class="status-chip"><i></i>' + esc(proj.releaseStatus.state) + " · " + esc(proj.releaseStatus.version) + "</span>");
    }
    return '<div class="x-cta">' + out.join("") + "</div>";
  }

  function qaAccordion(items, title, eyebrow) {
    var envChips = (proj.testEnvs || []).map(function (e) { return '<span class="uc-chip">' + esc(e) + "</span>"; }).join("");
    var limit = 4;
    return (
      '<p class="eb">' + eyebrow + "</p>" +
      "<h2>" + title + "</h2>" +
      (envChips ? '<div class="uc-envs">' + envChips + "</div>" : "") +
      '<div class="qa-list">' +
      items.map(function (q, i) {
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
      (items.length > limit ? '<div class="qa-more"><button type="button" class="btn sm" id="qaMoreBtn">Show all ' + items.length + " logged items ↓</button></div>" : "")
    );
  }

  function exhibitsGrid(items) {
    return (
      '<div class="ex-grid">' +
      items.map(function (it, i) {
        return (
          '<button type="button" class="ex-card" data-proof-idx="' + i + '">' +
          '  <div class="ex-shot"><img src="' + esc(it.image) + '" alt="' + esc(it.label) + '" data-proof-img /></div>' +
          "  <strong>" + esc(it.label) + "</strong><small>" + esc(it.caption) + "</small>" +
          "</button>"
        );
      }).join("") +
      "</div>"
    );
  }

  function nextFooter() {
    return (
      '<div class="w"><nav class="next" aria-label="More case studies">' +
      '  <a href="project.html?id=' + encodeURIComponent(nextProj.id) + '"><span class="k">Next case study</span><span class="t">' + esc(nextProj.title) + " →</span></a>" +
      '  <a href="index.html"><span class="k">All work</span><span class="t">Back to the box</span></a>' +
      "</nav></div>"
    );
  }

  /* ========================================================================
     1. SHAREHAT — CoWork Editorial Narrative + Video Stage + V1→V3 Switcher
     ======================================================================== */
  function renderShareHat() {
    var bugs = (proj.bugLog || []).map(function (b) {
      return { code: b.id, title: b.title, status: b.status, open: false, line1: "Env: " + b.env + " (" + b.severity + ")", line2: "Fix: " + b.fix };
    });
    var proofs = ((proj.howBuiltAndTested && proj.howBuiltAndTested.proofItems) || []).slice(0, 6);

    root.innerHTML =
      chapBar([["c-start", "Start"], ["c-prob", "Problem"], ["c-evo", "V1 → V3"], ["c-qa", "QA checks"], ["c-proof", "Exhibits"]]) +
      '<section class="x-hero" id="c-start"><div class="w">' +
      '  <p class="eb"><b>Case 01</b> · ShareHat · V1 → V3 · 2025–26</p>' +
      '  <h1 class="x-h1">Zero-login transfer that works on the <em>first</em> tap.</h1>' +
      '  <dl class="x-band">' +
      '    <div><dt>Problem</dt><dd>Shared PCs forced risky email logins, and V1 dropped tabs or wiped unsaved files on exit.</dd></div>' +
      '    <div><dt>Role</dt><dd>Product Creator, UX &amp; QA Lead across desktop, iOS Safari &amp; Chrome extension.</dd></div>' +
      '    <div><dt>Shipped</dt><dd>Direct P2P web app + Side Panel: 6-char code &amp; QR pairing, 30s watchdog, Hindi mode.</dd></div>' +
      '    <div><dt>Impact</dt><dd><mark>100+ real users tested · 24+ bugs fixed · 4 → 1 click pairing.</mark></dd></div>' +
      "  </dl>" + ctaBar() +
      '</div><div class="w wide">' +
      '  <div class="stage-frame"><div class="stage-chrome"><span class="stage-dots"><i></i><i></i><i></i></span><span class="stage-url">sharehat.in · P2P Desktop &amp; Mobile</span></div>' +
      '  <div class="stage-media"><video id="caseHeroVideo" src="' + esc(proj.heroVideo) + '" poster="' + esc(proj.previewImage) + '" preload="metadata" playsinline controls></video>' +
      '  <button type="button" class="stage-play" id="caseVideoPlay" aria-label="Play demo video"><span>▶ Watch 38s product walkthrough</span></button></div></div>' +
      "</div></section>" +

      '<section class="sec" id="c-prob"><div class="w two">' +
      '  <div><p class="eb"><b>01</b> · Why it exists</p><h2>Built after a Trojan scare on a shared PC.</h2></div>' +
      '  <div><p class="quote">' + esc(proj.whyBuilt) + "</p>" +
      '  <div class="side-note"><b>PM Trade-Off · Keeping Core Sharing 100% Free</b>' +
      '  <p>Dropped subscription gates because logins break the 5-second zero-account promise — explored non-intrusive ads instead.</p></div></div>' +
      '</div><div class="w"><div class="ba-grid">' +
      '  <div class="ba-card"><div class="ba-head before"><span>Before (V1 ClipBoard)</span><span>4 clicks · fragile</span></div>' +
      '  <div class="ba-body"><img src="images/proof/sharehat-v1.webp" alt="V1 ClipBoard" /><span>3-column layout with "Coming Soon" clutter, generic "room full" errors, and dropped pairing on screen lock.</span></div></div>' +
      '  <div class="ba-card"><div class="ba-head after"><span>After (V3 sharehat.in)</span><span>1-tap resume · live</span></div>' +
      '  <div class="ba-body"><img src="images/proof/sharehat-v3-chat.png" alt="V3 sharehat.in" /><span>Connect-first flow, 1-tap "Remember this device", typo auto-fix, Hindi mode, and safe exit warning listing unsaved files.</span></div></div>' +
      "</div></div></section>" +

      '<section class="sec" id="c-evo"><div class="w">' +
      '  <p class="eb"><b>02</b> · Product iterations</p><h2>Compare all three versions interactively.</h2>' +
      '  <div class="sw-tabs" id="verTabs">' +
      '    <button type="button" class="sw-tab on" data-v="0">V1 · ClipBoard</button>' +
      '    <button type="button" class="sw-tab" data-v="1">V2 · ShareHat</button>' +
      '    <button type="button" class="sw-tab" data-v="2">V3 · sharehat.in</button>' +
      "  </div>" +
      '  <div class="sw-panel" id="verPanel"></div>' +
      '  <div class="clean-table-wrap"><table class="clean-table"><thead><tr><th>Area</th><th>V1</th><th>V2</th><th>V3 (Live)</th></tr></thead><tbody>' +
      proj.evolution.map(function (r) {
        return "<tr><td><strong>" + esc(r.aspect) + "</strong></td><td>" + esc(r.v1) + "</td><td>" + esc(r.v2) + '</td><td class="v3">' + esc(r.v3) + "</td></tr>";
      }).join("") +
      "</tbody></table></div></div></section>" +

      '<section class="sec" id="c-qa"><div class="w">' + qaAccordion(bugs, "Tested under failure across iOS, Android &amp; strict Wi-Fi.", "<b>03</b> · Bug triage &amp; recovery") + "</div></section>" +
      '<section class="sec" id="c-proof"><div class="w"><p class="eb"><b>04</b> · Visual Exhibits</p><h2>Screenshots from the 12-slide product report.</h2>' + exhibitsGrid(proofs) + "</div></section>" +
      nextFooter();

    var VERS = [
      { img: "images/proof/sharehat-v1.webp", title: "V1 · ClipBoard (Organic Validation)", desc: "Used daily for 10–15 days and picked up by an office team with zero onboarding — proving demand while exposing tab-switch disconnects." },
      { img: "images/proof/sharehat-v2.png", title: "V2 · ShareHat Redesign & Chrome Side Panel", desc: "Removed Coming Soon clutter, introduced 3-card mobile view, pre-connect message queuing, and desktop drag-and-drop Side Panel." },
      { img: "images/proof/sharehat-v3-connect.png", title: "V3 · sharehat.in (100+ Real Users Tested)", desc: "Locked QR camera across countdown ticks, added 30s connection watchdog, group rooms (up to 5), Hat Squad avatars, and exit file safety." }
    ];
    function showVer(vIdx) {
      var v = VERS[vIdx];
      document.getElementById("verPanel").innerHTML =
        '<img src="' + v.img + '" alt="' + esc(v.title) + '" />' +
        '<div><p class="eb">Iteration 0' + (vIdx + 1) + '</p><h3 style="margin:8px 0;font:700 22px var(--display)">' + esc(v.title) + '</h3><p style="color:var(--ink2);margin:0">' + esc(v.desc) + "</p></div>";
      document.querySelectorAll("#verTabs .sw-tab").forEach(function (b, i) { b.classList.toggle("on", i === vIdx); });
    }
    showVer(0);
    document.querySelectorAll("#verTabs .sw-tab").forEach(function (b) {
      b.addEventListener("click", function () { showVer(parseInt(b.getAttribute("data-v"), 10)); });
    });
  }

  /* ========================================================================
     2. VIKRAM SOLAR CRM — SALT Clean White Architectural Flow + Numbers + Log
     ======================================================================== */
  function renderSolarCrm() {
    var bugs = (proj.bugLog || []).map(function (b) {
      return { code: b.id, title: b.title, status: b.status, open: !/fix|pass/i.test(b.status || ""), line1: "Area: " + b.env + " (" + b.severity + ")", line2: b.fix };
    });
    var proofs = ((proj.howBuiltAndTested && proj.howBuiltAndTested.proofItems) || []).slice(0, 6);

    root.innerHTML =
      chapBar([["c-start", "Summary"], ["c-flow", "Daily flow"], ["c-nums", "Numbers"], ["c-dec", "Decision"], ["c-bugs", "Change log"], ["c-proof", "Screens"]]) +
      '<section class="x-hero" id="c-start"><div class="w">' +
      '  <p class="eb"><b>Case 02</b> · Vikram Solar Cleaning CRM · 2025–26 · Live Pilot</p>' +
      '  <h1 class="x-h1">Solar cleaning ops without paid <em>SaaS</em> bloat.</h1>' +
      ctaBar() +
      '  <dl class="tldr">' +
      '    <div><dt>Problem</dt><dd>A two-partner solar cleaning team in Khamgaon tracked 30-day panel washes, pending bills, and 50/50 equipment loan splits manually across paper and chats.</dd></div>' +
      '    <div><dt>Role</dt><dd>Product Builder &amp; QA Tester across mobile web CRM, Marathi/Hindi forms, UPI QR &amp; PDF receipts.</dd></div>' +
      '    <div><dt>What shipped</dt><dd>Custom internal hub at <b>solar.e204.store</b>: automated 30-day cycle alerts, 1-tap WhatsApp links, exact-amount UPI QR codes, SC-0001+ receipts, and 50/50 partner loan ledger.</dd></div>' +
      '    <div><dt>Results</dt><dd><b>100% of setup &amp; equipment cost recovered</b> (₹6,500 collected, ₹0 pending), and 14 of 18 real field issues fixed cleanly.</dd></div>' +
      "  </dl>" +
      "</div></section>" +

      '<div class="w" id="c-flow">' +
      '  <div class="trail-box">' +
      '    <p class="eb" style="margin-bottom:14px">Every service visit follows one verified trail</p>' +
      '    <div class="trail-bar">' +
      '      <div class="trail-step"><b>01 · DUE</b>30-day wash cycle flags overdue rooftops</div>' +
      '      <div class="trail-step"><b>02 · MESSAGE</b>1-tap WhatsApp reminder (₹0 SMS cost)</div>' +
      '      <div class="trail-step"><b>03 · COLLECT</b>Exact-amount UPI QR prevents wrong totals</div>' +
      '      <div class="trail-step"><b>04 · RECEIPT</b>Verify step issues numbered SC-0001+ PDF</div>' +
      '      <div class="trail-step"><b>05 · SETTLE</b>Daily balance + 50/50 partner loan split</div>' +
      "    </div>" +
      '    <div class="trail-shot"><img src="images/proof/solar-overview.webp" alt="Vikram Solar CRM overview dashboard" /></div>' +
      "  </div>" +
      '  <p class="stage-cap">Actual mobile-first internal CRM dashboard running live at solar.e204.store.</p>' +
      "</div>" +

      '<div class="w" id="c-nums"><div class="nums">' +
      '  <div><b>100%</b><span>Equipment setup cost recovered through clean collections &amp; partner split tracking</span></div>' +
      '  <div><b>₹6,500</b><span>Total collected across active customers with ₹0 pending dues at audit</span></div>' +
      '  <div><b>14 / 18</b><span>Field change-log issues resolved during live team usage (transparent open bugs below)</span></div>' +
      "</div></div>" +

      '<section class="sec" id="c-dec"><div class="w two">' +
      '  <div><p class="eb">The one decision</p><h2>Internal CRM + WhatsApp links over customer accounts.</h2></div>' +
      '  <div><p class="quote">Customer logins and paid SMS APIs would slow down a two-person local service team.</p>' +
      '  <p>' + esc(proj.pmDecision.decision) + '</p>' +
      '  <ol class="steps" style="margin-top:26px">' +
      proj.howBuiltAndTested.steps.map(function (st, i) {
        return "<li><b>0" + (i + 1) + "</b><strong>" + esc(st.title) + "</strong>" + esc(st.detail) + "</li>";
      }).join("") +
      "</ol></div>" +
      "</div></section>" +

      '<section class="sec" id="c-bugs"><div class="w">' + qaAccordion(bugs, "Real issues caught during daily field operations.", "<b>QA Track Log</b> · Honest shipping state") + "</div></section>" +
      '<section class="sec" id="c-proof"><div class="w"><p class="eb">Screens</p><h2>Customer, reminders, collection &amp; 50/50 loan views.</h2>' + exhibitsGrid(proofs) + "</div></section>" +
      nextFooter();
  }

  /* ========================================================================
     3. HOM CLICKERX — Coral Margin Bars + Interactive 3-Module Architecture
     ======================================================================== */
  function renderHomClickerx() {
    var checks = (proj.howBuiltAndTested && proj.howBuiltAndTested.testCases || []).map(function (tc) {
      return { code: tc.code, title: tc.area, status: tc.status, open: false, line1: "Checked: " + tc.scenario, line2: "Result: " + tc.expected };
    });
    var proofs = ((proj.howBuiltAndTested && proj.howBuiltAndTested.proofItems) || []).slice(0, 6);

    root.innerHTML =
      chapBar([["c-start", "Start"], ["c-margins", "Margin audit"], ["c-arch", "3-part system"], ["c-qa", "QA checks"], ["c-proof", "SKUs & files"]]) +
      '<section class="x-hero" id="c-start"><div class="w">' +
      '  <p class="eb"><b>Case 03</b> · House of Mesh (HOM CLICKERX) · 2026 Pilot</p>' +
      '  <h1 class="x-h1">A 6-sheet Excel &amp; 36-link PDF that proved <em>51%</em> margin.</h1>' +
      '  <dl class="x-band">' +
      '    <div><dt>Problem</dt><dd>Chat ordering caused product typos while hidden filament, power &amp; shipping fees masked real 3D-print unit margins.</dd></div>' +
      '    <div><dt>Role</dt><dd>Product Ops, Costing Systems &amp; Physical Batch Quality Tester.</dd></div>' +
      '    <div><dt>Shipped</dt><dd>8-page tap-to-order PDF (30 SKUs, 36 WhatsApp links) synced with a 6-sheet Excel ROI workbook.</dd></div>' +
      '    <div><dt>Discovered</dt><dd><mark>Proved Clicker keychains deliver 70% margin vs Planter pots at 24% across 17 real orders.</mark></dd></div>' +
      "  </dl>" + ctaBar() +
      "</div></section>" +

      '<section class="sec" id="c-margins" style="border-top:0;padding-top:10px"><div class="w two">' +
      '  <div><p class="eb"><b>Unit economics</b> · 17 Orders (Apr–Jun)</p><h2>Which 3D-printed SKU actually makes money?</h2><p>Auditing every gram of PLA filament, print hours, labour, packaging, and shipping across 4 product categories exposed a 46-point margin gap.</p></div>' +
      '  <div><div class="m-bars" style="margin-top:0">' +
      '    <div class="m-row"><div class="m-top"><strong>Clicker Keychains (Flagship SKU)</strong><b style="color:#1E8A4C">70%</b></div><div class="m-track"><div class="m-fill" style="width:70%;background:#1E8A4C"></div></div><div class="m-sub">Low filament weight + fast batch print time → highest scalable margin.</div></div>' +
      '    <div class="m-row"><div class="m-top"><strong>Blended Gross Margin (All 19 Items)</strong><b>51%</b></div><div class="m-track"><div class="m-fill" style="width:51%"></div></div><div class="m-sub">Validated across 17 live orders with zero unlogged expenses.</div></div>' +
      '    <div class="m-row"><div class="m-top"><strong>Planter Pots (Flagged for Repricing)</strong><b style="color:#6F6B64">24%</b></div><div class="m-track"><div class="m-fill" style="width:24%;background:#9CA3AF"></div></div><div class="m-sub">Longer machine occupancy + heavier shipping box eroded unit profit.</div></div>' +
      "  </div></div>" +
      "</div></section>" +

      '<section class="sec" id="c-arch"><div class="w">' +
      '  <p class="eb"><b>Connected ops</b> · Tap to explore</p><h2>Three pieces built as one ordering &amp; audit loop.</h2>' +
      '  <div class="sw-tabs" id="homTabs">' +
      '    <button type="button" class="sw-tab on" data-h="0">01 · 36-Link PDF Catalog</button>' +
      '    <button type="button" class="sw-tab" data-h="1">02 · 6-Sheet Excel Engine</button>' +
      '    <button type="button" class="sw-tab" data-h="2">03 · Hardware Fit &amp; Clasp QA</button>' +
      "  </div>" +
      '  <div class="sw-panel" id="homPanel"></div>' +
      "</div></section>" +

      '<section class="sec" id="c-qa"><div class="w">' + qaAccordion(checks, "Physical batch QA + Excel formula self-audit (5 bugs caught).", "<b>Verification</b> · Hardware &amp; Formulas") + "</div></section>" +
      '<section class="sec" id="c-proof"><div class="w"><p class="eb">SKUs &amp; Proof</p><h2>Catalog cards, quality strip &amp; margin exhibits.</h2>' + exhibitsGrid(proofs) + "</div></section>" +
      nextFooter();

    var HOM_MODS = [
      { img: "images/proof/hom-cover.webp", title: "36-Link Tap-to-Order Catalog (HOMCK001–030)", desc: "Every SKU card opens WhatsApp pre-filled with 'Hi, I want to order Product Code: ...' — eliminating chat typos and wrong-color dispatches." },
      { img: "images/proof/hom-banner.png", title: "6-Sheet Automated Costing & Bambu Lab A1 Mini Payback", desc: "Locked grey formula cells away from blue owner inputs (Settings → ProductMaster → SalesTracker → Dashboard + ExpenseLog), catching 5 mismatch bugs." },
      { img: "images/proof/hom-quality-strip.png", title: "Pre-Dispatch Switch, Clasp & Pocket-Shake QA", desc: "Tested stem seating under rapid clicks, keyring pull tension, matte housing layer tolerance, and padded-mailer survival before packing." }
    ];
    function showHom(hIdx) {
      var m = HOM_MODS[hIdx];
      document.getElementById("homPanel").innerHTML =
        '<img src="' + m.img + '" alt="' + esc(m.title) + '" />' +
        '<div><p class="eb">Module 0' + (hIdx + 1) + '</p><h3 style="margin:8px 0;font:700 22px var(--display)">' + esc(m.title) + '</h3><p style="color:var(--ink2);margin:0">' + esc(m.desc) + "</p></div>";
      document.querySelectorAll("#homTabs .sw-tab").forEach(function (b, i) { b.classList.toggle("on", i === hIdx); });
    }
    showHom(0);
    document.querySelectorAll("#homTabs .sw-tab").forEach(function (b) {
      b.addEventListener("click", function () { showHom(parseInt(b.getAttribute("data-h"), 10)); });
    });
  }

  /* ========================================================================
     4. GRADES 6–10 GUIDES (NDA) — Cobalt Blue Summary + Pre-Press QA Simulator
     ======================================================================== */
  function renderNdaGuides() {
    var checks = (proj.howBuiltAndTested && proj.howBuiltAndTested.testCases || []).map(function (tc) {
      return { code: tc.code, title: tc.area, status: tc.status, open: false, line1: tc.scenario, line2: tc.expected };
    });

    root.innerHTML =
      chapBar([["c-start", "Summary"], ["c-sim", "Print QA sim"], ["c-roles", "Workflow"], ["c-qa", "Verify"]]) +
      '<section class="x-hero" id="c-start"><div class="w">' +
      '  <p class="eb"><b>Case 04</b> · Education NGO · 2026 · Under NDA</p>' +
      '  <h1 class="x-h1">8 print-ready <em>Grades 6–10</em> learning guides, delivered under NDA.</h1>' +
      ctaBar() +
      '  <dl class="tldr">' +
      '    <div><dt>Scope</dt><dd>Designed &amp; formatted <b>8 multi-grade student guides (Grades 6–10)</b>: 3 Marathi guides with custom chapter &amp; character illustrations + 5 English guides.</dd></div>' +
      '    <div><dt>Role</dt><dd>Freelance Visual Designer, Illustrator &amp; Print QA.</dd></div>' +
      '    <div><dt>NDA Boundary</dt><dd>Client name, partner organizations, curriculum content, and actual book pages are strictly withheld per signed Confidentiality &amp; IP Agreement.</dd></div>' +
      '    <div><dt>Impact</dt><dd><b>Zero formatting or pre-press errors</b> across 8 CMYK print-ready PDFs and 2–3 stakeholder feedback cycles.</dd></div>' +
      "  </dl>" +
      "</div></section>" +

      '<section class="sec" id="c-sim" style="border-top:0;padding-top:10px"><div class="w">' +
      '  <div class="sim-box">' +
      '    <div>' +
      '      <p class="eb"><b>Interactive check</b> · Pre-press &amp; bilingual QA</p>' +
      '      <h2 style="font-size:24px;margin:8px 0">Inspect the print QA workflow (zero NDA content).</h2>' +
      '      <p style="font-size:14.5px;color:var(--ink2);margin:0">Every guide went through typography, pagination, illustration consistency, and CMYK checks before handoff. Toggle a check below to preview the QA gate.</p>' +
      '      <div class="sim-btns">' +
      '        <button type="button" class="btn sm" id="qLang">Run Marathi &amp; English Glyph QA</button>' +
      '        <button type="button" class="btn sm" id="qCmyk">Verify CMYK + TOC Sync</button>' +
      '        <button type="button" class="btn sm" id="qReset">Reset</button>' +
      "      </div>" +
      "    </div>" +
      '    <div class="sim-board" id="simBoard"></div>' +
      "  </div>" +
      "</div></section>" +

      '<section class="sec" id="c-roles"><div class="w">' +
      '  <p class="eb"><b>Production workflow</b></p><h2>From approved template to print-ready CMYK.</h2>' +
      '  <ol class="steps">' +
      '    <li><b>01 · ILLUSTRATION SYSTEM</b>Created chapter-opening, transition, and supporting illustrations matched to the approved palette &amp; style across 3 Marathi guides.</li>' +
      '    <li><b>02 · BILINGUAL FORMATTING</b>Integrated Marathi and English content cleanly with balanced grids, headings, and zero clipped text.</li>' +
      '    <li><b>03 · ITERATIVE QA ROUNDS</b>Incorporated 2–3 structured feedback rounds from the editorial and design leads on schedule.</li>' +
      '    <li><b>04 · CLEAN NDA HANDOFF</b>Delivered print-ready CMYK PDFs, editable templates, and PNG illustration exports—while respecting full IP &amp; NDA terms.</li>' +
      "  </ol>" +
      "</div></section>" +

      '<section class="sec" id="c-qa"><div class="w">' + qaAccordion(checks, "Pre-press &amp; NDA delivery verification.", "<b>Verification</b> · Production QA") + "</div></section>" +
      nextFooter();

    var gates = [
      { label: "Grades 6–10 TOC & Page Numbers", state: "READY" },
      { label: "Marathi & English Typography", state: "READY" },
      { label: "CMYK Print PDF + PNG Assets", state: "READY" }
    ];
    function renderSim() {
      document.getElementById("simBoard").innerHTML =
        '<div class="sim-row hdr"><span>#</span><span>QA Gate</span><span style="text-align:right">Status</span></div>' +
        gates.map(function (g, i) {
          return '<div class="sim-row"><span>0' + (i + 1) + "</span><strong>" + g.label + "</strong><b>" + g.state + "</b></div>";
        }).join("");
    }
    renderSim();
    document.getElementById("qLang").addEventListener("click", function () {
      gates[0].state = "PASS";
      gates[1].state = "PASS";
      renderSim();
    });
    document.getElementById("qCmyk").addEventListener("click", function () {
      gates[2].state = "PASS";
      renderSim();
    });
    document.getElementById("qReset").addEventListener("click", function () {
      gates.forEach(function (g) { g.state = "READY"; });
      renderSim();
    });
  }

  /* Dispatch per project */
  if (proj.id === "sharehat") renderShareHat();
  else if (proj.id === "solar-cleaning-crm") renderSolarCrm();
  else if (proj.id === "hom-clickerx") renderHomClickerx();
  else renderNdaGuides();

  /* Wire common interactive controls (Video, QA accordions, Exhibits Lightbox, Harpreet Chapter Progress) */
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
      img.src = proj.character || "assets/characters/char-showing.webp";
      img.style.objectFit = "contain";
    });
  });

  root.querySelectorAll(".ex-card").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var i = parseInt(btn.getAttribute("data-proof-idx"), 10);
      var list = (proj.howBuiltAndTested && proj.howBuiltAndTested.proofItems) || [];
      if (list[i]) openLb(list[i], proj.title);
    });
  });

  /* Exact Harpreet chapter bar progress updater */
  var chapLinks = [].slice.call(document.querySelectorAll("#chaps .chap"));
  var secs = chapLinks.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });
  function updateChaps() {
    var y = window.scrollY + window.innerHeight * 0.32;
    for (var i = 0; i < chapLinks.length; i++) {
      var s = secs[i];
      if (!s) continue;
      var top = s.offsetTop;
      var nextTop = (secs[i + 1] ? secs[i + 1].offsetTop : document.body.scrollHeight);
      var p = Math.max(0, Math.min(1, (y - top) / Math.max(1, nextTop - top)));
      chapLinks[i].style.setProperty("--p", p.toFixed(3));
      chapLinks[i].classList.toggle("on", p > 0 && p < 1);
    }
  }
  window.addEventListener("scroll", updateChaps, { passive: true });
  window.addEventListener("resize", updateChaps);
  updateChaps();
})();
