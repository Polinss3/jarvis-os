export type Status = "online" | "working" | "standby" | "attention";

export interface Agent {
  id: string;
  name: string;
  role: string;
  status: Status;
  model: string;
  activity: string;
  progress?: number;
}

export interface EventItem {
  id: string;
  time: string;
  source: string;
  message: string;
  level: "info" | "success" | "warning";
}

export interface ModelRoute {
  agent: string;
  provider: string;
  model: string;
  location: "cloud" | "local";
}

export interface Branding {
  name: string;
  accent: string;
  compact: boolean;
}
