/* ==========================================================================
   CURATED HIGH-CONTRAST SCRAPBOOK PALETTES (SHARED ACROSS ALL PAGES)
   Loaded synchronously in <head> so there is zero color flash on reload.
   ========================================================================== */
(function () {
  var PALETTES = [
    {
      name: "Classic Paper",
      isDark: false,
      vars: {
        "--paper": "#f4efe6",
        "--paper2": "#fcfbfa",
        "--kraft": "#e8d9b5",
        "--ink": "#0f172a",
        "--ink-light": "#1e293b",
        "--white": "#ffffff",
        "--blue": "#60a5fa",
        "--blue-dark": "#2563eb",
        "--blue-light": "#bfdbfe",
        "--yellow": "#fde047",
        "--yellow-light": "#fef08a",
        "--green": "#4ade80",
        "--green-dark": "#15803d",
        "--red": "#f87171",
        "--red-dark": "#dc2626",
        "--purple": "#a78bfa",
        "--orange": "#fb923c",
        "--teal": "#2dd4bf",
        "--pink": "#f9a8d4",
        "--always-dark": "#111827",
        "--bg-line": "rgba(17,24,39,0.06)",
        "--char-filter": "drop-shadow(3px 4px 0 rgba(17,24,39,0.12))"
      }
    },
    {
      name: "Midnight Desk",
      isDark: true,
      vars: {
        "--paper": "#0f172a",
        "--paper2": "#1e293b",
        "--kraft": "#334155",
        "--ink": "#f8fafc",
        "--ink-light": "#e2e8f0",
        "--white": "#1e293b",
        "--blue": "#38bdf8",
        "--blue-dark": "#7dd3fc",
        "--blue-light": "#bae6fd",
        "--yellow": "#fde047",
        "--yellow-light": "#fef08a",
        "--green": "#4ade80",
        "--green-dark": "#86efac",
        "--red": "#fb7185",
        "--red-dark": "#fda4af",
        "--purple": "#c084fc",
        "--orange": "#fb923c",
        "--teal": "#2dd4bf",
        "--pink": "#f472b6",
        "--always-dark": "#0f172a",
        "--bg-line": "rgba(248,250,252,0.05)",
        "--char-filter": "drop-shadow(0 0 2px #ffffff) drop-shadow(0 0 4px rgba(255,255,255,0.9))"
      }
    },
    {
      name: "Forest Mint",
      isDark: false,
      vars: {
        "--paper": "#ecfdf5",
        "--paper2": "#ffffff",
        "--kraft": "#d1fae5",
        "--ink": "#022c22",
        "--ink-light": "#064e3b",
        "--white": "#ffffff",
        "--blue": "#60a5fa",
        "--blue-dark": "#1d4ed8",
        "--blue-light": "#dbeafe",
        "--yellow": "#facc15",
        "--yellow-light": "#fef08a",
        "--green": "#4ade80",
        "--green-dark": "#15803d",
        "--red": "#f87171",
        "--red-dark": "#b91c1c",
        "--purple": "#a78bfa",
        "--orange": "#fb923c",
        "--teal": "#2dd4bf",
        "--pink": "#f9a8d4",
        "--always-dark": "#064e3b",
        "--bg-line": "rgba(6,78,59,0.06)",
        "--char-filter": "drop-shadow(3px 4px 0 rgba(6,78,59,0.12))"
      }
    },
    {
      name: "Terracotta Warm",
      isDark: false,
      vars: {
        "--paper": "#fff7ed",
        "--paper2": "#ffffff",
        "--kraft": "#fed7aa",
        "--ink": "#290c04",
        "--ink-light": "#431407",
        "--white": "#ffffff",
        "--blue": "#38bdf8",
        "--blue-dark": "#0369a1",
        "--blue-light": "#e0f2fe",
        "--yellow": "#facc15",
        "--yellow-light": "#fef08a",
        "--green": "#4ade80",
        "--green-dark": "#15803d",
        "--red": "#f87171",
        "--red-dark": "#b91c1c",
        "--purple": "#c084fc",
        "--orange": "#fb923c",
        "--teal": "#2dd4bf",
        "--pink": "#f9a8d4",
        "--always-dark": "#431407",
        "--bg-line": "rgba(67,20,7,0.06)",
        "--char-filter": "drop-shadow(3px 4px 0 rgba(67,20,7,0.12))"
      }
    },
    {
      name: "Retro Lavender",
      isDark: false,
      vars: {
        "--paper": "#faf5ff",
        "--paper2": "#ffffff",
        "--kraft": "#e9d5ff",
        "--ink": "#2e0652",
        "--ink-light": "#3b0764",
        "--white": "#ffffff",
        "--blue": "#60a5fa",
        "--blue-dark": "#2563eb",
        "--blue-light": "#dbeafe",
        "--yellow": "#fde047",
        "--yellow-light": "#fef08a",
        "--green": "#4ade80",
        "--green-dark": "#15803d",
        "--red": "#f87171",
        "--red-dark": "#dc2626",
        "--purple": "#c084fc",
        "--orange": "#fb923c",
        "--teal": "#2dd4bf",
        "--pink": "#f9a8d4",
        "--always-dark": "#3b0764",
        "--bg-line": "rgba(59,7,100,0.06)",
        "--char-filter": "drop-shadow(3px 4px 0 rgba(59,7,100,0.12))"
      }
    },
    {
      name: "Charcoal Studio",
      isDark: true,
      vars: {
        "--paper": "#18181b",
        "--paper2": "#27272a",
        "--kraft": "#3f3f46",
        "--ink": "#fafafa",
        "--ink-light": "#e4e4e7",
        "--white": "#27272a",
        "--blue": "#60a5fa",
        "--blue-dark": "#93c5fd",
        "--blue-light": "#bfdbfe",
        "--yellow": "#fde047",
        "--yellow-light": "#fef08a",
        "--green": "#4ade80",
        "--green-dark": "#86efac",
        "--red": "#fb7185",
        "--red-dark": "#fda4af",
        "--purple": "#c084fc",
        "--orange": "#fb923c",
        "--teal": "#2dd4bf",
        "--pink": "#f472b6",
        "--always-dark": "#18181b",
        "--bg-line": "rgba(255,255,255,0.05)",
        "--char-filter": "drop-shadow(0 0 2px #ffffff) drop-shadow(0 0 4px rgba(255,255,255,0.9))"
      }
    }
  ];

  var raw = parseInt(localStorage.getItem("themeIndex") || "0", 10);
  var idx = Number.isFinite(raw) && raw >= 0 && raw < PALETTES.length ? raw : 0;

  function applyPalette(i) {
    var palette = PALETTES[i];
    var root = document.documentElement;
    Object.keys(palette.vars).forEach(function (k) {
      root.style.setProperty(k, palette.vars[k]);
    });
    root.dataset.theme = palette.isDark ? "dark" : "light";
    var label = document.getElementById("themeLabel");
    if (label) label.textContent = palette.name;
  }

  function syncLabel() {
    var label = document.getElementById("themeLabel");
    if (label) label.textContent = PALETTES[idx].name;
  }

  applyPalette(idx);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncLabel);
  } else {
    syncLabel();
  }

  window.PORTFOLIO_THEME = {
    getIndex: function () {
      return idx;
    },
    getName: function () {
      return PALETTES[idx].name;
    },
    next: function () {
      idx = (idx + 1) % PALETTES.length;
      localStorage.setItem("themeIndex", String(idx));
      function syncLabel() {
    var label = document.getElementById("themeLabel");
    if (label) label.textContent = PALETTES[idx].name;
  }

  applyPalette(idx);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncLabel);
  } else {
    syncLabel();
  }
      return PALETTES[idx];
    }
  };
})();
