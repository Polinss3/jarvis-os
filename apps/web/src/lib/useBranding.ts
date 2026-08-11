import { useEffect, useState } from "react";
import type { Branding } from "../types";

const fallback: Branding = { name: "JARVIS", accent: "#35f2d0", compact: false };

export function useBranding() {
  const [branding, setBranding] = useState<Branding>(() => {
    const saved = localStorage.getItem("jarvis.branding");
    return saved ? { ...fallback, ...JSON.parse(saved) } : fallback;
  });

  useEffect(() => {
    localStorage.setItem("jarvis.branding", JSON.stringify(branding));
    document.documentElement.style.setProperty("--accent", branding.accent);
  }, [branding]);

  return { branding, setBranding };
}
