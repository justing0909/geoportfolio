"use client";
import { useState, useEffect, useRef } from "react";
import { researchThemes } from "../content/work";
import { toolsAndMethods } from "../content/instruments";
import { presentations } from "../content/presentations";
import { navItems, heroLinks, contactItems, headshot, lastUpdated } from "../content/profile";

// The site lists confirmed work only. Entries flagged `hidden` in
// app/content/work.js stay in the file but off the page; remove the flag
// to publish one.
const isVisible = p => !p.hidden;

// ── Hand-drawn Maine landscape SVG ──────────────────────────────────────
const MaineLandscape = ({ style }) => (
  <svg viewBox="0 0 480 220" style={{ width: "100%", maxWidth: 560, height: "auto", ...style }}>
    {/* Treeline - hand-drawn pine trees */}
    <g stroke="#4a5e3e" strokeWidth="1.1" fill="none" opacity="0.22" strokeLinecap="round">
      {/* Tree 1 */}
      <line x1="30" y1="180" x2="30" y2="120" />
      <polyline points="18,155 30,130 42,155" />
      <polyline points="20,145 30,120 40,145" />
      {/* Tree 2 - taller */}
      <line x1="58" y1="180" x2="58" y2="100" />
      <polyline points="44,160 58,132 72,160" />
      <polyline points="46,148 58,118 70,148" />
      <polyline points="49,136 58,100 67,136" />
      {/* Tree 3 */}
      <line x1="90" y1="180" x2="90" y2="115" />
      <polyline points="78,158 90,128 102,158" />
      <polyline points="80,145 90,115 100,145" />
      {/* Tree 4 - small */}
      <line x1="115" y1="180" x2="115" y2="140" />
      <polyline points="106,165 115,145 124,165" />
      <polyline points="108,155 115,140 122,155" />
      {/* Tree 5 - tall */}
      <line x1="145" y1="180" x2="145" y2="95" />
      <polyline points="131,162 145,132 159,162" />
      <polyline points="133,148 145,116 157,148" />
      <polyline points="136,134 145,95 154,134" />
      {/* Tree 6 */}
      <line x1="175" y1="180" x2="175" y2="110" />
      <polyline points="163,157 175,127 187,157" />
      <polyline points="165,143 175,110 185,143" />
      {/* Tree 7 - small background */}
      <line x1="200" y1="180" x2="200" y2="135" />
      <polyline points="192,163 200,143 208,163" />
      <polyline points="193,153 200,135 207,153" />
      {/* Coastline hint */}
      <path d="M0,185 Q40,182 80,186 Q120,190 160,183 Q200,178 240,185 Q280,192 320,182 Q360,176 400,184 Q440,190 480,183" strokeWidth="0.8" />
      {/* Distant hills */}
      <path d="M220,165 Q260,140 300,155 Q340,135 380,150 Q420,130 460,148 Q480,155 480,155" strokeWidth="0.7" opacity="0.15" />
      {/* Water ripples */}
      <path d="M10,195 Q50,193 90,196" strokeWidth="0.5" opacity="0.12" />
      <path d="M140,198 Q190,195 240,199" strokeWidth="0.5" opacity="0.1" />
      <path d="M280,196 Q340,193 400,197" strokeWidth="0.5" opacity="0.08" />
      {/* Birds */}
      <path d="M300,90 Q305,85 310,90" strokeWidth="0.7" opacity="0.15" />
      <path d="M320,80 Q324,76 328,80" strokeWidth="0.6" opacity="0.12" />
      <path d="M280,100 Q286,94 292,100" strokeWidth="0.7" opacity="0.13" />
    </g>
  </svg>
);

// ── Contour background pattern ──────────────────────────────────────────
const ContourBackground = () => (
  <svg style={{
    position: "absolute", top: 0, left: 0, width: "55%", height: "100%",
    pointerEvents: "none", zIndex: 0,
  }} viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice">
    <defs>
      <radialGradient id="contourFade" cx="30%" cy="35%" r="60%" fx="25%" fy="30%">
        <stop offset="0%" stopColor="white" stopOpacity="1" />
        <stop offset="50%" stopColor="white" stopOpacity="0.6" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </radialGradient>
      <mask id="contourMask">
        <rect width="100%" height="100%" fill="url(#contourFade)" />
      </mask>
    </defs>
    <g stroke="#4a5e3e" fill="none" opacity="0.14" mask="url(#contourMask)">
      {/* Summit - tight concentric contours */}
      <ellipse cx="175" cy="260" rx="18" ry="14" strokeWidth="1.3" />
      <ellipse cx="177" cy="262" rx="35" ry="26" strokeWidth="1.2" />
      <ellipse cx="174" cy="258" rx="55" ry="42" strokeWidth="1.1" />
      <ellipse cx="179" cy="264" rx="80" ry="60" strokeWidth="1" />
      {/* Mid-slope contours - increasingly irregular */}
      <path d="M75,268 Q110,200 178,188 Q250,178 310,218 Q345,248 320,295" strokeWidth="0.95" />
      <path d="M50,295 Q85,195 168,165 Q270,148 350,205 Q395,255 370,330" strokeWidth="0.9" />
      <path d="M25,335 Q55,195 160,138 Q295,115 390,195 Q445,265 420,375" strokeWidth="0.85" />
      <path d="M5,380 Q30,210 150,110 Q320,80 430,185 Q500,280 470,420" strokeWidth="0.8" />
      {/* Ridge extending NE from summit */}
      <path d="M200,245 Q250,228 300,245 Q345,262 385,248 Q420,235 460,244" strokeWidth="0.75" />
      <path d="M195,278 Q248,258 310,278 Q360,298 405,280 Q445,264 490,276" strokeWidth="0.7" />
      {/* Secondary peak / knob to NE */}
      <ellipse cx="400" cy="285" rx="22" ry="16" strokeWidth="0.8" />
      <ellipse cx="398" cy="283" rx="42" ry="30" strokeWidth="0.7" />
      <ellipse cx="402" cy="288" rx="65" ry="46" strokeWidth="0.6" />
      {/* Broad base contours */}
      <path d="M-20,440 Q20,260 140,90 Q340,45 480,170 Q555,290 530,470" strokeWidth="0.7" />
      <path d="M-40,510 Q0,310 130,60 Q360,10 520,155 Q600,300 580,540" strokeWidth="0.6" />
      {/* Outermost contours */}
      <path d="M-50,580 Q-10,360 120,40 Q380,-15 560,140 Q640,320 620,590" strokeWidth="0.5" />
      <path d="M-60,650 Q-20,420 110,20 Q400,-40 580,130 Q670,340 650,660" strokeWidth="0.4" />
    </g>
  </svg>
);

const CompassRose = ({ size = 32, style }) => (
  <svg viewBox="0 0 100 100" style={{ width: size, height: size, opacity: 0.25, ...style }}>
    <circle cx="50" cy="50" r="48" fill="none" stroke="#c4a24e" strokeWidth="1" />
    <circle cx="50" cy="50" r="3" fill="#c4a24e" />
    <line x1="50" y1="5" x2="50" y2="95" stroke="#c4a24e" strokeWidth="0.8" />
    <line x1="5" y1="50" x2="95" y2="50" stroke="#c4a24e" strokeWidth="0.8" />
    <line x1="18" y1="18" x2="82" y2="82" stroke="#c4a24e" strokeWidth="0.5" />
    <line x1="82" y1="18" x2="18" y2="82" stroke="#c4a24e" strokeWidth="0.5" />
    <polygon points="50,8 46,30 54,30" fill="#c4a24e" opacity="0.6" />
    <text x="50" y="4" textAnchor="middle" fill="#c4a24e" fontSize="7" fontFamily="EB Garamond, serif">N</text>
  </svg>
);

// ── External link component with yellow underline animation ─────────────
const ExtLink = ({ href, children, style: extraStyle }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    style={{
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: "0.68rem",
      letterSpacing: "0.06em",
      color: "var(--accent-amber)",
      textDecoration: "none",
      position: "relative",
      display: "inline-block",
      paddingBottom: 2,
      ...extraStyle,
    }}
    onMouseEnter={e => {
      const underline = e.target.querySelector('.link-underline');
      if (underline) underline.style.width = '100%';
    }}
    onMouseLeave={e => {
      const underline = e.target.querySelector('.link-underline');
      if (underline) underline.style.width = '0%';
    }}
  >
    {children}
    <span className="link-underline" style={{
      position: "absolute",
      bottom: 0, left: 0,
      height: 1,
      width: "0%",
      background: "var(--accent-amber)",
      transition: "width 0.3s ease",
    }} />
  </a>
);

// ── Main component ──────────────────────────────────────────────────────
export default function GeoPortfolio() {
  const [scrollY, setScrollY] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => { clearTimeout(timer); window.removeEventListener("scroll", handleScroll); };
  }, []);

  const smoothScroll = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const heroParallax = Math.min(scrollY * 0.25, 100);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Crimson+Pro:ital,wght@0,300;0,400;0,500;1,300;1,400&family=IBM+Plex+Mono:wght@300;400&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }

        :root {
          --bg-deep: #1a1e1b;
          --bg-card: #21251e;
          --bg-card-hover: #272c23;
          --text-parchment: #e2d8c4;
          --text-body: #c4b9a5;
          --text-muted: #9b8e7a;
          --text-dim: #6b5f4f;
          --accent-moss: #4a5e3e;
          --accent-moss-light: #5a7048;
          --accent-amber: #c4a24e;
          --accent-amber-dim: #a08338;
          --accent-leather: #7a5c3a;
          /* Plain leather is too dark to read as a 2px rule on --bg-card,
             so theme III uses this lifted variant for its card accent. */
          --accent-leather-light: #a07a4a;
          --border-subtle: rgba(74, 94, 62, 0.18);
        }

        html { scroll-behavior: smooth; }

        body {
          background: var(--bg-deep);
          color: var(--text-body);
          font-family: 'Crimson Pro', serif;
          font-weight: 400;
          line-height: 1.6;
          overflow-x: hidden;
        }

        /* Grain overlay */
        .grain-overlay {
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100%;
          pointer-events: none;
          z-index: 9998;
          opacity: 0.03;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-repeat: repeat;
          background-size: 256px 256px;
        }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: var(--bg-deep); }
        ::-webkit-scrollbar-thumb { background: var(--accent-moss); border-radius: 3px; }

        a { color: var(--accent-amber); text-decoration: none; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .fade-up { opacity: 0; animation: fadeUp 0.8s ease forwards; }
        .fade-in { opacity: 0; animation: fadeIn 1s ease forwards; }
        .delay-1 { animation-delay: 0.15s; }
        .delay-2 { animation-delay: 0.3s; }
        .delay-3 { animation-delay: 0.45s; }
        .delay-4 { animation-delay: 0.6s; }
        .delay-5 { animation-delay: 0.75s; }
        .delay-6 { animation-delay: 0.9s; }

        .tag {
          display: inline-block;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.64rem;
          color: var(--accent-moss-light);
          border: 1px solid var(--border-subtle);
          padding: 2px 8px;
          border-radius: 2px;
          letter-spacing: 0.04em;
          cursor: default;
        }

        /* Work entries: one left-justified column, packed tight. The only
           ornament is a 2px rule in the theme's colour, set inline from the
           theme's accent value in app/content/work.js, so a reader can still
           tell the three categories apart at a glance. */
        .work-item {
          border-left: 2px solid var(--border-subtle);
          padding-left: 14px;
          margin-bottom: 15px;
        }
        .work-item:last-child { margin-bottom: 0; }

        .tool-item {
          padding: 7px 0 7px 14px;
          border-left: 2px solid var(--border-subtle);
          transition: all 0.3s;
        }
        .tool-item:hover {
          border-left-color: var(--accent-amber);
          background: rgba(196, 162, 78, 0.03);
        }

        .talk-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 9px 0;
          border-bottom: 1px solid rgba(74, 94, 62, 0.1);
        }
        .talk-item:last-child { border-bottom: none; }
        .talk-item:first-child { padding-top: 0; }
        .talk-marker {
          width: 6px; height: 6px;
          border-radius: 50%;
          margin-top: 8px;
          flex-shrink: 0;
          background: var(--accent-amber);
        }
        .talk-marker.talk-marker-organizer { background: var(--accent-moss-light); }

        .nav-link {
          font-family: 'EB Garamond', serif;
          font-size: 0.95rem;
          color: var(--text-muted);
          letter-spacing: 0.04em;
          padding: 6px 0;
          position: relative;
          transition: color 0.3s;
          cursor: pointer;
          background: none;
          border: none;
        }
        .nav-link:hover { color: var(--text-parchment); }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 2px; left: 0;
          width: 0; height: 1px;
          background: var(--accent-amber);
          transition: width 0.3s;
        }
        .nav-link:hover::after { width: 100%; }

        .ext-link {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.68rem;
          letter-spacing: 0.06em;
          color: var(--accent-amber);
          text-decoration: none;
          position: relative;
          display: inline-block;
          padding-bottom: 2px;
        }
        .ext-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          height: 1px; width: 0;
          background: var(--accent-amber);
          transition: width 0.3s ease;
        }
        .ext-link:hover::after { width: 100%; }
        .ext-link:hover { color: var(--accent-amber); }

        .footer-link {
          color: var(--accent-amber);
          text-decoration: none;
          position: relative;
          display: inline-block;
          padding-bottom: 1px;
          font-size: 0.85rem;
        }
        .footer-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          height: 1px; width: 0;
          background: var(--accent-amber);
          transition: width 0.3s ease;
        }
        .footer-link:hover::after { width: 100%; }

        .hero-ext-link {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-dim);
          text-decoration: none;
          border-bottom: 1px solid var(--border-subtle);
          padding-bottom: 2px;
          transition: all 0.3s;
        }
        .hero-ext-link:hover {
          color: var(--accent-amber);
          border-bottom-color: var(--accent-amber);
        }

        /* ── Narrowed desktop / laptop windows ───
           Keep the photo beside the text rather than letting it wrap: the
           text column absorbs the squeeze and the bio just gets narrower.
           Only the column basis changes here; the photo itself is sized by
           the clamp() on the element, so it scales continuously. */
        @media (max-width: 1100px) and (min-width: 769px) {
          .hero-aside { flex: 0 1 300px !important; }
        }
        @media (max-width: 900px) and (min-width: 769px) {
          .hero-aside { flex: 0 0 240px !important; }
        }

        /* ── Responsive: Tablet (768px and below) ─── */
        @media (max-width: 768px) {
          .nav-links { gap: 16px !important; }
          .nav-link { font-size: 0.85rem; }
          /* Stacked hero is taller than the viewport, and centring it made it
             overflow upward under the fixed nav. Anchor to the top instead and
             pad below the nav. */
          .hero-section {
            padding: 100px 5vw 40px !important;
            justify-content: flex-start !important;
          }
          .hero-inner { flex-direction: column !important; }
          .hero-text { max-width: 100% !important; flex: 1 1 100% !important; }
          /* Photo moves above the heading, centred; landscape drops away. */
          .hero-aside {
            order: -1 !important;
            flex: 0 0 auto !important;
            width: 100% !important;
            min-width: 0 !important;
          }
          .hero-portrait img {
            width: clamp(160px, 40vw, 230px) !important;
            height: clamp(160px, 40vw, 230px) !important;
          }
          .hero-landscape { display: none !important; }
          .section-padding { padding-left: 5vw !important; padding-right: 5vw !important; }
          .footer-grid {
            flex-direction: column !important;
            gap: 24px !important;
          }
          .footer-contact {
            text-align: left !important;
            align-items: flex-start !important;
          }
          .footer-contact > div {
            align-items: flex-start !important;
          }
        }

        /* ── Responsive: Mobile (480px and below) ─── */
        @media (max-width: 480px) {
          .nav-bar { padding: 12px 20px !important; }
          .nav-links { display: none !important; }
          .hero-section {
            padding: 92px 4vw 36px !important;
            min-height: 90vh !important;
          }
          .section-padding {
            padding-left: 4vw !important;
            padding-right: 4vw !important;
            padding-top: 32px !important;
            padding-bottom: 32px !important;
          }
          .hero-links { gap: 16px !important; }
          .talk-item { gap: 12px !important; padding: 15px 0 !important; }
          /* Below 480px the viewport is narrower than the 320px track plus
             padding, so force a single column rather than let it overflow. */
          .work-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <div className="grain-overlay" />

      {/* ── Navigation ─────────────────────────────────── */}
      <nav className="nav-bar" style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "16px 40px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        background: scrollY > 60 ? "rgba(26, 30, 27, 0.92)" : "transparent",
        backdropFilter: scrollY > 60 ? "blur(12px)" : "none",
        borderBottom: scrollY > 60 ? "1px solid rgba(74, 94, 62, 0.15)" : "1px solid transparent",
        transition: "all 0.4s ease",
      }}>
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", userSelect: "none" }}
        >
          <CompassRose size={22} style={{ opacity: 0.5 }} />
          <span style={{
            fontFamily: "'EB Garamond', serif", fontSize: "1.1rem",
            color: "var(--text-parchment)", letterSpacing: "0.08em", fontWeight: 500,
          }}>
            J. Guthrie
          </span>
        </div>
        <div className="nav-links" style={{ display: "flex", gap: 28 }}>
          {navItems.map(item => (
            <button
              key={item.id}
              className="nav-link"
              onClick={e => smoothScroll(e, item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* ── Hero ─────────────────────────────────────────── */}
      {/* The top padding keeps the hero clear of the fixed nav. Without it,
          centring the content in a short browser window pushed the "seeking
          doctoral positions" banner up underneath the nav bar. */}
      <header className="hero-section" style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        justifyContent: "center", padding: "92px 4vw 40px",
        position: "relative", overflow: "hidden",
      }}>
        <ContourBackground />
        {/* Landscape sketch as decoration, anchored to the lower right and out
            of the flex flow entirely, so it has no say in where the photo
            sits. Hidden below 768px by the existing .hero-landscape rule. */}
        <div className="hero-landscape" style={{
          position: "absolute", right: "8vw", bottom: "2vh",
          /* The 50vh term keeps the sketch clear of the vertically-centred
             photo in short browser windows, where a width-only cap collides. */
          width: "min(30vw, 400px, 50vh)", zIndex: 0, pointerEvents: "none",
          display: "flex", justifyContent: "flex-end",
        }}>
          <MaineLandscape style={{ opacity: 0.9 }} />
        </div>
        <div className="hero-inner" style={{
          position: "relative", zIndex: 1,
          display: "flex", justifyContent: "space-between", alignItems: "center",
          gap: 40, flexWrap: "wrap",
        }}>
          {/* Left: text content */}
          <div className="hero-text" style={{ maxWidth: 600, flex: "1 1 360px", minWidth: 0 }}>
            <div className={loaded ? "fade-up delay-1" : ""} style={{
              fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.68rem",
              color: "var(--text-dim)", letterSpacing: "0.14em", textTransform: "uppercase",
              marginBottom: 18,
            }}>
              43.6591°N, 70.2568°W · Portland, Maine
            </div>

            <h1 className={loaded ? "fade-up delay-2" : ""} style={{
              fontFamily: "'EB Garamond', serif", fontSize: "clamp(2.5rem, 5vw, 3.8rem)",
              fontWeight: 500, lineHeight: 1.15, color: "var(--text-parchment)",
              marginBottom: 22,
            }}>
              Justin Guthrie
            </h1>

            <p className={loaded ? "fade-up delay-3" : ""} style={{
              fontFamily: "'EB Garamond', serif", fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
              fontWeight: 400, fontStyle: "italic", color: "var(--accent-amber)",
              lineHeight: 1.5, marginBottom: 28,
            }}>
              Mapping what connects and what breaks.
            </p>

            <p className={loaded ? "fade-up delay-4" : ""} style={{
              fontSize: "1.02rem", color: "var(--text-muted)", maxWidth: 560, lineHeight: 1.85,
            }}>
              I study how infrastructure systems depend on each other, and what happens
              to the rest when one part fails. The work runs from satellite embeddings
              through power grids to rail networks. Currently Co-Founder and GIS Lead
              at <a href="https://enodia.us" target="_blank" rel="noopener" className="footer-link" style={{ fontSize: "inherit" }}>Enodia</a>,
              Research Assistant at Northeastern University&apos;s <a href="https://sdslab.io" target="_blank" rel="noopener" className="footer-link" style={{ fontSize: "inherit" }}>Sustainability and Data Sciences Lab</a>,
              and Research Assistant in the <a href="https://geoai-and-earth-observation.github.io/Website/" target="_blank" rel="noopener" className="footer-link" style={{ fontSize: "inherit" }}>GeoAI and Earth Observation Research Group</a> at George Mason University.
              {" "}
              <span style={{ color: "var(--text-dim)", fontSize: "0.9em" }}>
                ({lastUpdated})
              </span>
            </p>

            <div className={`hero-links ${loaded ? "fade-up delay-5" : ""}`} style={{
              display: "flex", gap: 24, marginTop: 32, flexWrap: "wrap",
            }}>
              {heroLinks.map(link => (
                <div key={link.label} style={{
                  display: "flex", flexDirection: "column",
                  alignItems: "flex-start", gap: 5,
                }}>
                  <a href={link.href} target="_blank" rel="noopener" className="hero-ext-link">
                    {link.label}
                  </a>
                  {link.note && (
                    <span style={{
                      fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.56rem",
                      color: "var(--text-dim)", letterSpacing: "0.08em",
                      textTransform: "uppercase", opacity: 0.75,
                    }}>
                      {link.note}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: header photo, and nothing else. The photo is the only
              thing in this column so that centring it vertically actually
              centres the photo — when the landscape sketch shared the column,
              the pair was centred as a group and the photo sat high.
              Below 768px this column moves above the heading (see .hero-aside
              in the media queries). */}
          <div className={`hero-aside ${loaded ? "fade-in delay-5" : ""}`} style={{
            flex: "0 1 360px", display: "flex",
            justifyContent: "center", alignItems: "center",
            minWidth: 200,
          }}>
            {/* Renders only once headshot.src is set in app/content/profile.js,
                so no broken image can ship. */}
            {headshot.src && (
              <div className="hero-portrait">
                <img
                  src={headshot.src}
                  alt={headshot.alt}
                  style={{
                    width: "clamp(180px, 17vw, 300px)",
                    height: "clamp(180px, 17vw, 300px)",
                    objectFit: "cover", objectPosition: "center",
                    borderRadius: "50%",
                    border: "1px solid var(--border-subtle)",
                    boxShadow: "0 6px 26px rgba(0,0,0,0.35)",
                    filter: "saturate(0.85) brightness(0.97) sepia(0.06)",
                    display: "block",
                  }}
                />
              </div>
            )}
          </div>
        </div>

      </header>

      {/* ── Work Section ─────────────────────────────────── */}
      <section id="work" className="section-padding" style={{ padding: "44px 4vw", position: "relative", zIndex: 1 }}>
        <div style={{ marginBottom: 20 }}>
          <h2 style={{
            fontFamily: "'EB Garamond', serif", fontSize: "1.9rem", fontWeight: 500,
            color: "var(--text-parchment)", marginBottom: 8,
          }}>
            Work
          </h2>
          <p style={{
            fontFamily: "'EB Garamond', serif", fontStyle: "italic",
            fontSize: "1rem", color: "var(--text-dim)",
          }}>
            Organized by research question, not employer
          </p>
        </div>

        {researchThemes.map((theme) => (
          <div key={theme.id} style={{ marginBottom: 30 }}>
            <div style={{ marginBottom: 12 }}>
              <div style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.6rem",
                color: theme.accent, letterSpacing: "0.14em",
                textTransform: "uppercase", marginBottom: 2,
              }}>
                {theme.numeral} · {theme.subtitle}
              </div>
              <h3 style={{
                fontFamily: "'EB Garamond', serif", fontSize: "1.3rem", fontWeight: 500,
                color: "var(--text-parchment)", lineHeight: 1.25, marginBottom: 3,
              }}>
                {theme.title}
              </h3>
              <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
                {theme.description}
              </p>
            </div>

            <div>
              {theme.projects.filter(isVisible).map((project, pi) => (
                <div key={pi} className="work-item" style={{ borderLeftColor: theme.accent }}>
                  <h4 style={{
                    fontFamily: "'EB Garamond', serif", fontSize: "1.05rem", fontWeight: 600,
                    color: "var(--text-parchment)", lineHeight: 1.3,
                  }}>
                    {project.title}
                  </h4>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-dim)", lineHeight: 1.4 }}>
                    {project.role} · {project.org} · {project.year}
                  </div>

                  {/* Entries whose paper is linked carry linkOnly in
                      app/content/work.js — the paper describes itself better
                      than a blurb can, so they show title, role, links and
                      status only. The note is suppressed with it below. */}
                  {!project.linkOnly && (
                    <p style={{
                      fontSize: "0.88rem", color: "var(--text-muted)",
                      lineHeight: 1.5, marginTop: 4,
                    }}>
                      {project.summary}
                    </p>
                  )}

                  {!project.linkOnly && project.note && (
                    <p style={{
                      fontFamily: "'EB Garamond', serif", fontStyle: "italic",
                      fontSize: "0.82rem", color: "var(--text-dim)",
                      lineHeight: 1.45, marginTop: 3,
                    }}>
                      {project.note}
                    </p>
                  )}

                  {/* Tag chips are deliberately not rendered — they made the
                      entries read as busy. The `tags` arrays are kept in
                      app/content/work.js, so restoring them is just putting
                      this block back; the .tag CSS class is still defined. */}

                  {/* Links and status share one row rather than stacking, which
                      saves a line of height on every entry. */}
                  <div style={{
                    display: "flex", gap: 14, flexWrap: "wrap",
                    alignItems: "baseline", marginTop: 5,
                  }}>
                    {(project.links || []).map((link, li) => (
                      <a key={li} href={link.href} target="_blank" rel="noopener" className="ext-link">
                        ↗ {link.label}
                      </a>
                    ))}
                    <span style={{
                      fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.58rem",
                      color: "var(--text-dim)", letterSpacing: "0.04em",
                    }}>
                      {project.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* ── Presentations Section ──────────────────────────── */}
      <section id="presentations" className="section-padding" style={{
        padding: "40px 4vw", position: "relative", zIndex: 1,
        borderTop: "1px solid var(--border-subtle)",
      }}>
        <div style={{ marginBottom: 14 }}>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.63rem",
            color: "var(--accent-amber-dim)", letterSpacing: "0.15em",
            textTransform: "uppercase", marginBottom: 2,
          }}>
            Talks & Events
          </div>
          <h2 style={{
            fontFamily: "'EB Garamond', serif", fontSize: "1.3rem", fontWeight: 500,
            color: "var(--text-parchment)", lineHeight: 1.25, marginBottom: 3,
          }}>
            Presentations
          </h2>
          <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
            Talks given and events organized.
          </p>
        </div>

        <div>
          {presentations.map((talk, i) => (
            <div key={i} className="talk-item">
              <div className={`talk-marker ${talk.role === "Organizer & MC" ? "talk-marker-organizer" : ""}`} />
              <div style={{ flex: 1 }}>
                <div style={{
                  fontFamily: "'EB Garamond', serif", fontSize: "1.05rem", fontWeight: 500,
                  color: "var(--text-parchment)", lineHeight: 1.3, marginBottom: 1,
                }}>
                  {talk.title}
                </div>
                <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.4, marginBottom: 2 }}>
                  {talk.role} · {talk.venue}
                </div>
                <div style={{
                  fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.62rem",
                  color: "var(--text-dim)", letterSpacing: "0.06em",
                  display: "flex", gap: 10, flexWrap: "wrap",
                }}>
                  <span>{talk.date}</span>
                  <span style={{ opacity: 0.5 }}>·</span>
                  <span>{talk.location}</span>
                </div>
                {talk.note && (
                  <p style={{
                    fontSize: "0.88rem", color: "var(--text-muted)",
                    lineHeight: 1.45, marginTop: 3,
                  }}>
                    {talk.note}
                  </p>
                )}
                {(talk.links || []).length > 0 && (
                  <div style={{ display: "flex", gap: 14, marginTop: 4, flexWrap: "wrap" }}>
                    {talk.links.map((link, li) => (
                      <a key={li} href={link.href} target="_blank" rel="noopener" className="ext-link">
                        ↗ {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Instruments Section ────────────────────────────── */}
      <section id="instruments" className="section-padding" style={{
        padding: "40px 4vw", position: "relative", zIndex: 1,
        borderTop: "1px solid var(--border-subtle)",
      }}>
        <div style={{ marginBottom: 14 }}>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.63rem",
            color: "var(--accent-amber-dim)", letterSpacing: "0.15em",
            textTransform: "uppercase", marginBottom: 2,
          }}>
            Tools & Methods
          </div>
          <h2 style={{
            fontFamily: "'EB Garamond', serif", fontSize: "1.3rem", fontWeight: 500,
            color: "var(--text-parchment)", lineHeight: 1.25, marginBottom: 3,
          }}>
            Instruments I Build
          </h2>
          <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
            Software and pipelines built in the course of research. Listed here
            once the source is public.
          </p>
        </div>

        {/* Only instruments with a public source are listed. Entries in
            app/content/instruments.js whose `link` is null stay in the file
            and appear here as soon as one is filled in. */}
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {toolsAndMethods.filter(tool => tool.link).map((tool, i) => (
            <div key={i} className="tool-item">
              <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
                <span style={{
                  fontFamily: "'EB Garamond', serif", fontSize: "1.05rem", fontWeight: 500,
                  color: "var(--text-parchment)",
                }}>
                  {tool.name}
                </span>
                {tool.year && (
                  <span style={{
                    fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.62rem",
                    color: "var(--text-dim)", letterSpacing: "0.04em",
                  }}>
                    {tool.year}
                  </span>
                )}
                {tool.link && (
                  <a href={tool.link} target="_blank" rel="noopener" className="ext-link">↗ Source</a>
                )}
              </div>
              <p style={{ fontSize: "0.86rem", color: "var(--text-muted)", marginTop: 1, lineHeight: 1.45 }}>
                {tool.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── About / Footer ─────────────────────────────────── */}
      <footer id="about" className="section-padding" style={{
        padding: "40px 4vw 28px", position: "relative", zIndex: 1,
        borderTop: "1px solid var(--border-subtle)",
      }}>
        <div className="footer-grid" style={{
          display: "flex", justifyContent: "space-between",
          gap: 40, flexWrap: "wrap",
        }}>
          <div style={{ flex: "1 1 340px", maxWidth: 480 }}>
            <h2 style={{
              fontFamily: "'EB Garamond', serif", fontSize: "1.3rem", fontWeight: 500,
              color: "var(--text-parchment)", lineHeight: 1.25, marginBottom: 6,
            }}>
              About
            </h2>
            <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: 1.5, marginBottom: 6 }}>
              BSc in Data Science and Business Administration from Northeastern University (2025).
              I live in Maine and work on GIS, earth observation, machine learning, and
              infrastructure resilience.
            </p>
            <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: 1.5, marginBottom: 6 }}>
              Eagle Scout. 2024 Northeastern University GIS Day organizer. Currently learning 
              French, Dutch, and Mandarin Chinese. Lover of maps, music, and the outdoors. Persistent user of the Oxford comma.
            </p>
          </div>

          {/* Contact - right aligned */}
          <div className="footer-contact" style={{ flex: "0 0 auto", textAlign: "right" }}>
            <h2 style={{
              fontFamily: "'EB Garamond', serif", fontSize: "1.3rem", fontWeight: 500,
              color: "var(--text-parchment)", lineHeight: 1.25, marginBottom: 6,
            }}>
              Contact
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 3, alignItems: "flex-end" }}>
              {contactItems.map(item => (
                <div key={item.label} style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                  <span style={{
                    fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.66rem",
                    color: "var(--text-dim)", letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}>
                    {item.label}
                  </span>
                  <a href={item.href} target="_blank" rel="noopener" className="footer-link">
                    {item.value}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{
          borderTop: "1px solid var(--border-subtle)", marginTop: 26, paddingTop: 14,
          textAlign: "center",
          fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.58rem",
          color: "var(--text-dim)", letterSpacing: "0.1em",
        }}>
          <CompassRose size={16} style={{ display: "inline-block", verticalAlign: "middle", marginRight: 8, opacity: 0.35 }} />
          Built in Maine · 2026
        </div>
      </footer>
    </>
  );
}