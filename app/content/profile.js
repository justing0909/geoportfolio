// ── Profile-level data: navigation, hero link row, contact block ─────────
// Adding a link (Google Scholar, a new CV filename) is a one-line edit here.

export const navItems = [
  { label: "Work", id: "work" },
  { label: "Presentations", id: "presentations" },
  { label: "Instruments", id: "instruments" },
  { label: "About", id: "about" },
];

// `note` renders as small dim text under a link, if a link ever needs one.
export const heroLinks = [
  { label: "GitHub", href: "https://github.com/justing0909" },
  { label: "ORCID", href: "https://orcid.org/0009-0009-9133-6135" },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=FuLTzusAAAAJ&hl=en" },
  { label: "LinkedIn", href: "https://linkedin.com/in/justinmguthrie" },
  { label: "CV", href: "/JGuthrie_Dec2026_Resume.pdf" },
];

// Shown at the end of the intro paragraph. Bump this when the CV is replaced.
export const lastUpdated = "Updated December 2026";

// ── Header photo ────────────────────────────────────────────────────────
// The markup and styling are in place; the photo renders only when `src` is
// set, so nothing broken can ship while the asset is missing.
//
// To enable: drop the image in public/images/ and set `src` below, e.g.
//   src: "/images/justin-headshot.jpg"
export const headshot = {
  src: "/images/justin-headshot.jpg",
  alt: "Justin Guthrie",
};

export const contactItems = [
  { label: "Email", value: "j.guthrie[at]northeastern.edu" },
  { label: "GitHub", value: "github.com/justing0909", href: "https://github.com/justing0909" },
  { label: "LinkedIn", value: "justinmguthrie", href: "https://linkedin.com/in/justinmguthrie" },
  { label: "Google Scholar", value: "Justin Guthrie", href: "https://scholar.google.com/citations?user=FuLTzusAAAAJ&hl=en" },
  { label: "ORCID", value: "0009-0009-9133-6135", href: "https://orcid.org/0009-0009-9133-6135" },
];
