import { useEffect, useMemo, useState } from "react";
import { Activity, Bell, BrainCircuit, Cloud, Cpu, Gauge, LockKeyhole, Menu, Settings2, ShieldCheck, Wifi } from "lucide-react";
import { AgentCard } from "./components/AgentCard";
import { CoreOrb } from "./components/CoreOrb";
import { SettingsPanel } from "./components/SettingsPanel";
import { agents, events, routes } from "./data";
import { useBranding } from "./lib/useBranding";

export function App() {
  const { branding, setBranding } = useBranding();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [now, setNow] = useState(new Date());
  const [activeTab, setActiveTab] = useState("Overview");

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const date = useMemo(() => new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "2-digit", month: "short" }).format(now), [now]);
  const time = now.toLocaleTimeString("en-GB", { hour12: false });
  const leftAgents = agents.slice(0, 3);
  const rightAgents = agents.slice(3);

  return (
    <main className={branding.compact ? "app compact" : "app"}>
      <div className="noise" />
      <header className="topbar">
        <div className="brand"><div className="brand-mark"><BrainCircuit /></div><div><strong>{branding.name}<em> OS</em></strong><small>PERSONAL INTELLIGENCE SYSTEM</small></div></div>
        <nav>{["Overview", "Agents", "Models", "Automations"].map((tab) => <button key={tab} className={activeTab === tab ? "active" : ""} onClick={() => setActiveTab(tab)}>{tab}</button>)}</nav>
        <div className="top-actions"><span className="connection"><Wifi size={14} /> CORE ONLINE</span><button aria-label="Notifications"><Bell size={18} /></button><button onClick={() => setSettingsOpen(true)} aria-label="Open settings"><Settings2 size={18} /></button><button className="mobile-menu" aria-label="Menu"><Menu size={18} /></button></div>
      </header>

      <div className="status-strip">
        <span><i /> {date.toUpperCase()} · {time}</span>
        <span><Cpu /> LOCAL NODE 31%</span>
        <span><Cloud /> CLOUD ROUTES 3</span>
        <span><ShieldCheck /> POLICY ENFORCED</span>
      </div>

      <section className="command-grid">
        <div className="agent-column left">{leftAgents.map((agent, index) => <AgentCard key={agent.id} agent={agent} index={index} />)}</div>
        <CoreOrb name={branding.name} listening={listening} onToggle={() => setListening((value) => !value)} />
        <div className="agent-column right">{rightAgents.map((agent, index) => <AgentCard key={agent.id} agent={agent} index={index + 3} />)}</div>
      </section>

      <section className="lower-grid">
        <article className="panel activity-panel">
          <div className="panel-head"><span><Activity /> LIVE ACTIVITY</span><small>EVENT STREAM</small></div>
          <div className="event-list">{events.map((event) => <div className="event" key={event.id}><time>{event.time}</time><i className={event.level} /><strong>{event.source}</strong><p>{event.message}</p></div>)}</div>
        </article>

        <article className="panel routing-panel">
          <div className="panel-head"><span><Gauge /> MODEL ROUTING</span><small>PER AGENT</small></div>
          <div className="route-list">{routes.map((route) => <div className="route" key={route.agent}><span>{route.agent}<small>{route.provider}</small></span><strong>{route.model}</strong><em className={route.location}><Cpu size={11} />{route.location}</em></div>)}</div>
        </article>

        <article className="panel policy-panel">
          <div className="panel-head"><span><LockKeyhole /> PERMISSIONS</span><small>LEAST PRIVILEGE</small></div>
          <div className="risk-meter"><span>READ</span><span>DRAFT</span><span>ACT</span><span>SENSITIVE</span></div>
          <div className="policy-stat"><strong>12</strong><span>automatic<br /><small>read-only tools</small></span></div>
          <div className="policy-stat warning"><strong>1</strong><span>awaiting approval<br /><small>desktop write</small></span></div>
        </article>
      </section>

      <footer><span>SESSION <strong>04:18:32</strong></span><span>LATENCY <strong>86 ms</strong></span><span>EVENTS <strong>2,481</strong></span><p>Models propose. Policy decides. Tools execute.</p></footer>
      <SettingsPanel open={settingsOpen} branding={branding} onChange={setBranding} onClose={() => setSettingsOpen(false)} />
      {settingsOpen && <button className="backdrop" aria-label="Close settings" onClick={() => setSettingsOpen(false)} />}
    </main>
  );
}
