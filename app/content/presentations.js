// ── Presentations: talks given, and events organized ────────────────────
// Shape:
//   title    — talk title, or event name for organizing work
//   role     — "Speaker", "Invited Speaker", "Guest", "Organizer & MC", ...
//              NOTE: the marker dot turns moss green only for "Organizer & MC"
//              (see .talk-marker-organizer in GeoPortfolio.jsx).
//   venue    — conference or host
//   location — city
//   date     — display string
//   note     — optional prose line (used for organizing contributions)
//   links    — { label, href }[]  (always an array; use [] for none)
//
// Ordered newest first.

export const presentations = [
  {
    title: "Science for a world of socio-ecological-technological systems: Quantifying and qualifying multi-hazard risk for power grid resilience",
    role: "Co-Author",
    venue: "AGU Fall Meeting 2026",
    location: "San Francisco, CA",
    date: "December 7–11, 2026",
    note: "A twelve-author collaboration led by Ryan McGranaghan at NASA's Jet Propulsion Laboratory, spanning JPL, Boise State, Penn State, Princeton, Northeastern, CU Boulder, ESRI, and the Santa Fe Institute. The nighttime lights verification of power shutoff events is one component of it.",
    links: [],
  },
  {
    title: "Can Foundation Models See Infrastructure?",
    role: "Invited Speaker",
    venue: "Agentic GeoAI Seminar, George Mason University",
    location: "Fairfax, VA",
    date: "November 11, 2026",
    note: null,
    links: [],
  },
  {
    title: "Benchmarking AI for Critical Infrastructure Mapping",
    role: "Guest",
    venue: "The satellite-image-deep-learning Podcast, with Robin Cole",
    location: "Cambridge, UK",
    date: "November 5, 2026",
    note: null,
    links: [{ label: "Episode", href: "https://www.satellite-image-deep-learning.com/p/benchmarking-ai-for-critical-infrastructure" }],
  },
  {
    title: "Can Foundation Models See Infrastructure?",
    role: "Invited Speaker",
    venue: "OPSIS Lab Seminar, University of Oxford",
    location: "Oxford, UK",
    date: "October 7, 2026",
    note: null,
    links: [],
  },
  {
    title: "What on Earth is Google AlphaEarth? Hierarchical Structure and Functional Interpretability for Global Land Cover",
    role: "Speaker",
    venue: "First International Conference on GeoAI (GeoAI 2026)",
    location: "Ghent, Belgium",
    date: "June 4, 2026",
    note: null,
    links: [],
  },
  {
    title: "What on Earth is Google AlphaEarth?",
    role: "Featured Speaker",
    venue: "GIS Day 2025, Northeastern University",
    location: "Boston, MA",
    date: "November 19, 2025",
    note: null,
    links: [{ label: "NULab Feature", href: "https://cssh.northeastern.edu/nulab/fall-2025-gis-day/" }],
  },
  {
    title: "GIS Day 2024",
    role: "Organizer & MC",
    venue: "Northeastern University",
    location: "Boston, MA",
    date: "2024",
    note: "Coordinated speakers, catering, and logistics, and served as master of ceremonies. Increased attendance four-fold.",
    links: [],
  },
];
