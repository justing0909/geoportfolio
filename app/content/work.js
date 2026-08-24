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
//   note     — optional secondary line (citations, related outputs), rendered
//              small and italic under the summary
//   tags     — string[]
//   links    — { label, href }[]  (always an array; use [] for none)
//   coord    — { lat, lon, label, note } locator line
//   status   — prose status line. NOTE: the status badge is derived from this
//              string. "active"/"ongoing" → Active; "paper"/"preparation"/
//              "progress" → In Progress; anything else → Completed.
//   preview  — null, or { type: "embed" | "image", hint, src? }.
//              An "image" preview renders only once `src` is set, so a preview
//              without one is simply not shown (no placeholder ships).

export const researchThemes = [
  {
    id: "understanding",
    numeral: "I",
    title: "Understanding the Earth",
    subtitle: "Satellite intelligence & geospatial AI",
    description: "Making sense of how foundation models encode planetary information. Opening the black box of satellite embeddings to understand what machines see when they look at Earth.",
    projects: [
      {
        title: "Infra-Bench CLS: A Global, Open-Source Benchmark for Critical Infrastructure Classification with Earth Observation Foundation Models",
        role: "Lead Author",
        org: "GeoAI and Earth Observation Research Group, George Mason University",
        year: "2026",
        summary: "A global, open-source benchmark for classifying critical infrastructure from space: 18,756 tiles spanning seven continents, built on Sentinel-1 and Sentinel-2 imagery with OpenStreetMap-derived weak labels, evaluating seven foundation model backbones across 10 infrastructure classes. The strongest backbone reaches 57.9% macro F1 against a 39.2% ResNet-18 baseline. The more interesting result is the spread across sectors: transport and data centers are read reliably from orbit (airports 85.3%, train stations 82.1%, data centers 77.6%), while power-sector classes sit between 27.5% and 46.2%. Which infrastructure is legible from orbit turns out to depend sharply on what kind of infrastructure it is.",
        tags: ["Earth Observation", "Foundation Models", "Benchmarking", "Sentinel-1/2", "OpenStreetMap", "Critical Infrastructure"],
        // Intentionally empty until the arXiv preprint is submitted. When it is,
        // add the arXiv link here, plus:
        //   { label: "Code",         href: "https://github.com/justing0909/infra-bench-cls" }
        //   { label: "Project Site", href: "https://justing0909.github.io/infra-bench-cls/" }
        //   { label: "Dataset",      href: <Zenodo DOI, upload in progress> }
        links: [],
        coord: { lat: "38.8315°N", lon: "77.3080°W", label: "George Mason University, Fairfax, VA", note: "research base" },
        status: "In preparation · preprint forthcoming",
        preview: null,
      },
      {
        title: "Transmission Tower Detection at National Scale",
        role: "Co-First Author",
        org: "GeoAI and Earth Observation Research Group, George Mason University",
        year: "2026",
        summary: "Deep learning detection of electricity transmission towers at national scale, with Ed Oughton at George Mason University. More to come.",
        tags: ["Deep Learning", "Object Detection", "Earth Observation", "Electricity Networks"],
        links: [],
        coord: { lat: "38.8315°N", lon: "77.3080°W", label: "George Mason University, Fairfax, VA", note: "research base" },
        status: "In progress",
        preview: null,
      },
      {
        title: "What on Earth is Google AlphaEarth?",
        role: "Lead Developer & Co-Author",
        org: "Sustainability and Data Sciences Lab, Northeastern University",
        year: "2026",
        summary: "Investigating interpretability of Google DeepMind's 64-dimensional AlphaEarth satellite embeddings, identifying which dimensions are most predictive for ESA WorldCover land cover classification. The embedding space turns out to be functionally organized but substantially redundant: land cover performance concentrates in a small subset of the 64 dimensions, and which dimensions carry that signal varies by class. Built a full-stack interactive dashboard (React/TypeScript, Python/Polars) for exploring 130K+ experimental records.",
        note: "Cited in Camps-Valls et al. (Nature Communications, 2026) as one of two examples of mechanistic interpretability revealing internal representations in Earth-system foundation models, alongside work on GraphCast; and in Stewart et al., \"Earth Embeddings\" (arXiv:2608.03410, 2026).",
        tags: ["GeoAI", "Foundation Models", "React/TypeScript", "Python/Polars", "Data Visualization"],
        links: [
          { label: "Preprint", href: "https://arxiv.org/abs/2603.16911" },
          { label: "Live App", href: "https://alpha-earth-viz.vercel.app" },
          { label: "App DOI", href: "https://doi.org/10.5281/zenodo.17728053" },
          { label: "Source", href: "https://github.com/justing0909/AlphaEarth_Viz" },
        ],
        coord: { lat: "42.3398°N", lon: "71.0892°W", label: "Boston, MA", note: "research base" },
        status: "Completed · in review at IEEE · software published on Zenodo",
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
    description: "Infrastructure systems don't fail in isolation. A downed power line becomes a water outage becomes a shelter crisis. Mapping these hidden dependencies to find the chokepoints that matter most.",
    projects: [
      {
        title: "Cascading Infrastructure Failure Modeling",
        role: "Co-Founder and GIS Lead",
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
        title: "Nighttime Lights Verification of Power Shutoff Events",
        role: "Coauthor & Pipeline Developer",
        org: "with Ryan McGranaghan, NASA Jet Propulsion Laboratory",
        year: "2026",
        summary: "Built a Python and Google Earth Engine pipeline over VIIRS Black Marble nighttime lights (VNP46A2) and EAGLE-I outage data to test whether nighttime lights can independently verify California Public Safety Power Shutoff de-energization events, using CPUC post-event reports as ground truth. Validated on Hurricane Beryl in Houston, then applied to the SDG&E December 2024 PSPS event. County-level correlation is strong for the hurricane (r ≈ −0.76) and collapses for PSPS events (r ≈ 0.02). That gap is a resolution mismatch rather than a dead end: shutoffs de-energize small rural pockets inside large counties whose bright urban cores dominate the county-level signal, which is precisely what motivates moving to circuit-level SCE geometry.",
        note: "Part of the NASA Disasters Program PRISM-grid effort. Coauthor on an abstract submitted to AGU Fall Meeting 2026, \"Science for a world of socio-ecological-technological systems: Quantifying and qualifying multi-hazard risk for power grid resilience\" (submitted, not yet accepted).",
        tags: ["Google Earth Engine", "VIIRS Black Marble", "Python", "EAGLE-I", "Power Grid", "NASA Disasters"],
        links: [],
        coord: { lat: "32.7157°N", lon: "117.1611°W", label: "San Diego County, CA", note: "PSPS study area" },
        status: "Active · circuit-level analysis underway",
        preview: null,
      },
      {
        title: "Defense Industrial Base Geospatial Analysis",
        role: "Research Associate",
        org: "Defense Industrial Base Institute, Northeastern University",
        year: "2025–Present",
        summary: "Blending quantitative and qualitative analysis into StoryMaps that communicate infrastructure and economic development findings in a form local and state policymakers can act on, across 5+ state engagements, with the furthest-along engagement reaching a state secretary of commerce. Earlier work developed a geodatabase of 300+ U.S. shipyards and repair facilities with 10+ analytical attributes per site, built an interactive ArcGIS Dashboard for internal stakeholder use, managed geospatial data sharing across 20+ users, and cleaned and visualized social capital investment data across U.S. metropolitan areas.",
        tags: ["StoryMaps", "Economic Development", "ArcGIS Pro", "Geodatabase", "Dashboard Design", "Defense"],
        links: [],
        coord: { lat: "42.3398°N", lon: "71.0892°W", label: "Boston, MA", note: "research base" },
        status: "Active",
        preview: null,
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
    description: "Resilience isn't just a modeling problem. It's a listening problem. Working with communities to understand what they actually face, not what we assume they face, and building tools that serve their real needs.",
    projects: [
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
