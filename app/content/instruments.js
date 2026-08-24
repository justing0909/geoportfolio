// ── Instruments: software and pipelines built in the course of research ──
// Shape: { name, desc, link, year }
//   link — may be null where there is no public source
//   year — may be null/omitted; the year is simply not rendered when absent
//
// TODO(justin): the four entries below have no year set yet. Fill them in and
// add source links where the repos are public.

export const toolsAndMethods = [
  { name: "FastMCP Server — Maine Community Data", desc: "MCP server integrating Google Sheets community resilience data for AI-assisted municipal research", link: null, year: "2025" },
  { name: "Agentic AI EdTech Chatbot", desc: "RAG-based agentic system using open-source LLMs to answer queries from course materials", link: "https://github.com/justing0909/agentic_ai_edtech_chatbot", year: "2025" },
  { name: "ArcGIS Online Auto-Update Pipeline", desc: "Python package for real-time feature layer updates via external APIs", link: "https://github.com/justing0909/agol_auto_feature_layer", year: "2024" },
  { name: "MBTA Transit Delay Predictor", desc: "Bayesian and MLP models predicting transit delays from weather data", link: "https://github.com/justing0909/mbta_transit_delay_predictor", year: "2024" },
  { name: "Nighttime Lights Outage Pipeline", desc: "Python and Google Earth Engine pipeline over VIIRS Black Marble and EAGLE-I outage data, with a companion script for reconciling PSPS circuit geometry against county-level aggregates", link: null, year: null },
  { name: "NAIP Tile Review Tool", desc: "STAC fetch plus a local HTML review sheet for per-tile labeling of NAIP imagery", link: null, year: null },
  { name: "AGOL Batch Publishing Pipeline", desc: "arcpy pipeline publishing roughly 48 state-level GeoJSONs as ArcGIS Online hosted feature layers", link: null, year: null },
  { name: "OpenAlex Coauthorship Graph", desc: "Script building coauthorship and connection graphs from the OpenAlex API", link: null, year: null },
];
