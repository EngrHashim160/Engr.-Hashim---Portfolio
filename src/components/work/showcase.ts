import { getPosts } from "@/app/utils/utils";
import type { ShowcaseProject } from "./ProjectExplorer";
const technologyDetails: Record<string, [string, string]> = {
  "ghl-subaccount-ai-agent": ["GoHighLevel", "GoHighLevel / AI agent"],
  "home-services-voice-receptionist": ["Voice AI", "Voice AI / CRM / Booking calendar"],
  "rag-finance-application": ["RAG", "Retrieval-augmented generation"],
  "langgraph-agentic-chatbot": ["LangGraph", "LangGraph / LangChain / Groq / Streamlit"],
  "intake-voice-agent": ["LiveKit", "LiveKit / Deepgram / Groq / FastAPI"],
  "hermes-ai-agent-infrastructure": ["Docker", "Hermes / Docker / Cloudflare / PostgreSQL"],
  "crm-copilot-mcp-integration": ["MCP", "Claude / MCP / OpenClaw / HubSpot"],
  "ai-travel-agent-automation": ["OpenClaw", "OpenClaw / n8n / Tavily / Notion"],
  "marketing-intelligence-platform": ["n8n", "n8n / Google Ads / Airtable / OpenRouter"],
  "ai-smart-agriculture-mobile-app": ["Flutter", "Flutter / REST APIs / ML / Computer Vision"],
  "youtube-automation-agents": ["OpenClaw", "OpenClaw / YouTube / Agent orchestration"],
  "automated-career-blog-engine": ["n8n", "n8n / LLMs / WordPress"],
};
const featured = ["ghl-subaccount-ai-agent", "home-services-voice-receptionist", "rag-finance-application", "jarvis-ai-operations-assistant", "business-operations-suite", "ai-recruitment-resume-analysis", "meeting-intelligence-action-system", "hospitality-booking-operations", "make-master-flow-stripe-event-router"];
export function getShowcaseProjects(): ShowcaseProject[] {
 return getPosts(["src", "app", "work", "projects"]).map(p => ({
 slug:p.slug, title:p.metadata.title, summary:p.metadata.summary,
 category:p.slug === "ai-smart-agriculture-mobile-app" || p.slug === "marketing-intelligence-platform" ? "AI Applications" : p.metadata.tag || "AI & Agents",
 image:p.metadata.images[0] || "",
 visualType: /\.(png|jpe?g)$/i.test(p.metadata.images[0] || "") ? "Original workflow screenshot" : p.slug === "business-operations-suite" ? "Representative workflow map" : (p.metadata.images[0] || "").includes("/cover-") ? "Documented architecture" : "Source-based workflow map",
 technologies: technologyDetails[p.slug]?.[1] || (p.content.match(/## (?:Tech Stack|Technologies)\s+([^#]+)/)?.[1] || "").replace(/[\n*]/g," ").trim().slice(0,150),
 platform:technologyDetails[p.slug]?.[0] || (p.metadata.tag === "Make.com" ? "Make.com" : p.metadata.tag === "n8n" || p.metadata.tag === "Business Operations" || featured.includes(p.slug) || /voice-transcription|email-triage/.test(p.slug) ? "n8n" : "AI / Full Stack"),
 })).sort((a,b) => { const ai=featured.indexOf(a.slug), bi=featured.indexOf(b.slug); return (ai<0?100:ai)-(bi<0?100:bi) || a.title.localeCompare(b.title); });
}
export function getFeaturedProjects() { const all=getShowcaseProjects(); return featured.map(s=>all.find(p=>p.slug===s)).filter((p):p is ShowcaseProject=>Boolean(p)); }
