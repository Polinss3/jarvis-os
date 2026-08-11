import { Mic, Pause, Radio } from "lucide-react";

interface Props {
  name: string;
  listening: boolean;
  onToggle: () => void;
}

export function CoreOrb({ name, listening, onToggle }: Props) {
  return (
    <section className="core-stage" aria-label={`${name} core`}>
      <div className="orbit orbit-a" />
      <div className="orbit orbit-b" />
      <div className="orbit orbit-c" />
      <button className={`core ${listening ? "is-listening" : ""}`} onClick={onToggle} aria-label={listening ? "Pause listening" : "Start listening"}>
        <span className="core-grid" />
        <span className="core-ring ring-one" />
        <span className="core-ring ring-two" />
        <span className="core-ring ring-three" />
        <span className="core-content">
          {listening ? <Radio size={20} /> : <Mic size={20} />}
          <strong>{name}</strong>
          <small>{listening ? "LISTENING" : "STANDBY"}</small>
        </span>
      </button>
      <div className="core-status"><span className="pulse-dot" /> SYSTEM NOMINAL <Pause size={11} /></div>
    </section>
  );
}
