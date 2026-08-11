import type { Agent, EventItem, ModelRoute } from "./types";

export const agents: Agent[] = [
  { id: "supervisor", name: "Supervisor", role: "Planning & delegation", status: "working", model: "GPT · cloud", activity: "Coordinating active tasks", progress: 74 },
  { id: "research", name: "Research", role: "Web & documents", status: "online", model: "Claude · cloud", activity: "Monitoring sources" },
  { id: "finance", name: "Finance", role: "Read-only analysis", status: "standby", model: "Qwen · local", activity: "Awaiting request" },
  { id: "home", name: "Home", role: "Home Assistant", status: "online", model: "Qwen · local", activity: "19 entities available" },
  { id: "desktop", name: "Desktop", role: "Computer control", status: "attention", model: "Gemini · cloud", activity: "Approval required" },
  { id: "developer", name: "Developer", role: "Code & infrastructure", status: "working", model: "Codex · cloud", activity: "Running checks", progress: 42 },
];

export const events: EventItem[] = [
  { id: "e1", time: "13:42:18", source: "Supervisor", message: "Plan split into three bounded tasks", level: "success" },
  { id: "e2", time: "13:41:56", source: "Policy", message: "Desktop write action requires approval", level: "warning" },
  { id: "e3", time: "13:41:30", source: "Home", message: "Environment snapshot refreshed", level: "info" },
  { id: "e4", time: "13:40:12", source: "Gateway", message: "Local model endpoint healthy · 31 ms", level: "success" },
];

export const routes: ModelRoute[] = [
  { agent: "Supervisor", provider: "OpenAI", model: "GPT", location: "cloud" },
  { agent: "Research", provider: "Anthropic", model: "Claude", location: "cloud" },
  { agent: "Private memory", provider: "Ollama", model: "Qwen", location: "local" },
  { agent: "Home", provider: "vLLM", model: "Qwen", location: "local" },
];
