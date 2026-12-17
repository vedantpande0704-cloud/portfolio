/* ==========================================================================
   PORTFOLIO DATA — PRODUCT ASSOCIATE · QA TESTER · MARKETING CASE STUDIES
   ========================================================================== */

window.PORTFOLIO_DATA = {
  qaShowcase: [
    {
      id: "sharehat-qa",
      tabLabel: "Web & Mobile QA (ShareHat)",
      emoji: "🎩",
      ticket: "QA-SUITE · SH-V3",
      severity: "CRITICAL FLOW",
      env: "iOS Safari · Android · Desktop",
      badge: "sharehat.in · 100+ Users · 24+ Bugs Fixed",
      character: "assets/characters/char-laptop.webp",
      issue:
        "V1 dropped pairing on tab switches & screen locks; QR timer ticks restarted the scanner; typos showed 'room full'; exit wiped unsaved files.",
      testApproach:
        "Tested mid-transfer internet drops, backgrounded mobile tabs, blocked cameras & iOS/Android pairs—observing 100+ real users across 3 versions.",
      outcome:
        "Fixed 24+ bugs (30s watchdog + resume, 8 clear errors, unsaved-file warning, 1-tap reconnect) and cut pairing from 4 clicks to 1.",
      projectId: "sharehat"
    },
    {
      id: "product-qa",
      tabLabel: "Product Ops & QA (House of Mesh)",
      emoji: "🧪",
      ticket: "QA-SUITE · HW-03",
      severity: "HARDWARE + EXCEL",
      env: "Hardware · 6-Sheet Excel",
      badge: "HOM CLICKERX · 51% Margin · 30 SKUs",
      character: "assets/characters/char-showing.webp",
      issue:
        "Fidget keychains risk loose switches/clasps while hidden filament, electricity, shipping & Meesho fees erode 3D-print margins.",
      testApproach:
        "Ran switch snap-fit, clasp pull & drop QA, built a 6-sheet Excel ROI/costing engine (90-day payback), and audited 17 orders (19 items).",
      outcome:
        "Shipped 30 SKUs cleanly, proved 70% keychain vs 24% planter margins (51% blended), and enforced expense-proof verification.",
      projectId: "hom-clickerx"
    },
    {
      id: "ops-funnel",
      tabLabel: "SMB CRM & Ops (Vikram Solar)",
      emoji: "☀️",
      ticket: "PM-OPS · CRM-02",
      severity: "LIVE DAILY OPS",
      env: "Mobile Web · solar.e204.store",
      badge: "Vikram Solar CRM · 100% Cost Recovered",
      character: "assets/characters/char-reading.webp",
      issue:
        "A two-partner solar cleaning team tracked 30-day wash cycles, unpaid bills, and 50/50 loan splits manually—risking missed follow-ups and miscounted totals.",
      testApproach:
        "Built right-sized internal CRM workflows, tracked 18 change-log issues during live team use, and audited balances, deleted records, and QR payment states.",
      outcome:
        "Fixed 14 of 18 logged issues (and caught open cross-screen count mismatches), eliminated SaaS/SMS costs, and recovered 100% of equipment costs.",
      projectId: "solar-cleaning-crm"
    }
  ],

  projects: [
    {
      id: "sharehat",
      ticketId: "SH-V3",
      filterGroup: "product",
      category: "Flagship Product · P2P & QA",
      categoryEmoji: "🎩",
      barColor: "var(--purple)",
      character: "assets/characters/char-laptop.webp",
      characterAlt: "Vedant building and testing ShareHat",
      title: "ShareHat (sharehat.in)",
      tagline: "Send text & files between any two devices—no app, no login, nothing stored. Tested with 100+ users.",
      role: "Product Creator · UX & QA Lead",
      timeline: "V1 → V3 (Live)",
      statusLabel: "LIVE · sharehat.in",
      releaseStatus: { state: "Operational", version: "v3.0", detail: "sharehat.in live · 0 server storage" },
      testEnvs: ["iOS Safari", "Android Chrome", "Desktop Web", "Chrome Side Panel", "Strict Wi-Fi (TURN)"],
      tags: ["100+ Users Tested", "24+ Bugs Fixed", "3 UI Versions", "4 → 1 Clicks"],
      liveUrl: "https://sharehat.in",
      liveLabel: "Open sharehat.in",
      reportPdf: "assets/ShareHat-Product-Report.pdf",
      reportLabel: "Read Full 12-Slide Report (PDF)",
      previewImage: "images/proof/sharehat-hero.webp",
      heroVideo: "vedioofsharehat.mp4",
      metrics: [
        { value: "LIVE", label: "sharehat.in" },
        { value: "3", label: "Product Versions" },
        { value: "100+", label: "Real Users Tested" },
        { value: "24+", label: "Bugs Caught & Fixed" },
        { value: "4 → 1", label: "Clicks to Connect" }
      ],
      whatIsIt:
        "ShareHat (sharehat.in) is a live, direct device-to-device (peer-to-peer) text and file sharing web app + Chrome Side Panel extension. Anyone can pair Android, iOS, or laptop browsers in seconds using a 6-character code or QR—with zero app install, zero login, and zero cloud storage.",
      whyBuilt:
        "After a Trojan scare from a random download, I stopped trusting devices and stopped logging into browser accounts on shared PCs (like cyber cafes or friend's laptops). Moving text and files without logging into email or giving out a phone number became painful—so I built ShareHat around a 'hats off' promise: share openly, hide nothing, store nothing.",
      evolution: [
        {
          aspect: "Layout & Flow",
          v1: "3 columns + 'Coming Soon' clutter",
          v2: "Cleaner UI + 3-card mobile view",
          v3: "Connect first, auto-switch to chat on pairing"
        },
        {
          aspect: "Reconnect",
          v1: "Pairing lost on tab switch / refresh",
          v2: "Faster, still required QR re-scan",
          v3: "1-tap 'Remember this device' + auto-resume"
        },
        {
          aspect: "Exit Safety",
          v1: "Chat & files lost silently",
          v2: "Chat & files lost silently",
          v3: "In-app warning listing unsaved received files"
        },
        {
          aspect: "Guidance & Errors",
          v1: "Only 'peer left' / 'room full'",
          v2: "Empty states & setup guides",
          v3: "8 clear errors, typo auto-fix, Hindi mode"
        },
        {
          aspect: "Device Identity",
          v1: "Plain, no device names",
          v2: "ShareHat brand & colors",
          v3: "Hat Squad clay avatars & fun device names"
        }
      ],
      howBuiltAndTested: {
        summary:
          "Evolved across 3 full UI versions by testing solo under failure conditions (internet drops, screen lock, blocked cameras) and observing 100+ real users across Android, iOS, and desktop browsers—cutting pairing friction from 4 clicks to 1 and fixing 24+ real bugs.",
        steps: [
          {
            title: "V1 ClipBoard → Organic Validation",
            detail: "Used daily for 10–15 days and adopted by a real office team with zero onboarding, exposing fragile tab-switch drops and dead-end errors."
          },
          {
            title: "V2 ShareHat → Mobile & Extension",
            detail: "Rebranded around 'hats off', removed Coming Soon clutter, launched Chrome Side Panel drag-drop, and queued early pre-connect messages."
          },
          {
            title: "V3 sharehat.in → Reliability & Scale",
            detail: "Locked QR camera lifecycle across timer ticks, added 30s connection watchdog, 1-tap remembered devices, group rooms (up to 5), and safe exit warnings."
          }
        ],
        testCases: [
          {
            code: "TC-01",
            area: "Internet Cut Mid-Transfer",
            scenario: "Network drops while sending a large file between phone and laptop",
            expected: "Added 30s connection watchdog with 'Try again' recovery; interrupted transfers pause visibly and resume from checkpoint on reconnect.",
            status: "FIXED & PASS"
          },
          {
            code: "TC-02",
            area: "App Background / Screen Off",
            scenario: "Mobile browser pauses WebRTC tab when user locks screen or switches apps",
            expected: "Added page visibility detection to auto-reconnect on return and trigger background alerts for incoming items.",
            status: "FIXED & PASS"
          },
          {
            code: "TC-03",
            area: "QR Timer Tick & Page Refresh",
            scenario: "QR scanner restarted every second on room countdown tick; refresh forced full re-pairing",
            expected: "Locked camera lifecycle across timer ticks and shipped 'Remember this device' for 1-tap reconnection.",
            status: "FIXED & PASS"
          },
          {
            code: "TC-04",
            area: "Room Exit Data Loss",
            scenario: "User taps End Session while received files are still unsaved in browser memory",
            expected: "Replaced browser popups with an in-app warning listing every unsaved received file before closing.",
            status: "FIXED & PASS"
          },
          {
            code: "TC-05",
            area: "Code Typos & Generic Errors",
            scenario: "User types a 1-character typo in the 6-digit pairing code",
            expected: "Added typo auto-correction and replaced generic 'room full' popups with 8 clear, actionable error messages.",
            status: "FIXED & PASS"
          },
          {
            code: "TC-06",
            area: "Camera Permission Blocked",
            scenario: "User denies camera permission when opening QR scanner",
            expected: "Shows clear 'Camera access is off' state with a 1-tap 'Type the code instead' fallback.",
            status: "FIXED & PASS"
          },
          {
            code: "TC-07",
            area: "Android / iOS / Strict Wi-Fi",
            scenario: "Cross-OS pairing across Safari iOS, Android Chrome, and restricted college/office Wi-Fi",
            expected: "Fixed iPhone tap haptics, keyboard covering bottom bar, unsafe inline SVG/HTML downloads, and added multi-port TURN relays.",
            status: "FIXED & PASS"
          }
        ],
        proofTitle: "Product Evolution & Visual Proof (From 12-Slide Report)",
        proofItems: [
          {
            label: "V3 Live Product — Desktop & Mobile",
            caption: "Connect-first UI with 6-character code, QR pairing, and encrypted live file chat.",
            badge: "V3 · sharehat.in",
            image: "images/proof/sharehat-hero.webp"
          },
          {
            label: "V1 ClipBoard (First Build)",
            caption: "Initial 3-column prototype that proved 6-digit + QR zero-login demand.",
            badge: "Version 1",
            image: "images/proof/sharehat-v1.webp"
          },
          {
            label: "V2 ShareHat Redesign",
            caption: "Cleaner ShareHat layout with 'Waiting for peer' guides and queued messages.",
            badge: "Version 2",
            image: "images/proof/sharehat-v2.png"
          },
          {
            label: "V3 Connect Flow & Hat Squad",
            caption: "1-click pairing with group rooms (up to 5), Hindi mode, and Chrome Side Panel.",
            badge: "4 → 1 Clicks",
            image: "images/proof/sharehat-v3-connect.png"
          },
          {
            label: "V3 Remember This Device",
            caption: "1-tap reconnect banner ('Remember Peach Pip?') eliminating repeat QR scans.",
            badge: "1-Tap Reconnect",
            image: "images/proof/sharehat-v3-chat.png"
          },
          {
            label: "Mobile File Save & Safe Exit",
            caption: "Clean mobile chat & file tabs warning users before unsaved items disappear.",
            badge: "Mobile QA",
            image: "images/proof/sharehat-v3-mobile.png"
          }
        ]
      },
      howItHelps: [
        "Removes login and privacy barriers on friend's laptops, cyber cafes, and restricted office PCs.",
        "Proved real-world product-market traction: 100+ users tested, daily adoption, and an office team using it without onboarding.",
        "Kept core sharing 100% free (explicitly rejected subscription logins that would break the 5-second zero-login promise).",
        "Next roadmap: Chrome Web Store 1-click launch + Offline Android hotspot app for zero-internet sharing."
      ],
      pmDecision: {
        title: "PM Trade-Off: Keeping Core Sharing 100% Free",
        idea: "Monetize via subscription add-ons (file converters, text polish, tone helpers).",
        problem: "Subscriptions require user accounts—breaking ShareHat's 5-second, zero-login promise.",
        decision: "Dropped subscription gates; kept core sharing 100% free and explored non-intrusive ads that never block pairing."
      },
      bugLog: [
        {
          id: "SH-01",
          severity: "Critical",
          env: "Mobile / QR",
          title: "QR scanner restarted every second on room timer tick",
          fix: "Locked camera lifecycle across countdown ticks for steady scanning.",
          status: "FIXED"
        },
        {
          id: "SH-02",
          severity: "Critical",
          env: "WebRTC / Network",
          title: "Mid-transfer internet cut dropped large file progress permanently",
          fix: "Added 30s connection watchdog + pause/resume from checkpoint.",
          status: "FIXED"
        },
        {
          id: "SH-03",
          severity: "High",
          env: "Session Exit",
          title: "Received files wiped silently if host/peer ended room early",
          fix: "Added in-app warning listing every unsaved received file before exit.",
          status: "FIXED"
        },
        {
          id: "SH-04",
          severity: "High",
          env: "Pairing Input",
          title: "Code typos showed misleading generic 'room full' popup",
          fix: "Added typo auto-correction and 8 clear, actionable error messages.",
          status: "FIXED"
        },
        {
          id: "SH-05",
          severity: "Medium",
          env: "iOS Safari / Wi-Fi",
          title: "iPhone keyboard covered bottom bar & strict college Wi-Fi blocked peers",
          fix: "Fixed mobile keyboard viewport, tap haptics, and multi-port TURN relays.",
          status: "FIXED"
        }
      ],
      roadmap: {
        shipped: [
          { ver: "v1.0", text: "ClipBoard: Zero-login 6-digit + QR transfer (daily & office adoption)" },
          { ver: "v2.0", text: "ShareHat: Mobile 3-card view, Chrome Side Panel, queued messages" },
          { ver: "v3.0", text: "sharehat.in: 1-tap Remember Device, safe exit, group rooms (5), Hindi" }
        ],
        next: [
          { ver: "Next", text: "Chrome Web Store launch — replace manual ZIP install with 1-click setup" },
          { ver: "Next", text: "Offline Android app (Local Wi-Fi / Hotspot) — zero-internet sharing" }
        ]
      }
    },
    {
      id: "solar-cleaning-crm",
      ticketId: "CRM-02",
      filterGroup: "product",
      category: "SMB CRM · Product & QA",
      categoryEmoji: "☀️",
      barColor: "var(--blue)",
      character: "assets/characters/char-reading.webp",
      characterAlt: "Vedant designing Vikram Solar Cleaning CRM",
      title: "Vikram Solar Cleaning CRM",
      tagline: "Right-sized internal CRM for a two-partner solar cleaning firm—30-day cycles, WhatsApp links, UPI QR billing & 50/50 splits.",
      role: "Product Builder & QA Tester",
      timeline: "2025 – 2026 (Live Daily Pilot)",
      statusLabel: "LIVE · solar.e204.store",
      releaseStatus: { state: "Live Daily Use", version: "solar.e204.store", detail: "5 customers · 100% equipment recovered" },
      testEnvs: ["Desktop & Mobile Web", "Marathi / Hindi Toggle", "UPI QR & PDF Receipts", "Change-Log QA"],
      tags: ["100% Equipment Recovered", "14 / 18 Bugs Fixed", "30-Day Cycle CRM", "UPI QR & WhatsApp"],
      liveUrl: "https://solar.e204.store",
      liveLabel: "Open solar.e204.store",
      reportPdf: "Vikram SOLAR Cleaning (1).pdf",
      reportLabel: "Read 11-Slide Case Study (PDF)",
      reportPpt: "vikramsoalrcleanng.pptx",
      reportPptLabel: "Download Slides (PPTX)",
      previewImage: "logovikram.webp",
      metrics: [
        { value: "5", label: "Active Customers" },
        { value: "₹5,900", label: "Collected This Month" },
        { value: "₹6,500", label: "Collected All Time" },
        { value: "100%", label: "Equipment Cost Recovered" },
        { value: "14 / 18", label: "Bugs Fixed (Track Log)" }
      ],
      whatIsIt:
        "Vikram Solar Cleaning CRM is custom, right-sized internal software built for an unregistered two-partner solar-panel cleaning business in Khamgaon. It replaces scattered paper/chat tracking with a unified hub covering customer directories, automated 30-day wash reminders, one-tap WhatsApp deep links, dynamic exact-amount UPI QR collection, numbered receipts (SC-0001+), daily income/expense ledgers, 50/50 partner equipment loan splits, and an immutable change log.",
      whyBuilt:
        "Commercial CRMs and paid SMS automation cost too much for a two-partner local team on a tight budget, yet customers need repeat panel cleanings every 30 days. The goal was zero unnecessary complexity—no customer login, no subscription overhead—just simple manual entry for the team with Marathi/Hindi support.",
      howBuiltAndTested: {
        summary:
          "Built iteratively around real partner needs and tested in live daily work—tracking 18 real issues from the team's change log (14 fixed, 1 in progress, 3 open/planned) while ensuring every payment, customer total, and loan split reconciled accurately.",
        steps: [
          {
            title: "30-Day Reminders & One-Tap WhatsApp",
            detail: "Built due/overdue tracking on a 30-day cycle with instant WhatsApp links for reminders, appointment confirmations, payment requests, and PDF/chat receipts."
          },
          {
            title: "Exact-Amount UPI QR & Numbered Receipts",
            detail: "Encoded exact bill amounts into payment QRs, added 'Collect later' credit handling, enforced verify-before-receipt to avoid false logs, and issued SC-0001+ IDs."
          },
          {
            title: "Daily Balance Sheet & 50/50 Loan Splits",
            detail: "Tracked daily net earnings, expenses with a historical month picker, equal partner access, full data export, and half-and-half equipment loan repayment."
          }
        ],
        testCases: [
          {
            code: "TC-01",
            area: "Deleted Customer Accounting",
            scenario: "Deleting a customer record that already had historical payment entries",
            expected: "Deleted customer records are cleanly excluded so payment totals stay accurate without ghost amounts.",
            status: "FIXED & PASS"
          },
          {
            code: "TC-02",
            area: "Unpaid Bills & Collect Later",
            scenario: "Logging a 'Collect later' job with an empty payment date and checking customer outstanding balance",
            expected: "Required dates always record cleanly and unpaid entries reflect in customer balances with zero double counting.",
            status: "FIXED & PASS"
          },
          {
            code: "TC-03",
            area: "Scheduled Bookings vs 30-Day Cycle",
            scenario: "Booking an out-of-cycle appointment before the automatic 30-day reminder triggers",
            expected: "Added a dedicated Scheduled tab prioritizing booked visits alongside 1-tap Mark Done.",
            status: "FIXED & PASS"
          },
          {
            code: "TC-04",
            area: "Direct Payment History Sync",
            scenario: "Collecting payment directly on-site without a pre-booked job entry",
            expected: "Automatically generates a completed cleaning record and schedules the next 30-day due date.",
            status: "FIXED & PASS"
          },
          {
            code: "TC-05",
            area: "UPI QR Verify-Before-Receipt",
            scenario: "Generating a dynamic exact-amount UPI QR for a customer without external webhook confirmation",
            expected: "Requires partner confirmation check before generating the numbered SC receipt so unreceived payments aren't logged.",
            status: "FIXED & PASS"
          },
          {
            code: "TC-06",
            area: "Page Transition Feedback",
            scenario: "Navigating across tabs under repeated data checks in field mobile conditions",
            expected: "Eliminated redundant checks and added a top progress bar + loading skeletons for responsive feedback.",
            status: "FIXED & PASS"
          }
        ],
        proofTitle: "Live Product Screens & QA Evidence (From Case Study Deck)",
        proofItems: [
          {
            label: "Overview Dashboard & Investment Recovery",
            caption: "Shows active customers (5), monthly revenue (₹5,900), cleanings due, and 100% equipment cost recovery.",
            badge: "Overview UI",
            image: "images/proof/solar-overview.webp"
          },
          {
            label: "Customer Directory & Profile Cards",
            caption: "Tracks system size (kW), last cleaned date, next due date, outstanding balance, and partner in charge.",
            badge: "Customers",
            image: "images/proof/solar-customers.png"
          },
          {
            label: "30-Day Reminders & Scheduled Tab",
            caption: "Filters upcoming, scheduled, due-soon, and overdue cleanings with one-tap WhatsApp reminders.",
            badge: "30-Day Cycle",
            image: "images/proof/solar-reminders.png"
          },
          {
            label: "Collect Payment & Exact-Amount QR",
            caption: "Supports UPI/Cash or 'Collect later', encodes exact rupee amount in QR, and verifies before receipt.",
            badge: "Billing Flow",
            image: "images/proof/solar-collect.png"
          },
          {
            label: "Payment History & Numbered Receipts",
            caption: "Issues SC-0001+ receipts with CSV/data export, All/Received/Pending filters, and UPI setup.",
            badge: "Receipts SC-0001+",
            image: "images/proof/solar-payments.png"
          },
          {
            label: "Daily Balance Sheet & Expenses Ledger",
            caption: "Tracks cleaner liquid, petrol, and operating costs (₹6,079 logged) with month-picker history.",
            badge: "Accounts",
            image: "images/proof/solar-expenses.png"
          },
          {
            label: "50/50 Partner Equipment & Loan Splits",
            caption: "Tracks borrowed setup costs split 50/50 between both partners (₹0 remaining debt).",
            badge: "50/50 Split",
            image: "images/proof/solar-loans.png"
          }
        ]
      },
      bugLog: [
        {
          id: "VS-01",
          severity: "Critical",
          env: "Totals / Deletion",
          title: "Deleted customers still counted in revenue totals",
          fix: "Deleting a customer now removes associated records so totals ignore deleted accounts.",
          status: "FIXED"
        },
        {
          id: "VS-02",
          severity: "Critical",
          env: "Billing / Balances",
          title: "Unpaid bills missing from customer balance & 'Collect later' failed to save",
          fix: "Included unpaid payments without double counting and ensured required dates always record.",
          status: "FIXED"
        },
        {
          id: "VS-03",
          severity: "High",
          env: "Scheduling",
          title: "Booked cleanings missing from Reminders & direct payments left no service history",
          fix: "Added a Scheduled tab prioritizing booked visits; direct payments now auto-create completed job + next due date.",
          status: "FIXED"
        },
        {
          id: "VS-04",
          severity: "Medium",
          env: "Overview vs Payments",
          title: "Overview and Payments screens showed different payment counts (4 vs 5) for ₹5,900",
          fix: "Identified scope mismatch (all records vs this month's received); unified counting logic planned next.",
          status: "OPEN"
        },
        {
          id: "VS-05",
          severity: "Medium",
          env: "Localization",
          title: "Marathi / Hindi language toggle updates forms and mobile menu but not all screens yet",
          fix: "Rolling out remaining screen translations progressively across tabs.",
          status: "IN PROGRESS"
        }
      ],
      pmDecision: {
        title: "PM Trade-Off: Internal Tool + WhatsApp Links Over Heavy SaaS",
        idea: "Build customer logins, automated SMS reminders, and an overcrowded Accounts settlement widget.",
        problem: "Customer accounts add friction, SMS APIs cost recurring budget, and extra Accounts cards cluttered mobile screens.",
        decision: "Kept it internal-only with 1-tap WhatsApp links, exact-amount QR + manual verify step, and trimmed the crowded settlement card for clarity."
      },
      howItHelps: [
        "Recovered 100% of setup & equipment costs cleanly with ₹6,500 all-time collections and ₹0 pending payments.",
        "Eliminates recurring SaaS or SMS fees through 1-tap WhatsApp deep links and client-side exact-amount UPI QR codes.",
        "Keeps 50/50 partnership finances transparent with an immutable change log, daily balance sheet, and equal partner access."
      ],
      roadmap: {
        shipped: [
          { ver: "Shipped", text: "30-day cycle reminders, Scheduled tab, WhatsApp deep links & SC-0001+ receipts" },
          { ver: "Shipped", text: "Month picker statements, full data export, immutable change log & 50/50 loan splits" }
        ],
        next: [
          { ver: "Open", text: "Unify Overview vs Payments record counting logic (4 vs 5 discrepancy)" },
          { ver: "In Progress", text: "Finish Marathi & Hindi translation coverage across remaining screens" }
        ]
      }
    },
    {
      id: "hom-clickerx",
      ticketId: "HW-03",
      filterGroup: "product",
      category: "Product Ops · Excel & QA",
      categoryEmoji: "📦",
      barColor: "var(--yellow)",
      character: "assets/characters/char-showing.webp",
      characterAlt: "Vedant presenting House of Mesh & HOM CLICKERX",
      title: "HOM CLICKERX (House of Mesh)",
      tagline: "3D-printed clicker keychains, planters & vases—30-SKU catalog, 6-sheet Excel costing/ROI system & 51% tracked margin.",
      role: "Product Ops, Costing Systems & QA",
      timeline: "2026 (Apr – Jun Pilot)",
      statusLabel: "Tracked Pilot · 51% Overall Margin",
      releaseStatus: { state: "17 Orders · 19 Items", version: "51% Margin", detail: "30 SKUs · 6-sheet Excel engine" },
      testEnvs: ["Hardware Fit QA", "6-Sheet Excel Engine", "Meesho & WhatsApp Catalog"],
      tags: ["70% Clicker Margin", "6-Sheet Excel ROI", "30 SKUs", "Hardware QA"],
      liveUrl: "",
      liveLabel: "",
      reportPdf: "HOUSE OF MESH (2).pdf",
      reportLabel: "Read 7-Slide Case Study (PDF)",
      reportPpt: "HOUSE OF MESH.pptx",
      reportPptLabel: "Download Deck (PPTX)",
      extraDocs: [
        { label: "📘 Tap-to-Order Catalog (36 Links PDF)", url: "House Of Mesh.pdf" },
        { label: "📈 6-Sheet Automation Workbook (XLSX)", url: "HouseOfMesh_Automation_v2.xlsx", download: true }
      ],
      previewImage: "images/proof/hom-cover.webp",
      metrics: [
        { value: "17", label: "Orders Tracked (Apr–Jun)" },
        { value: "19", label: "Items Sold · 4 Categories" },
        { value: "51%", label: "Overall Gross Margin" },
        { value: "70%", label: "Clicker Keychain Margin" },
        { value: "30 SKUs", label: "Catalog (HOMCK001–030)" }
      ],
      whatIsIt:
        "House of Mesh (HOM CLICKERX) spans two connected pieces I built for a new 3D-printed clicker & decor brand with zero existing software: (1) an 8-page tap-to-order PDF catalog (30 products, 36 tap-to-order links opening pre-filled WhatsApp order codes like HOMCK001), and (2) a 6-sheet Excel tracker costing 35 products and automating sales, expenses, and machine payback.",
      whyBuilt:
        "Orders previously relied on slow back-and-forth chat with wrong-product mistakes, while costs, sales, and profit weren't tracked in one place. My scope was to reduce customer ordering friction to 1 tap and make margins measurable from the start.",
      howBuiltAndTested: {
        summary:
          "Connected 36 tap-to-order PDF links to a 6-sheet Excel tracker (Settings → ProductMaster → SalesTracker → Dashboard + ExpenseLog), tracked 17 orders (19 items, 51% overall margin), and audited my own formulas to uncover 5 real bugs.",
        steps: [
          {
            title: "36-Link Tap-to-Order PDF Catalog",
            detail: "Designed 30 priced product cards (HOMCK001–030); tapping any product opens WhatsApp pre-filled with 'Hi, I want to order Product Code: ...' to stop wrong-product typos."
          },
          {
            title: "6-Sheet Excel Costing & Audit Engine",
            detail: "Protected grey formula cells from blue owner inputs across 35 costed products (material, print time, labour, packaging), auto-filling SalesTracker via code lookup."
          },
          {
            title: "Self-Audit & Margin Discovery (Apr–Jun 2026)",
            detail: "Audited live tracker entries (17 orders, 19 items): caught 5 formula/code mismatches and proved Clicker keychains hit 70% margin vs Planter pots at 24%."
          }
        ],
        testCases: [
          {
            code: "TC-01",
            area: "Switch & Keycap Seating",
            scenario: "Rapid multi-angle thumb presses and pocket shake simulation",
            expected: "Keycap stays locked on stem with crisp, consistent mechanical return.",
            status: "PASS"
          },
          {
            code: "TC-02",
            area: "Keyring Clasp Retention",
            scenario: "Sustained pull load on chain link and 3D-printed housing loop",
            expected: "No housing crack, loop opening, or detachment under everyday carry tension.",
            status: "PASS"
          },
          {
            code: "TC-03",
            area: "Settings Cascade & INDEX/MATCH",
            scenario: "Updating filament price/gram or Meesho fee % in Settings and logging an order code in SalesTracker",
            expected: "ProductMaster mfg cost, margin %, and 5% machine recovery recalculate automatically across every order.",
            status: "PASS"
          },
          {
            code: "TC-04",
            area: "Expense Proof & Audit Gate",
            scenario: "Entering a filament/spare expense without setting Physical Receipt Filed or Manager Verified to Yes",
            expected: "Dashboard KPI immediately flags an Unverified Expense warning until Drive proof and sign-off are logged.",
            status: "PASS"
          }
        ],
        proofTitle: "Product Catalog, Margin Analytics & Quality Proof",
        proofItems: [
          {
            label: "House of Mesh Catalog Cover",
            caption: "Brand system covering HOM CLICKERX, Lamps & Keychains with 3-step WhatsApp ordering.",
            badge: "Catalog · 8 Pages",
            image: "images/proof/hom-cover.webp"
          },
          {
            label: "SKU HOMCK002 — Cute Dubu Clicker",
            caption: "3D-printed mechanical switch keychain with pricing card & WhatsApp code trigger.",
            badge: "70% Margin SKU",
            image: "images/proof/hom-sku-dubu.png"
          },
          {
            label: "SKU HOMCK003 — Heart Macaron Clicker",
            caption: "One of 30 themed tactile clicker designs (HOMCK001–HOMCK030) in the retail catalog.",
            badge: "HOMCK003",
            image: "images/proof/hom-sku-macaron.png"
          },
          {
            label: "HOM Catalog Header & WhatsApp CTA",
            caption: "Tap-image ordering banner built to reduce D2C inquiry friction.",
            badge: "Ordering UX",
            image: "images/proof/hom-banner.png"
          },
          {
            label: "Build & Packaging Value Pillars",
            caption: "Highlights tactile click feel, durable 3D-printed build, careful packing, and WhatsApp support.",
            badge: "Quality Standards",
            image: "images/proof/hom-quality-strip.png"
          }
        ]
      },
      bugLog: [
        {
          id: "HOM-01",
          severity: "Critical",
          env: "Catalog ↔ Tracker",
          title: "Catalogue codes (HOMCK001–030) differed from tracker codes (HOMCK201–234)",
          fix: "WhatsApp order codes wouldn't match SalesTracker lookups; planned single unified code list everywhere.",
          status: "FOUND · V2 FIX"
        },
        {
          id: "HOM-02",
          severity: "High",
          env: "Dashboard KPIs",
          title: "'Orders processed' showed 200 blank/formula rows instead of 19 real items",
          fix: "Inflated denominator crushed average profit per order; updating formula to count filled rows only.",
          status: "FOUND · V2 FIX"
        },
        {
          id: "HOM-03",
          severity: "High",
          env: "P&L / Machine ROI",
          title: "Expenses shown separately without deducting from profit + 5% recovery couldn't hit 90-day target",
          fix: "Show net profit after expenses and switch to a higher recovery share or total-profit payback model.",
          status: "FOUND · V2 FIX"
        },
        {
          id: "HOM-04",
          severity: "Medium",
          env: "ProductMaster",
          title: "Empty placeholder product rows displayed a false ₹18 loss",
          fix: "Cluttered active costing list; hide/blank rows with no product data entered.",
          status: "FOUND · V2 FIX"
        }
      ],
      pmDecision: {
        title: "Margin Audit: Clicker Keychains (70%) vs Planter Pots (24%)",
        idea: "Push highest-volume items equally across the 3D-printed storefront.",
        problem: "Tracking 17 orders (19 items) showed Planter pots led unit volume (7 sold) at only 24% margin, whereas Clicker keychains (6 sold) held a 70% margin (51% blended across 4 categories).",
        decision: "Positioned Clicker keychains as the core margin anchor and flagged planter pot pricing & filament/print cost for immediate repricing."
      },
      howItHelps: [
        "Replaced vague chat ordering with 36 tap-to-order WhatsApp links across 30 SKUs, eliminating wrong-product mistakes.",
        "Quantified 51% blended margin across 17 orders (19 items: 6 keychains @ 70%, 5 vases @ 43%, 7 planter pots @ 24%, 1 custom @ 80%).",
        "Exposed 5 real calculation & SKU-sync bugs through self-testing before scaling order volume."
      ],
      roadmap: {
        shipped: [
          { ver: "V1", text: "Tap-to-order 30-SKU WhatsApp catalog (36 links) + 35-product Excel costing system" },
          { ver: "Audit", text: "Analyzed 17 live orders (51% margin) & caught 5 catalog/formula gaps via self-audit" }
        ],
        next: [
          { ver: "V2", text: "Unify HOMCK codes across PDF & Excel, add stock count, order status & channel attribution tags" }
        ]
      }
    },
    {
      id: "edu-guides-nda",
      ticketId: "NDA-04",
      filterGroup: "digital",
      category: "Curriculum Design · Print QA",
      categoryEmoji: "📘",
      barColor: "var(--blue)",
      character: "assets/characters/char-reading.webp",
      characterAlt: "Vedant reviewing bilingual curriculum guides",
      title: "Grades 6–10 Learning Guides (NDA)",
      tagline: "Illustration, Marathi & English formatting, and CMYK print QA for 8 multi-grade guides under NDA.",
      role: "Freelance Designer & Illustrator",
      timeline: "2026 (Under NDA)",
      statusLabel: "Delivered · Under NDA",
      tags: ["Print QA", "Illustration", "Marathi & English", "CMYK Layout"],
      liveUrl: "",
      liveLabel: "Protected under NDA",
      previewImage: "",
      whatIsIt:
        "Freelance production of 8 multi-grade student learning guides (Grades 6–10) for an education NGO: 3 Marathi guides with custom chapter and character illustrations, plus 5 English guides formatted for print-ready CMYK delivery.",
      whyBuilt:
        "Multi-grade educational workbooks require strict visual consistency across chapters, accurate bilingual typography (Marathi & English), and error-free pre-press alignment so teachers and students can use them smoothly in print.",
      howBuiltAndTested: {
        summary:
          "Executed end-to-end visual design, illustration consistency, and multi-round stakeholder QA across all 8 guides. Client identity, partner details, and final pages remain confidential under a signed NDA.",
        steps: [
          {
            title: "Custom Illustration & Visual Language",
            detail: "Created consistent chapter-opening, transition, and supporting illustrations matched to approved brand palettes across 3 Marathi guides."
          },
          {
            title: "Bilingual Layout & Pre-Press QA",
            detail: "Formatted Marathi and English typography, synchronized tables of contents and page numbers, and exported print-ready CMYK PDFs across 2–3 review cycles."
          }
        ],
        testCases: [
          {
            code: "QA-01",
            area: "Marathi & English Typography Sync",
            scenario: "Integrating updated chapters, headings, and page numbers across Grades 6–10",
            expected: "Zero clipped glyphs, consistent grid spacing, and exact TOC-to-page alignment.",
            status: "PASS"
          },
          {
            code: "QA-02",
            area: "CMYK Print-Ready Export Check",
            scenario: "Preparing final production PDFs and individual PNG illustration assets",
            expected: "All 8 guides pass color-mode, margin, and visual consistency checks before sign-off.",
            status: "PASS"
          }
        ],
        proofTitle: "NDA Scope Summary",
        proofItems: [
          {
            label: "Protected Under Signed NDA",
            caption: "Per Confidentiality & IP terms, client identity, internal partners, and book pages are withheld; only process & QA scope is shown.",
            badge: "NDA Compliant",
            image: "assets/characters/char-reading.webp"
          }
        ]
      },
      howItHelps: [
        "Delivered 8 consistent, print-ready educational guides across Grades 6–10 within tight revision windows.",
        "Demonstrates structured pre-press QA, bilingual formatting accuracy, and strict respect for client IP & NDA boundaries."
      ]
    }
  ],

  journey: [
    {
      id: "sharehat-launch",
      category: "campus",
      categoryLabel: "Product & QA",
      year: "2025–26",
      emoji: "🎩",
      badge: "SH-V3",
      character: "assets/characters/char-laptop.webp",
      title: "ShareHat (sharehat.in) · 100+ Users",
      caption: "Built & QA-tested across 3 versions (ClipBoard → ShareHat → sharehat.in), fixing 24+ bugs and cutting pairing to 1 click.",
      image: "images/proof/sharehat-hero.webp",
      accent: "var(--purple)"
    },
    {
      id: "biznova-fest",
      category: "fest",
      categoryLabel: "Fest & Leadership",
      year: "2025",
      emoji: "🎪",
      badge: "150+ PAX",
      character: "assets/characters/char-walking.webp",
      title: "Directing BIZNOVA Fest",
      caption: "Led a 20-member team, signed MoU with StockGro, and launched Stock Market Simulation & B-Plan competitions.",
      image: "biznovaevent.webp",
      accent: "var(--green)"
    },
    {
      id: "student-of-year",
      category: "awards",
      categoryLabel: "Awards & Wins",
      year: "2025",
      emoji: "🏆",
      badge: "RANK #1",
      character: "assets/characters/char-showing.webp",
      title: "Student of the Year",
      caption: "Ranked 1st across BBA, BCA & MCA at Saraswati College after a three-stage selection process.",
      image: "studentoftheyear.webp",
      accent: "var(--blue)"
    },
    {
      id: "iitb-illuminate",
      category: "fest",
      categoryLabel: "Fest & Leadership",
      year: "2024",
      emoji: "💡",
      badge: "₹52K · ₹0 CAC",
      character: "assets/characters/char-coffee.webp",
      title: "IIT Bombay — Illuminate",
      caption: "Team Lead: drove 81 paid registrations and raised ₹52,000 with zero marketing spend.",
      image: "illuminate.webp",
      accent: "var(--orange)"
    },
    {
      id: "nextgen-expo",
      category: "awards",
      categoryLabel: "Awards & Wins",
      year: "2023",
      emoji: "🥇",
      badge: "1ST / 34",
      character: "assets/characters/char-showing.webp",
      title: "NextgenExpo — 1st Place",
      caption: "Won 1st place among 34 competing teams at the national-level business plan competition.",
      image: "nextgenexpo.webp",
      accent: "var(--teal)"
    },
    {
      id: "ijfmr-paper",
      category: "awards",
      categoryLabel: "Research",
      year: "2024",
      emoji: "📄",
      badge: "IJFMR",
      title: "Published in IJFMR",
      caption: "Solo author: AR in retail marketing (Vol. 6, Issue 5). Explores customer experience, personalization & lower returns.",
      image: "",
      accent: "var(--yellow)",
      links: [
        { label: "🔗 IJFMR ↗", url: "https://www.ijfmr.com/research-paper.php?id=27026" },
        { label: "📄 PDF", url: "researchpaper.pdf" }
      ]
    }
  ]
};
