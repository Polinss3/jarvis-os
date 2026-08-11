import { Bot, CircleAlert, CircleCheck, LoaderCircle, Moon } from "lucide-react";
import type { Agent } from "../types";

const icons = {
  online: CircleCheck,
  working: LoaderCircle,
  standby: Moon,
  attention: CircleAlert,
};

export function AgentCard({ agent, index }: { agent: Agent; index: number }) {
  const StatusIcon = icons[agent.status];
  return (
    <article className={`agent-card status-${agent.status}`} style={{ "--delay": `${index * 70}ms` } as React.CSSProperties}>
      <div className="agent-number">{String(index + 1).padStart(2, "0")}</div>
      <div className="agent-icon"><Bot size={18} /></div>
      <div className="agent-copy">
        <div className="agent-title"><strong>{agent.name}</strong><StatusIcon size={13} /></div>
        <span>{agent.role}</span>
        <small>{agent.model}</small>
        <p>{agent.activity}</p>
        {agent.progress !== undefined && <div className="progress"><i style={{ width: `${agent.progress}%` }} /></div>}
      </div>
    </article>
  );
}
