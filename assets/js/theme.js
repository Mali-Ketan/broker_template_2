/* ==========================================================================
   theme.js — Multi-Theme SaaS Engine.
   Synchronous execution in <head> to prevent FOUC (flash of unstyled content).
   ========================================================================== */
(function () {
  "use strict";

  var cfg = window.brokerConfig || {};
  var t = cfg.theme || {};
  var root = document.documentElement;

  function hexToRgb(hex) {
    var h = (hex || "").replace("#", "");
    if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join("");
    var n = parseInt(h, 16);
    if (isNaN(n)) return null;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  // Theme palettes dictionary
  var THEMES = {
    default: {
      primary: t.primary || "#0057B8",
      primaryDark: t.primaryDark || "#003F86",
      secondary: t.secondary || "#0A2A43",
      accent: t.accent || "#FFB400",
      dark: t.dark || "#0E1116",
      dark2: "#171B22",
      text: "#14161A",
      muted: "#6B7280",
      bg: "#FFFFFF",
      bgLight: "#F5F6F8",
      border: "#E6E8EC",
      borderDark: "rgba(255, 255, 255, .12)",
      onDark: "#FFFFFF",
      onDarkMuted: "rgba(255, 255, 255, .62)"
    },
    emerald: {
      primary: "#059669",
      primaryDark: "#047857",
      secondary: "#064E3B",
      accent: "#10B981",
      dark: "#062319",
      dark2: "#0C3527",
      text: "#14161A",
      muted: "#6B7280",
      bg: "#FFFFFF",
      bgLight: "#F2F9F6",
      border: "#D1E7DD",
      borderDark: "rgba(255, 255, 255, .14)",
      onDark: "#FFFFFF",
      onDarkMuted: "rgba(255, 255, 255, .7)"
    },
    indigo: {
      primary: "#4F46E5",
      primaryDark: "#4338CA",
      secondary: "#1E1B4B",
      accent: "#F59E0B",
      dark: "#101127",
      dark2: "#191B3B",
      text: "#14161A",
      muted: "#6B7280",
      bg: "#FFFFFF",
      bgLight: "#F5F5FF",
      border: "#E0E2FF",
      borderDark: "rgba(255, 255, 255, .14)",
      onDark: "#FFFFFF",
      onDarkMuted: "rgba(255, 255, 255, .7)"
    },
    ruby: {
      primary: "#E11D48",
      primaryDark: "#BE123C",
      secondary: "#4C0519",
      accent: "#F97316",
      dark: "#20060E",
      dark2: "#300A16",
      text: "#14161A",
      muted: "#6B7280",
      bg: "#FFFFFF",
      bgLight: "#FFF5F7",
      border: "#FFE0E6",
      borderDark: "rgba(255, 255, 255, .14)",
      onDark: "#FFFFFF",
      onDarkMuted: "rgba(255, 255, 255, .7)"
    },
    midnight: {
      primary: "#3B82F6",
      primaryDark: "#2563EB",
      secondary: "#1E293B",
      accent: "#38BDF8",
      dark: "#070A10",
      dark2: "#162032",
      text: "#F1F5F9",
      muted: "#94A3B8",
      bg: "#0B0F19",
      bgLight: "#111827",
      border: "#1F293D",
      borderDark: "rgba(255, 255, 255, .1)",
      onDark: "#FFFFFF",
      onDarkMuted: "rgba(255, 255, 255, .7)"
    }
  };

  function applyThemeVariables(themeKey) {
    var palette = THEMES[themeKey] || THEMES.default;
    
    root.style.setProperty("--primary", palette.primary);
    root.style.setProperty("--primary-dark", palette.primaryDark);
    root.style.setProperty("--secondary", palette.secondary);
    root.style.setProperty("--accent", palette.accent);
    root.style.setProperty("--dark", palette.dark);
    root.style.setProperty("--dark-2", palette.dark2);
    root.style.setProperty("--text", palette.text);
    root.style.setProperty("--muted", palette.muted);
    root.style.setProperty("--bg", palette.bg);
    root.style.setProperty("--bg-light", palette.bgLight);
    root.style.setProperty("--border", palette.border);
    root.style.setProperty("--border-dark", palette.borderDark);
    root.style.setProperty("--on-dark", palette.onDark);
    root.style.setProperty("--on-dark-muted", palette.onDarkMuted);

    var prgb = hexToRgb(palette.primary);
    if (prgb) root.style.setProperty("--primary-rgb", prgb.join(", "));
    var argb = hexToRgb(palette.accent);
    if (argb) root.style.setProperty("--accent-rgb", argb.join(", "));

    if (themeKey && themeKey !== "default") {
      root.setAttribute("data-theme", themeKey);
    } else {
      root.removeAttribute("data-theme");
    }

    // update meta theme-color
    var meta = document.querySelector("meta[name='theme-color']") || document.createElement("meta");
    meta.name = "theme-color";
    meta.content = palette.primary;
    if (!meta.parentNode) document.head.appendChild(meta);
  }

  // Check saved theme
  var savedTheme = "default";
  try {
    savedTheme = localStorage.getItem("broker_theme") || "default";
  } catch (e) {}

  // Apply immediately in head
  applyThemeVariables(savedTheme);

  // Global methods
  window.setSiteTheme = function (name) {
    name = (name && THEMES[name]) ? name : "default";
    try {
      localStorage.setItem("broker_theme", name);
    } catch (e) {}
    applyThemeVariables(name);
    window.dispatchEvent(new CustomEvent("themetoggle", { detail: { theme: name } }));
  };

  window.getSiteTheme = function () {
    try {
      return localStorage.getItem("broker_theme") || "default";
    } catch (e) {
      return "default";
    }
  };

  window.brokerThemes = THEMES;

  /* Fonts & branding from config.js */
  if (t.fontDisplay) root.style.setProperty("--font-display", '"' + t.fontDisplay + '", system-ui, sans-serif');
  if (t.fontBody) root.style.setProperty("--font-body", '"' + t.fontBody + '", system-ui, sans-serif');

  if (cfg.company && cfg.company.favicon) {
    var link = document.querySelector("link[rel~='icon']") || document.createElement("link");
    link.rel = "icon";
    link.href = cfg.company.favicon;
    if (!link.parentNode) document.head.appendChild(link);
  }
  if (cfg.company && cfg.company.name && document.title.indexOf("{{broker}}") > -1) {
    document.title = document.title.replace(/{{broker}}/g, cfg.company.shortName || cfg.company.name);
  }
})();
