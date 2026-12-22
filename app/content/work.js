// ── Work entries, grouped by research theme ─────────────────────────────
// Edit content here; the rendering lives in app/components/GeoPortfolio.jsx.
//
// Theme shape:
//   id, numeral, accent, title, subtitle, description, projects[]
//   accent — the theme's colour. Tints each card's top rule and the theme
//            label, so a card's category is readable at a glance in the grid.
//            Use a palette variable from GeoPortfolio.jsx, not a raw hex.
//
// Project shape:
//   title    — project name
//   role     — the role held
//   org      — organization
//   year     — display string, e.g. "2025–Present"
//   summary — prose description.
//   linkOnly — optional. `true` keeps the summary and the note in this file
//              but off the page, leaving just title, role, links and status.
//              Set on entries whose paper is linked: the paper says it better.
//              Remove the flag to show the prose again.
//   note     — optional secondary line (citations, related outputs), rendered
//              small and italic under the summary
//   hidden   — optional. `true` keeps the entry in this file but off the page.
//              The site shows confirmed work only, so entries that are merely
//              in progress sit here until there is something citable. Remove
//              the flag to publish one.
//   tags     — string[]. NOTE: not currently rendered; the chips were dropped
//              for being visually busy. Kept here so they can be switched back
//              on in GeoPortfolio.jsx without retyping them.
//   coord    — NOTE: also not currently rendered. The ◈ locator line was
//              dropped in the same simplification. Kept for the same reason.
//   links    — { label, href }[]  (always an array; use [] for none)
//   coord    — { lat, lon, label, note } locator line
//   status   — prose status line. NOTE: the status badge is derived from this
//              string. "active"/"ongoing" → Active; "paper"/"preparation"/
//              "progress"/"review"/"submitted" → In Progress; anything else
//              → Completed.
//   preview  — null, or { type: "embed" | "image", hint, src? }.
//              An "image" preview renders only once `src` is set, so a preview
//              without one is simply not shown (no placeholder ships).

export const researchThemes = [
  {
    id: "understanding",
    numeral: "I",
    accent: "var(--accent-amber)",
    title: "Understanding the Earth",
    subtitle: "Satellite intelligence & geospatial AI",
    description: "Foundation models compress satellite imagery into dense numerical embeddings. I work out which of those dimensions carry the signal for a given task, and how far the signal stretches to infrastructure the models never trained on.",
    projects: [
      {
        linkOnly: true,
        title: "Infra-Bench CLS: A Global, Open-Source Benchmark for Critical Infrastructure Classification with Earth Observation Foundation Models",
        role: "Lead Author",
        org: "GeoAI and Earth Observation Research Group, George Mason University",
        year: "2026–Present",
        summary: "A global, open-source benchmark for classifying critical infrastructure from space: 18,756 tiles across seven continents, built on Sentinel-1 and Sentinel-2 imagery with OpenStreetMap-derived weak labels, covering 13 infrastructure classes. Across the ten classes reported in the preprint, the strongest of seven foundation model backbones reaches 57.9% macro F1 against a 39.2% ResNet-18 baseline. That average hides a wide spread by sector: airports reach 85.3%, train stations 82.1% and data centers 77.6%, while every power-sector class lands between 27.5% and 46.2%. Transport and compute read clearly from orbit; the grid does not.",
        note: "Submitted to Big Earth Data. The revision now under review collapses the three substation classes into one, giving eleven.",
        tags: ["Earth Observation", "Foundation Models", "Benchmarking", "Sentinel-1/2", "OpenStreetMap", "Critical Infrastructure"],
        links: [
          { label: "Preprint", href: "https://doi.org/10.48550/arXiv.2609.09482" },
          { label: "Code", href: "https://github.com/justing0909/infra-bench-cls" },
          { label: "Project Site", href: "https://justing0909.github.io/infra-bench-cls/" },
          { label: "Dataset", href: "https://doi.org/10.5281/zenodo.22118892" },
          { label: "Software DOI", href: "https://doi.org/10.5281/zenodo.22256967" },
        ],
        coord: { lat: "38.8315°N", lon: "77.3080°W", label: "George Mason University, Fairfax, VA", note: "research base" },
        status: "Preprint on arXiv · submitted to Big Earth Data, in review",
        preview: null,
      },
      {
        // Hidden until there is a citable output; the site shows confirmed work only.
        hidden: true,
        title: "Transmission Tower Detection at National Scale",
        role: "Co-First Author",
        org: "GeoAI and Earth Observation Research Group, George Mason University",
        year: "2026–Present",
        summary: "Deep learning detection of electricity transmission towers at national scale, with Ed Oughton at George Mason University. More to come.",
        tags: ["Deep Learning", "Object Detection", "Earth Observation", "Electricity Networks"],
        links: [],
        coord: { lat: "38.8315°N", lon: "77.3080°W", label: "George Mason University, Fairfax, VA", note: "research base" },
        status: "In progress",
        preview: null,
      },
      {
        linkOnly: true,
        title: "What on Earth is Google AlphaEarth?",
        role: "Lead Developer & Co-Author",
        org: "Sustainability and Data Sciences Lab, Northeastern University",
        year: "2026",
        summary: "Investigating interpretability of Google DeepMind's 64-dimensional AlphaEarth satellite embeddings, identifying which dimensions are most predictive for ESA WorldCover land cover classification. The embedding space turns out to be functionally organized but substantially redundant: land cover performance concentrates in a small subset of the 64 dimensions, and which dimensions carry that signal varies by class. Built a full-stack interactive dashboard (React/TypeScript, Python/Polars) for exploring 130K+ experimental records.",
        note: "Cited in Camps-Valls et al. (Nature Communications, 2026) as one of two examples of mechanistic interpretability revealing internal representations in Earth-system foundation models, alongside work on GraphCast; and in Stewart et al., \"Earth Embeddings\" (arXiv:2608.03410, 2026).",
        tags: ["GeoAI", "Foundation Models", "React/TypeScript", "Python/Polars", "Data Visualization"],
        links: [
          { label: "Paper", href: "https://doi.org/10.1109/TGRS.2026.3750104" },
          { label: "Preprint", href: "https://arxiv.org/abs/2603.16911" },
          { label: "Live App", href: "https://alpha-earth-viz.vercel.app" },
          { label: "App DOI", href: "https://doi.org/10.5281/zenodo.17728053" },
          { label: "Source", href: "https://github.com/justing0909/AlphaEarth_Viz" },
        ],
        coord: { lat: "42.3398°N", lon: "71.0892°W", label: "Boston, MA", note: "research base" },
        // The citation is carried on the status line because `linkOnly` hides
        // the note, and nothing in the linked paper tells a reader who has
        // since cited it. Full note (incl. Stewart et al.) is kept above.
        status: "Published in IEEE Transactions on Geoscience and Remote Sensing · cited in Nature Communications",
        preview: { type: "embed", hint: "Interactive dashboard" },
      },
      {
        linkOnly: true,
        title: "Mangrove Classification and Biomass Estimation in the Colombian Pacific",
        role: "Co-Author",
        org: "with Y.A. Garcés-Gómez, J.E. Arias-Reyes, and co-authors",
        year: "2026",
        summary: "Applying Google AlphaEarth Foundations embeddings and machine learning to mangrove classification and biomass estimation along the Colombian Pacific coast, using the same embedding space as the interpretability work but on one ecosystem instead of global land cover.",
        tags: ["AlphaEarth", "Mangroves", "Biomass Estimation", "Remote Sensing", "Machine Learning"],
        links: [
          { label: "Paper", href: "https://doi.org/10.3390/computers15070414" },
        ],
        coord: { lat: "4.0000°N", lon: "77.2000°W", label: "Colombian Pacific coast", note: "study region" },
        status: "Published in MDPI Computers",
        preview: null,
      },
      {
        title: "Encyclopedia of GIS: Chapter Revisions",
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
    accent: "var(--accent-moss-light)",
    title: "Networks, Interdependence, & Cascading Risk",
    subtitle: "Infrastructure systems & failure propagation",
    description: "A downed power line becomes a water outage becomes a shelter crisis. I map those dependencies to find the chokepoints where a single failure travels furthest.",
    projects: [
      {
        title: "Nighttime Lights Verification of Power Shutoff Events",
        role: "Coauthor",
        org: "with the NASA Jet Propulsion Laboratory",
        year: "2026",
        summary: "Built a Python and Google Earth Engine pipeline over VIIRS Black Marble nighttime lights (VNP46A2) and EAGLE-I outage data to test whether nighttime lights can independently verify California Public Safety Power Shutoff de-energization events, using CPUC post-event reports as ground truth. Validated on Hurricane Beryl in Houston, then applied to the SDG&E December 2024 PSPS event. County-level correlation is strong for the hurricane (r ≈ −0.76) and collapses for PSPS events (r ≈ 0.02). The gap is one of resolution: shutoffs de-energize small rural pockets inside large counties whose bright urban cores dominate the county-level signal.",
        note: "Part of the NASA Disasters Program PRISM-grid effort. This analysis is one component of \"Science for a world of socio-ecological-technological systems: Quantifying and qualifying multi-hazard risk for power grid resilience,\" a twelve-author collaboration led by Ryan McGranaghan at NASA's Jet Propulsion Laboratory, presented at AGU Fall Meeting 2026.",
        tags: ["Google Earth Engine", "VIIRS Black Marble", "Python", "EAGLE-I", "Power Grid", "NASA Disasters"],
        links: [],
        coord: { lat: "32.7157°N", lon: "117.1611°W", label: "San Diego County, CA", note: "PSPS study area" },
        status: "Active · circuit-level analysis underway",
        preview: null,
      },
      {
        title: "Cascading Infrastructure Failure Modeling",
        role: "Co-Founder and GIS Lead",
        org: "Enodia Inc.",
        year: "2025–Present",
        summary: "Animated simulations in ArcGIS Online showing how hurricane scenarios propagate through coupled power and water networks. The models locate chokepoints where losing one circuit takes out water supply, school power, and residential service together. Completed the NSF Regional I-Corps Spark Program and ran customer discovery with Maine municipalities.",
        tags: ["ArcGIS Online", "Network Analysis", "Cascading Failures", "Customer Discovery", "NSF I-Corps"],
        links: [],
        coord: { lat: "43.6667°N", lon: "70.2500°W", label: "Portland, ME", note: "case study subject" },
        status: "Active · proprietary methodology",
        preview: { type: "image", hint: "Animated simulation still" },
      },
      {
        // Hidden until there is a citable output; the site shows confirmed work only.
        hidden: true,
        title: "Rail Network Resilience and Service Extension",
        role: "Research Assistant",
        org: "Sustainability and Data Sciences Lab, Northeastern University",
        year: "2025–Present",
        summary: "Modeling Amtrak as a subgraph of the U.S. freight rail network and computing betweenness centrality across it, to work out where service extensions buy the most under a fixed budget. The objective weighs population served against resilience to weather extremes.",
        tags: ["Network Analysis", "Betweenness Centrality", "Rail Networks", "Climate Resilience", "Optimization"],
        links: [],
        coord: { lat: "42.3398°N", lon: "71.0892°W", label: "Boston, MA", note: "research base" },
        status: "In progress",
        preview: null,
      },
      {
        title: "MBTA Commuter Rail Network Modeling",
        role: "Digital Solutions Co-op",
        org: "Keolis Commuter Services",
        year: "2023",
        summary: "Extended a real-time Python pipeline in Azure that handles track changes across the MBTA Commuter Rail, cross-referencing Amtrak and MBTA schedules. Built a NetworkX graph model on Dijkstra's algorithm, and the framework for integrating South Coast Rail. The XML transformations cover 135 stations and improved scheduling accuracy for 81K+ daily passengers.",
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
    accent: "var(--accent-leather-light)",
    title: "Building with Communities",
    subtitle: "Participatory resilience & stakeholder engagement",
    description: "A model can rank which assets fail first. It can't say what losing them does to the people who depend on them, so these projects start from what communities report facing and build the assessment around those answers.",
    projects: [
      {
        title: "Defense Industrial Base Geospatial Analysis",
        role: "Research Data Analyst",
        org: "Defense Industrial Base Institute, Northeastern University",
        year: "2025–Present",
        summary: "StoryMaps that put infrastructure and economic development findings in a form that state and local policymakers can act on, combining quantitative and qualitative analysis across 5+ state engagements. The furthest-along engagement was presented to a state secretary of commerce. Also building the database infrastructure the institute needs as it grows, including handling CUI data across teams. Earlier work built a geodatabase of 300+ U.S. shipyards and repair facilities with 10+ analytical attributes per site, an interactive ArcGIS Dashboard for internal stakeholders, and geospatial data sharing across 20+ users, plus cleaning and visualizing social capital investment data across U.S. metropolitan areas.",
        tags: ["StoryMaps", "Economic Development", "ArcGIS Pro", "Geodatabase", "Dashboard Design", "Defense"],
        links: [],
        coord: { lat: "42.3398°N", lon: "71.0892°W", label: "Boston, MA", note: "research base" },
        status: "Active",
        preview: null,
      },
      {
        title: "Caribbean Community Resilience Assessment",
        role: "Undergraduate Research Assistant",
        org: "Global Resilience Institute, Northeastern University",
        year: "2025",
        summary: "Collected baseline resilience indicators (transportation, public safety, urbanism) using the I-RES methodology, across three communities in St. Thomas, USVI and sites in Dominica and Barbados. Built an animated population migration timeline from U.S. Census data, developed StoryMaps on Caribbean infrastructure challenges, and helped plan collaborative sessions that fed local stakeholder input into the assessments.",
        tags: ["StoryMaps", "Census Data", "Community Engagement", "I-RES"],
        links: [{ label: "St. Thomas, USVI Collection", href: "https://storymaps.arcgis.com/collections/9408c159e82f4b1c889cc9462d1a12b0" },
                { label: "Coulibistrie, Dominica StoryMap", href: "https://storymaps.arcgis.com/stories/1b49c1a74cab42b8b7897044cf8501d2" },
                { label: "Crab Hill, Barbados StoryMap", href: "https://storymaps.arcgis.com/stories/d0081be96ae64e3d8a01f27e9c5214f9" },
                { label: "Pile Bay, Barbados StoryMap", href: "https://storymaps.arcgis.com/stories/6dccd4993a1d4b01a07fd4628ce84c71" }],
        coord: { lat: "18.3358°N", lon: "64.9307°W", label: "St. Thomas, USVI", note: "field site" },
        status: "Completed",
        preview: { type: "image", hint: "StoryMap & population timeline" },
      },
      {
        title: "3D Digital Heritage: Porto Novo, Benin",
        role: "Informatics Co-op, GIS Focus",
        org: "Northeastern University Library",
        year: "2024",
        summary: "Created a 3D panorama tour of Porto Novo, Benin for the African Built Heritage Hub using 3DVista. Processed LiDAR point cloud data into mesh layers for urban-scale 3D models in ArcGIS Online. The maps were exhibited at Northeastern.",
        tags: ["3DVista", "LiDAR", "Point Clouds", "ArcGIS Online", "Digital Heritage"],
        links: [{ label: "African Built Heritage Digital Hub", href: "https://african-built-heritage-nu.hub.arcgis.com/" }],
        coord: { lat: "6.4969°N", lon: "2.6289°E", label: "Porto Novo, Benin", note: "subject location" },
        status: "Completed",
        preview: { type: "image", hint: "3D panorama & LiDAR model" },
      },
    ],
  },
];
