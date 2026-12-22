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
