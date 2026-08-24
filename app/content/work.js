// ── Work entries, grouped by research theme ─────────────────────────────
// Edit content here; the rendering lives in app/components/GeoPortfolio.jsx.
//
// Theme shape:
//   id, numeral, title, subtitle, description, projects[]
//
// Project shape:
//   title    — project name
//   role     — the role held
//   org      — organization
//   year     — display string, e.g. "2025–Present"
//   summary  — prose description
//   tags     — string[]
//   links    — { label, href }[]  (always an array; use [] for none)
//   coord    — { lat, lon, label, note } locator line
//   status   — prose status line. NOTE: the status badge is derived from this
//              string. "active"/"ongoing" → Active; "paper"/"preparation" →
//              In Progress; anything else → Completed.
//   preview  — null, or { type: "embed" | "image", hint, src? }

export const researchThemes = [
  {
    id: "understanding",
    numeral: "I",
    title: "Understanding the Earth",
    subtitle: "Satellite intelligence & geospatial AI",
    description: "Making sense of how foundation models encode planetary information — opening the black box of satellite embeddings to understand what machines see when they look at Earth.",
    projects: [
      {
        title: "What on Earth is Google AlphaEarth?",
        role: "Lead Developer & Co-Author",
        org: "Sustainability and Data Sciences Lab, Northeastern University",
        year: "2026",
        summary: "Investigating interpretability of Google DeepMind's 64-dimensional AlphaEarth satellite embeddings — identifying which dimensions are most predictive for ESA WorldCover land cover classification. Built a full-stack interactive dashboard (React/TypeScript, Python/Polars) for exploring 130K+ experimental records.",
        tags: ["GeoAI", "Foundation Models", "React/TypeScript", "Python/Polars", "Data Visualization"],
        links: [
          { label: "Preprint", href: "https://arxiv.org/abs/2603.16911" },
          { label: "Live App", href: "https://alpha-earth-viz.vercel.app" },
          { label: "App DOI", href: "https://doi.org/10.5281/zenodo.17728053" },
          { label: "Source", href: "https://github.com/justing0909/AlphaEarth_Viz" },
        ],
        coord: { lat: "42.3398°N", lon: "71.0892°W", label: "Boston, MA", note: "research base" },
        status: "Preprint completed · Software published on Zenodo",
        preview: { type: "embed", hint: "Interactive dashboard" },
      },
      {
        title: "Encyclopedia of GIS — Chapter Revisions",
        role: "Contributing Researcher",
        org: "Sustainability and Data Sciences Lab, Northeastern University",
        year: "2026",
        summary: "Updated three chapters from their 2017 publication: 'Climate Extremes and Informing Adaptation,' 'Informing Climate Adaptation with Earth System Models and Big Data,' and 'Climate Adaptation, Introduction.'",
        tags: ["Climate Science", "Technical Writing", "Literature Review"],
        links: [],
        coord: { lat: "42.3398°N", lon: "71.0892°W", label: "Boston, MA", note: "research base" },
        status: "Revisions contributed",
        preview: null,
      },
    ],
  },
  {
    id: "networks",
    numeral: "II",
    title: "Networks, Interdependence, & Cascading Risk",
    subtitle: "Infrastructure systems & failure propagation",
    description: "Infrastructure systems don't fail in isolation. A downed power line becomes a water outage becomes a shelter crisis. Mapping these hidden dependencies — and finding the chokepoints that matter most.",
    projects: [
      {
        title: "Cascading Infrastructure Failure Modeling",
        role: "GIS Specialist",
        org: "Enodia Inc.",
        year: "2025–Present",
        summary: "Animated simulations in ArcGIS Online demonstrating how hurricane scenarios propagate through coupled power and water networks. Identified single-point-of-failure chokepoints where one circuit loss cascades into water supply disruption, school power outage, and residential service loss. Completed NSF I-Corps Spark Program; conducted customer discovery with Maine municipalities.",
        tags: ["ArcGIS Online", "Network Analysis", "Cascading Failures", "Customer Discovery", "NSF I-Corps"],
        links: [],
        coord: { lat: "43.6667°N", lon: "70.2500°W", label: "Portland, ME", note: "case study subject" },
        status: "Active — proprietary methodology",
        preview: { type: "image", hint: "Animated simulation still" },
      },
      {
        title: "Defense Industrial Base Geospatial Analysis",
        role: "Research Associate",
        org: "Defense Industrial Base Institute, Northeastern University",
        year: "2025–Present",
        summary: "Developed geodatabase of 300+ U.S. shipyards and repair facilities with 10+ analytical attributes per site. Built interactive ArcGIS Dashboard for internal stakeholder use; managed geospatial data sharing across 20+ users. Cleaned and visualized social capital investment data across U.S. metropolitan areas.",
        tags: ["ArcGIS Pro", "Geodatabase", "Dashboard Design", "Defense"],
        links: [],
        coord: { lat: "42.3398°N", lon: "71.0892°W", label: "Boston, MA", note: "research base" },
        status: "Active",
        preview: null,
      },
      {
        title: "Rail Network Resilience Optimization",
        role: "Research Assistant",
        org: "Sustainability and Data Sciences Lab, Northeastern University",
        year: "2025",
        summary: "Modeling betweenness-centrality on the Amtrak network as a subgraph of U.S. freight rail to optimize service extensions under budget constraints — maximizing both population served and resilience to weather extremes. Contributed data engineering, initial GIS visualization, and network condensation.",
        tags: ["Network Science", "Betweenness Centrality", "Transportation", "Python", "GIS"],
        links: [],
        coord: { lat: "38.8951°N", lon: "77.0364°W", label: "Washington, D.C.", note: "Amtrak network hub" },
        status: "Research ongoing",
        preview: { type: "image", hint: "Network visualization" },
      },
      {
        title: "MBTA Commuter Rail Network Modeling",
        role: "Digital Solutions Co-op",
        org: "Keolis Commuter Services",
        year: "2023",
        summary: "Enhanced real-time Python data pipeline in Azure for track change handling across the MBTA Commuter Rail, cross-referencing Amtrak and MBTA schedules. Implemented NetworkX graph model using Dijkstra's algorithm; established framework for South Coast Rail integration. Improved scheduling accuracy for 81K+ daily passengers via XML transformations across 135 stations.",
        tags: ["NetworkX", "Python", "Azure", "Real-Time Data", "XML"],
        links: [],
        coord: { lat: "42.3519°N", lon: "71.0552°W", label: "South Station, Boston", note: "network terminus" },
        status: "Completed",
        preview: null,
      },
    ],
  },
  {
    id: "communities",
    numeral: "III",
    title: "Building with Communities",
    subtitle: "Participatory resilience & stakeholder engagement",
    description: "Resilience isn't just a modeling problem — it's a listening problem. Working with communities to understand what they actually face, not what we assume they face, and building tools that serve their real needs.",
    projects: [
      {
        title: "GIS Day 2024 & 2025",
        role: "Organizer, MC, & Featured Speaker",
        org: "Northeastern University",
        year: "2024–2025",
        summary: "Led planning and execution of GIS Day 2024 — coordinated speakers, catering, logistics, and served as master of ceremonies. Increased attendance four-fold. Returned as featured speaker at GIS Day 2025 presenting AlphaEarth research.",
        tags: ["Event Planning", "Community Building", "GIS Advocacy", "Public Speaking"],
        links: { label: "NULab Feature", href: "https://cssh.northeastern.edu/nulab/fall-2025-gis-day/" },
        coord: { lat: "42.3398°N", lon: "71.0892°W", label: "Northeastern University, Boston", note: "event venue" },
        status: "Completed",
        preview: { type: "image", hint: "Event photos" },
      },
      {
        title: "Caribbean Community Resilience Assessment",
        role: "Undergraduate Research Assistant",
        org: "Global Resilience Institute, Northeastern University",
        year: "2025",
        summary: "Collected baseline resilience indicators (transportation, public safety, urbanism) for three communities in St. Thomas, USVI using the I-RES methodology. Created animated population migration timeline from U.S. Census data. Developed StoryMaps for Caribbean infrastructure challenges. Assisted planning collaborative sessions integrating local stakeholder input into resilience assessments.",
        tags: ["StoryMaps", "Census Data", "Community Engagement", "I-RES"],
        links: [{ label: "Coulibistrie, Dominica StoryMap", href: "https://storymaps.arcgis.com/stories/1b49c1a74cab42b8b7897044cf8501d2" },
                { label: "Crab Hill, Barbados StoryMap", href: "https://storymaps.arcgis.com/stories/d0081be96ae64e3d8a01f27e9c5214f9" },
                { label: "Pile Bay, Barbados StoryMap", href: "https://storymaps.arcgis.com/stories/6dccd4993a1d4b01a07fd4628ce84c71" }],
        coord: { lat: "18.3358°N", lon: "64.9307°W", label: "St. Thomas, USVI", note: "field site" },
        status: "Completed",
        preview: { type: "image", hint: "StoryMap & population timeline" },
      },
      {
        title: "3D Digital Heritage — Porto Novo, Benin",
        role: "Informatics Co-op, GIS Focus",
        org: "Northeastern University Library",
        year: "2024",
        summary: "Created 3D panorama tour of Porto Novo, Benin for the African Built Heritage Hub using 3DVista. Processed LiDAR point cloud data into mesh layers for urban-scale 3D models in ArcGIS Online.",
        tags: ["3DVista", "LiDAR", "Point Clouds", "ArcGIS Online", "Digital Heritage"],
        links: [{ label: "African Built Heritage Digital Hub", href: "https://african-built-heritage-nu.hub.arcgis.com/" }],
        coord: { lat: "6.4969°N", lon: "2.6289°E", label: "Porto Novo, Benin", note: "subject location" },
        status: "Completed",
        preview: { type: "image", hint: "3D panorama & LiDAR model" },
      },
    ],
  },
];
