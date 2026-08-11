import { X } from "lucide-react";
import type { Branding } from "../types";

interface Props {
  open: boolean;
  branding: Branding;
  onChange: (value: Branding) => void;
  onClose: () => void;
}

export function SettingsPanel({ open, branding, onChange, onClose }: Props) {
  return (
    <aside className={`settings ${open ? "open" : ""}`} aria-hidden={!open}>
      <div className="settings-head"><div><small>INTERFACE</small><h2>Personalization</h2></div><button onClick={onClose} aria-label="Close settings"><X /></button></div>
      <label>Assistant name<input value={branding.name} maxLength={18} onChange={(event) => onChange({ ...branding, name: event.target.value || "JARVIS" })} /></label>
      <label>Accent color<div className="color-row"><input type="color" value={branding.accent} onChange={(event) => onChange({ ...branding, accent: event.target.value })} /><code>{branding.accent.toUpperCase()}</code></div></label>
      <label className="switch-row"><span><strong>Compact density</strong><small>Fit more telemetry on screen</small></span><input type="checkbox" checked={branding.compact} onChange={(event) => onChange({ ...branding, compact: event.target.checked })} /></label>
      <div className="settings-note"><strong>Theme contract</strong><p>Branding is token-based. A future plugin can replace typography, panels, motion and the central visualization without changing orchestration.</p></div>
    </aside>
  );
}
