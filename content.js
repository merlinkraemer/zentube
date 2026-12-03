// ─── ZenTube Rules ────────────────────────────────────────────────────────────
//
// To HIDE an element: add an entry to RULES.hide with a CSS selector.
// To STYLE an element: add an entry to RULES.style with raw CSS.
// To REMOVE a rule: delete its object from the array.
//
// Each rule needs a unique `id` and a human-readable `description`.
// Rules are applied together as a single injected <style> tag.
//
// ─────────────────────────────────────────────────────────────────────────────

const RULES = {

  // Elements to hide via display:none
  hide: [
    {
      id: "menu-flexible-buttons",
      description: "Flexible action buttons inside the video menu (like/dislike area extras)",
      selectors: ["ytd-menu-renderer #flexible-item-buttons"],
    },
    {
      id: "menu-button-shape",
      description: "Generic button shape container inside the video menu",
      selectors: ["ytd-menu-renderer #button-shape"],
    },
    {
      id: "share-button",
      description: "Share button below videos (German label)",
      selectors: ['ytd-menu-renderer button[aria-label="Teilen"]'],
    },
    {
      id: "create-button",
      description: "Create/upload button in the masthead (German and English labels)",
      selectors: [
        'ytd-masthead ytd-button-renderer:has(button[aria-label="Erstellen"])',
        'ytd-masthead ytd-button-renderer:has(button[aria-label="Create"])',
      ],
    },
    {
      id: "voice-search",
      description: "Voice search microphone button",
      selectors: ["#voice-search-button"],
    },
    {
      id: "notifications",
      description: "Notifications bell button in the masthead",
      selectors: ["ytd-notification-topbar-button-renderer"],
    },
    {
      id: "comments-header",
      description: "Comments section header (hides the comments sort/count bar)",
      selectors: ["ytd-comments-header-renderer"],
    },
    {
      id: "mini-guide",
      description: "Collapsed mini sidebar guide",
      selectors: ["ytd-mini-guide-renderer"],
    },
    {
      id: "frosted-glass",
      description: "Frosted glass overlay element",
      selectors: ["#frosted-glass"],
    },
    {
      id: "statement-banner",
      description: "Info/statement banners (e.g. COVID info, election panels)",
      selectors: ["ytd-statement-banner-renderer"],
    },
    {
      id: "feed-filter-chips",
      description: "Filter chip bar on the homepage (Trending, Gaming, etc.)",
      selectors: ["ytd-feed-filter-chip-bar-renderer"],
    },
    {
      id: "related-chips",
      description: "Related topic chips on watch pages",
      selectors: ["yt-related-chip-cloud-renderer"],
    },
    {
      id: "guide-button",
      description: "Hamburger guide/menu button in the masthead",
      selectors: ["#guide-button"],
    },
    {
      id: "guide-sidebar",
      description: "Full expanded guide/sidebar",
      selectors: ["#guide"],
    },
  ],

  // Raw CSS overrides (arbitrary styles)
  style: [
    {
      id: "search-button-bg",
      description: "Match search button background to dark YouTube theme",
      css: 'button[aria-label="Search"] { background-color: #121212 !important; }',
    },
    {
      id: "page-manager-no-guide-margin",
      description: "Remove left margin shift when the guide sidebar is open",
      css: "ytd-app[guide-persistent-and-visible] ytd-page-manager.ytd-app { margin-left: 0 !important; }",
    },
    {
      id: "masthead-bg",
      description: "Force masthead background to match YouTube dark mode",
      css: "ytd-masthead { background-color: #0F0F0F !important; }",
    },
    {
      id: "page-manager-padding",
      description: "Add horizontal padding to the page content area",
      css: "ytd-page-manager { padding-left: var(--ytd-rich-grid-gutter-margin, 48px) !important; padding-right: var(--ytd-rich-grid-gutter-margin, 48px) !important; }",
    },
  ],

};

// ─── CSS generation (no need to edit below this line) ─────────────────────────

function buildCSS() {
  const hideSelectors = RULES.hide.flatMap((rule) => rule.selectors);
  const hideBlock = hideSelectors.join(",\n") + "\n{ display: none !important; }";
  const styleBlock = RULES.style.map((rule) => rule.css).join("\n");
  return hideBlock + "\n" + styleBlock;
}

const CSS = buildCSS();

function apply(enabled) {
  let el = document.getElementById("zentube-hide");
  if (enabled && !el) {
    el = document.createElement("style");
    el.id = "zentube-hide";
    el.textContent = CSS;
    document.documentElement.appendChild(el);
  } else if (!enabled && el) {
    el.remove();
  }
}

chrome.storage.local.get("enabled", ({ enabled = true }) => apply(enabled));

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "toggle") apply(msg.enabled);
});
