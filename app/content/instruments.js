// ── Instruments: software and pipelines built in the course of research ──
// Shape: { name, desc, link, year }
//   link — may be null where there is no public source
//   year — may be null/omitted; the year is simply not rendered when absent
//
// Ordered newest first.

export const toolsAndMethods = [
  { name: "Nighttime Lights Outage Pipeline", desc: "Python and Google Earth Engine pipeline over VIIRS Black Marble and EAGLE-I outage data, with a companion script for reconciling PSPS circuit geometry against county-level aggregates", link: null, year: "2026" },
  { name: "AGOL Batch Publishing Pipeline", desc: "arcpy pipeline publishing roughly 48 state-level GeoJSONs as ArcGIS Online hosted feature layers", link: null, year: "2026" },
  { name: "Multi-Agent Orchestration Prototype", desc: "Prototype using retrieval-augmented generation over local LLMs to simulate role-based collaboration and escalation between employees, for internal question-answering workflows at Enodia", link: null, year: null },
  { name: "Agentic AI EdTech Chatbot", desc: "RAG-based agentic system using open-source LLMs to answer queries from course materials", link: "https://github.com/justing0909/agentic_ai_edtech_chatbot", year: "2025" },
  { name: "MBTA Transit Delay Predictor", desc: "Bayesian and MLP models predicting transit delays from weather data", link: "https://github.com/justing0909/mbta_transit_delay_predictor", year: "2025" },
  { name: "FastMCP Server: Maine Community Data", desc: "MCP server integrating Google Sheets community resilience data for AI-assisted municipal research", link: null, year: "2025" },
  { name: "ArcGIS Online Auto-Update Pipeline", desc: "Python package for real-time feature layer updates via external APIs", link: "https://github.com/justing0909/agol_auto_feature_layer", year: "2024" },
];
