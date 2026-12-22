// Site branding: 咖喱拌饭, pixel-art curry-rice bowl icon and pixel theme.
export const SITE_NAME = "咖喱拌饭";

export const ICON_SVG =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" shape-rendering="crispEdges">` +
  `<rect width="64" height="64" fill="#fff1d6"/>` +
  `<rect x="16" y="4" width="4" height="4" fill="#e8a33d"/><rect x="32" y="4" width="4" height="4" fill="#e8a33d"/><rect x="48" y="4" width="4" height="4" fill="#e8a33d"/><rect x="12" y="8" width="4" height="4" fill="#e8a33d"/><rect x="28" y="8" width="4" height="4" fill="#e8a33d"/><rect x="44" y="8" width="4" height="4" fill="#e8a33d"/><rect x="20" y="16" width="8" height="4" fill="#ffffff"/>` +
  `<rect x="12" y="20" width="24" height="4" fill="#ffffff"/><rect x="44" y="20" width="12" height="4" fill="#f59e0b"/><rect x="8" y="24" width="32" height="4" fill="#ffffff"/><rect x="40" y="24" width="20" height="4" fill="#f59e0b"/><rect x="4" y="28" width="36" height="4" fill="#ffffff"/><rect x="40" y="28" width="4" height="4" fill="#f59e0b"/>` +
  `<rect x="44" y="28" width="8" height="4" fill="#e8890c"/><rect x="52" y="28" width="4" height="4" fill="#f59e0b"/><rect x="56" y="28" width="4" height="4" fill="#e8890c"/><rect x="60" y="28" width="4" height="4" fill="#f59e0b"/><rect x="4" y="32" width="32" height="4" fill="#ffffff"/><rect x="36" y="32" width="4" height="4" fill="#f59e0b"/><rect x="40" y="32" width="16" height="4" fill="#e8890c"/>` +
  `<rect x="56" y="32" width="8" height="4" fill="#f59e0b"/><rect x="8" y="36" width="28" height="4" fill="#ffffff"/><rect x="36" y="36" width="20" height="4" fill="#e8890c"/><rect x="56" y="36" width="4" height="4" fill="#f59e0b"/><rect x="0" y="40" width="64" height="4" fill="#b45309"/><rect x="4" y="44" width="56" height="4" fill="#92400e"/><rect x="8" y="48" width="48" height="4" fill="#92400e"/>` +
  `<rect x="12" y="52" width="40" height="4" fill="#92400e"/><rect x="16" y="56" width="32" height="4" fill="#92400e"/>` +
  `</svg>`;

export const FAVICON_HREF = `data:image/svg+xml,${encodeURIComponent(ICON_SVG)}`;

// Pixel curry theme layered over the dashboard's own CSS variables.
export const THEME_CSS = `
:root {
  --primary-color: #c2410c !important;
  --primary-hover: #ea580c !important;
  --primary-active: #9a3412 !important;
  --info-color: #c2410c !important;
  --radius-md: 0px !important;
}
:root:not([data-theme="dark"]) {
  --bg-primary: #fff6e3 !important;
  --bg-secondary: #fdeed0 !important;
  --bg-tertiary: #f7dfae !important;
  --bg-hover: #f3d193 !important;
  --bg-quinary: #fffaf0 !important;
  --sidebar-bg: #fbe3b8 !important;
  --floating-surface: #fffdf7 !important;
  --text-primary: #3f2d16 !important;
  --text-secondary: #6b543a !important;
  --text-tertiary: #8a7355 !important;
  --border-color: #d9a94f !important;
  --border-primary: #b45309 !important;
  --border-hover: #92400e !important;
  --shadow: 3px 3px 0 0 #92400e2e !important;
  --shadow-lg: 5px 5px 0 0 #92400e38 !important;
}
:root[data-theme="dark"] {
  --primary-color: #f59e0b !important;
  --primary-hover: #fbbf24 !important;
  --primary-active: #d97706 !important;
  --primary-contrast: #2a1a05 !important;
  --info-color: #f59e0b !important;
  --radius-md: 0px !important;
}
body {
  -webkit-font-smoothing: antialiased;
  background-image: radial-gradient(#e8a33d26 1.5px, transparent 1.5px);
  background-size: 14px 14px;
}
:root[data-theme="dark"] body { background-image: radial-gradient(#f59e0b1f 1.5px, transparent 1.5px); }
::selection { background: #fed7aa; color: #7c2d12; }
* { border-radius: 0 !important; }
h1, h2, h3, .sidebar-brand-title {
  font-family: "Courier New", ui-monospace, monospace;
  letter-spacing: .06em;
}
.sidebar-brand-title { font-weight: 700; font-size: 16px; }
img.sidebar-brand-logo {
  image-rendering: pixelated;
  box-shadow: 2px 2px 0 #92400e66;
  border: 2px solid #92400e;
}
button {
  box-shadow: 3px 3px 0 #92400e40;
  transition: background-color .15s ease, color .15s ease, transform .08s ease, box-shadow .08s ease;
}
button:hover { transform: translate(-1px, -1px); box-shadow: 4px 4px 0 #92400e40; }
button:active { transform: translate(2px, 2px); box-shadow: 1px 1px 0 #92400e40; }
input, select, textarea { border-width: 2px; }
* { scrollbar-width: thin; scrollbar-color: #d97706 transparent; }
*::-webkit-scrollbar { width: 10px; height: 10px; }
*::-webkit-scrollbar-thumb { background: #d97706; border: 2px solid transparent; background-clip: padding-box; }
*::-webkit-scrollbar-track { background: transparent; }
`;
