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
      character: "assets/characters/char-laptop.png",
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
      tabLabel: "Physical Product QA",
      emoji: "🧪",
      ticket: "QA-SUITE · HW-03",
      severity: "BATCH QA",
      env: "Hardware · Transit",
      badge: "HOM CLICKERX · Hardware QA",
      character: "assets/characters/char-showing.png",
      issue:
        "Budget fidget keychains fail early from loose switch tolerances, rattling housings, and weak keyring clasps.",
      testApproach:
        "Ran pre-dispatch batch checks: housing snap-fit, click-cycle consistency, drop tests, and keyring pull loads.",
      outcome:
        "Shipped defect-free batches with protective packaging and launched cleanly on Meesho.",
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
      character: "assets/characters/char-reading.png",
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
      character: "assets/characters/char-laptop.png",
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
      previewImage: "images/proof/sharehat-hero.png",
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
            image: "images/proof/sharehat-hero.png"
          },
          {
            label: "V1 ClipBoard (First Build)",
            caption: "Initial 3-column prototype that proved 6-digit + QR zero-login demand.",
            badge: "Version 1",
            image: "images/proof/sharehat-v1.png"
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
      character: "assets/characters/char-reading.png",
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
      previewImage: "logovikram.png",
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
            image: "images/proof/solar-overview.png"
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
      category: "Physical Product & QA",
      categoryEmoji: "📦",
      barColor: "var(--yellow)",
      character: "assets/characters/char-showing.png",
      characterAlt: "Vedant presenting HOM CLICKERX quality checks",
      title: "HOM CLICKERX",
      tagline: "Tactile mechanical-switch fidget keychains built, stress-tested, and launched on Meesho.",
      role: "Founder · Product Maker & QA Tester",
      timeline: "2024 – 2025",
      statusLabel: "Physical Product · Meesho Launch",
      testEnvs: ["Switch Actuation", "Clasp Pull Load", "Mailer Drop"],
      tags: ["Product Making", "Hardware QA", "Operations", "Meesho"],
      liveUrl: "",
      liveLabel: "View Marketplace Listing",
      previewImage: "",
      whatIsIt:
        "HOM CLICKERX is an e-commerce brand creating pocket-sized mechanical fidget keychains engineered to replicate the crisp, satisfying click and tactile feedback of mechanical keyboard switches.",
      whyBuilt:
        "Cheap fidget toys often feel mushy, rattle loosely, or snap at the keyring within days. Built from market research into study and desk accessories, the goal was to ship a durable, tactile product people trust.",
      howBuiltAndTested: {
        summary:
          "Managed component sourcing, physical assembly, repetitive stress & durability QA testing, protective packaging, and Meesho marketplace listing.",
        steps: [
          {
            title: "Tolerance & Assembly Check",
            detail: "Matched switch housings, keycaps, and keyring hardware for a snug fit without wobble."
          },
          {
            title: "Stress & Clasp QA Testing",
            detail: "Executed click-cycle repetition, drop tests, and keyring pull tests before clearing batches."
          },
          {
            title: "Packaging & Meesho Listing",
            detail: "Designed damage-resistant packaging and keyword-focused marketplace listing copy."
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
            scenario: "Sustained pull load on chain link and housing attachment point",
            expected: "No housing crack, loop opening, or detachment under everyday carry tension.",
            status: "PASS"
          },
          {
            code: "TC-03",
            area: "Transit Packaging Safety",
            scenario: "Drop/compression test in shipping mailer before marketplace dispatch",
            expected: "Zero cosmetic scratches or jammed switches on unboxing.",
            status: "PASS"
          }
        ],
        proofTitle: "Build & Quality Verification",
        proofItems: [
          {
            label: "Prototype & Switch Fit Check",
            caption: "Verified snug switch housing and keycap lock across assembled units.",
            badge: "Fit QA · Pass",
            image: "images/proof/clickerx-build.jpg"
          },
          {
            label: "Durability & Clasp Pull Test",
            caption: "Tested keyring hardware retention and repetitive click feel pre-dispatch.",
            badge: "Stress Test · Pass",
            image: "images/proof/clickerx-test.jpg"
          }
        ]
      },
      howItHelps: [
        "Delivers a sturdy, pocket-ready focus tool with reliable mechanical feedback.",
        "Cuts early defect and return risk via documented pre-dispatch batch inspections."
      ]
    },
    {
      id: "kohost",
      ticketId: "EVT-07",
      filterGroup: "digital",
      category: "Event Tech · Product",
      categoryEmoji: "💻",
      barColor: "var(--blue)",
      character: "assets/characters/char-walking.png",
      characterAlt: "Vedant coordinating events with Kohost",
      title: "Kohost Platform",
      tagline: "All-in-one student event operations hub for sponsorships, judges, and live leaderboards.",
      role: "Product Designer · Event Ops",
      timeline: "2025",
      statusLabel: "Live Web Platform",
      tags: ["Event Tech", "Leaderboard", "Sponsorships", "Workflow QA"],
      liveUrl: "https://kohost.lovable.app",
      liveLabel: "Open Kohost Platform",
      previewImage: "",
      whatIsIt:
        "Kohost is an event management platform built for college fests and competitions—unifying sponsor tracking, judge scoring, co-host coordination, participant records, and live leaderboards.",
      whyBuilt:
        "After leading 30+ college events and directing BIZNOVA, managing judges, sponsors, and scores across disconnected spreadsheets caused delays. Kohost centralizes event operations.",
      howBuiltAndTested: {
        summary:
          "Designed directly from E-Cell and fest-director operational bottlenecks and validated against multi-round competition flows.",
        steps: [
          {
            title: "Multi-Role Workflow Mapping",
            detail: "Structured distinct flows for organizers, co-hosts, sponsors, judges, and teams."
          },
          {
            title: "Live Leaderboard Scoring",
            detail: "Built rapid score entry feeding real-time rankings without manual tallying."
          }
        ],
        testCases: [
          {
            code: "TC-01",
            area: "Score Tie & Ranking Sync",
            scenario: "Multiple judges submitting scores concurrently for competing teams",
            expected: "Leaderboard aggregates totals accurately without overwriting entries.",
            status: "PASS"
          }
        ],
        proofTitle: "Platform Modules",
        proofItems: [
          {
            label: "Organizer & Leaderboard Hub",
            caption: "Unifies participant records, sponsor tracking, and live judge scoring.",
            badge: "Live Platform",
            image: "images/proof/kohost-dash.jpg"
          }
        ]
      },
      howItHelps: [
        "Saves organizing teams hours of manual score tallying and spreadsheet errors.",
        "Keeps participants engaged with transparent, real-time competition standings."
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
      character: "assets/characters/char-laptop.png",
      title: "ShareHat (sharehat.in) · 100+ Users",
      caption: "Built & QA-tested across 3 versions (ClipBoard → ShareHat → sharehat.in), fixing 24+ bugs and cutting pairing to 1 click.",
      image: "images/proof/sharehat-hero.png",
      accent: "var(--purple)"
    },
    {
      id: "biznova-fest",
      category: "fest",
      categoryLabel: "Fest & Leadership",
      year: "2025",
      emoji: "🎪",
      badge: "150+ PAX",
      character: "assets/characters/char-walking.png",
      title: "Directing BIZNOVA Fest",
      caption: "Led a 20-member team, signed MoU with StockGro, and launched Stock Market Simulation & B-Plan competitions.",
      image: "biznovaevent.png",
      accent: "var(--green)"
    },
    {
      id: "student-of-year",
      category: "awards",
      categoryLabel: "Awards & Wins",
      year: "2025",
      emoji: "🏆",
      badge: "RANK #1",
      character: "assets/characters/char-showing.png",
      title: "Student of the Year",
      caption: "Ranked 1st across BBA, BCA & MCA at Saraswati College after a three-stage selection process.",
      image: "studentoftheyear.jpeg",
      accent: "var(--blue)"
    },
    {
      id: "iitb-illuminate",
      category: "fest",
      categoryLabel: "Fest & Leadership",
      year: "2024",
      emoji: "💡",
      badge: "₹52K · ₹0 CAC",
      character: "assets/characters/char-coffee.png",
      title: "IIT Bombay — Illuminate",
      caption: "Team Lead: drove 81 paid registrations and raised ₹52,000 with zero marketing spend.",
      image: "illuminate.png",
      accent: "var(--orange)"
    },
    {
      id: "nextgen-expo",
      category: "awards",
      categoryLabel: "Awards & Wins",
      year: "2023",
      emoji: "🥇",
      badge: "1ST / 34",
      character: "assets/characters/char-showing.png",
      title: "NextgenExpo — 1st Place",
      caption: "Won 1st place among 34 competing teams at the national-level business plan competition.",
      image: "nextgenexpo.png",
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
