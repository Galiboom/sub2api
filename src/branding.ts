// Site branding: 咖喱拌饭, with a curry-rice bowl icon.
export const SITE_NAME = "咖喱拌饭";

const ICON_SVG =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">` +
  `<rect width="64" height="64" rx="14" fill="#fff1d6"/>` +
  `<path d="M24 8c-2 3 2 4 0 7M34 8c-2 3 2 4 0 7M44 8c-2 3 2 4 0 7" fill="none" stroke="#e8a33d" stroke-width="2.5" stroke-linecap="round"/>` +
  `<ellipse cx="25" cy="31" rx="14" ry="9" fill="#ffffff" stroke="#ecd9ae" stroke-width="1.5"/>` +
  `<path d="M32 23c8-2 17 3 18 10 1 6-5 9-12 9-8 0-13-4-12-10 0-5 2-8 6-9z" fill="#e8890c"/>` +
  `<circle cx="40" cy="30" r="2.4" fill="#c2410c"/><circle cx="47" cy="35" r="2" fill="#f59e0b"/><circle cx="36" cy="37" r="1.8" fill="#65a30d"/>` +
  `<path d="M7 39h50c-1 10-10 17-25 17S8 49 7 39z" fill="#92400e"/>` +
  `<rect x="7" y="36" width="50" height="4" rx="2" fill="#b45309"/>` +
  `</svg>`;

export const FAVICON_HREF = `data:image/svg+xml,${encodeURIComponent(ICON_SVG)}`;

// Warm curry theme layered over the dashboard's own CSS variables.
export const THEME_CSS = `
:root {
  --primary-color: #c2410c !important;
  --primary-hover: #ea580c !important;
  --primary-active: #9a3412 !important;
  --info-color: #c2410c !important;
  --radius-md: 12px !important;
}
:root:not([data-theme="dark"]) {
  --bg-primary: #fffaf0 !important;
  --bg-secondary: #fdf3e0 !important;
  --bg-tertiary: #f7e8cc !important;
  --bg-hover: #f3ddba !important;
  --bg-quinary: #fef6e7 !important;
  --sidebar-bg: #fbeed3 !important;
  --floating-surface: #fffdf7 !important;
  --text-primary: #3f2d16 !important;
  --text-secondary: #6b543a !important;
  --text-tertiary: #8a7355 !important;
  --border-color: #ecd9ae !important;
  --border-primary: #dec491 !important;
  --border-hover: #cdb078 !important;
  --shadow: 0 1px 3px 0 #92400e14 !important;
  --shadow-lg: 0 12px 24px -6px #92400e26 !important;
}
:root[data-theme="dark"] {
  --primary-color: #f59e0b !important;
  --primary-hover: #fbbf24 !important;
  --primary-active: #d97706 !important;
  --primary-contrast: #2a1a05 !important;
  --info-color: #f59e0b !important;
}
body { -webkit-font-smoothing: antialiased; }
::selection { background: #fed7aa; color: #7c2d12; }
.sidebar-brand-title { font-weight: 700; letter-spacing: .04em; font-size: 15px; }
img.sidebar-brand-logo { border-radius: 9px; box-shadow: 0 2px 6px #92400e33; }
button { transition: background-color .18s ease, color .18s ease, transform .12s ease; }
button:active { transform: scale(.98); }
input, select, textarea { border-radius: 10px; }
* { scrollbar-width: thin; scrollbar-color: #e5c07b transparent; }
*::-webkit-scrollbar { width: 8px; height: 8px; }
*::-webkit-scrollbar-thumb { background: #e5c07b; border-radius: 8px; }
*::-webkit-scrollbar-track { background: transparent; }
`;
