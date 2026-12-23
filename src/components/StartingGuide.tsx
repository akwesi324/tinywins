"use client";
// The Masked Group starting guide, for Next.js apps: opens once per person on this device after sign-in.
// © Masked Group 2026. All rights reserved.
import { useEffect } from "react";
import { startGuide } from "@/lib/masked-guide";

export type GuideStep = { title: string; body: string; target?: string };

export default function StartingGuide({ id, accent, steps }: { id: string; accent: string; steps: GuideStep[] }) {
  useEffect(() => {
    const cfg = { id, accent, steps };
    const t = setTimeout(() => startGuide(cfg), 700);
    const again = () => startGuide({ ...cfg, force: true });
    addEventListener("masked-guide:replay", again);
    return () => { clearTimeout(t); removeEventListener("masked-guide:replay", again); };
  }, [id, accent, steps]);
  return null;
}

/** Reopens the guide. Put it near Sign out. */
export function GuideButton({ className }: { className?: string }) {
  return <button type="button" data-guide-replay className={className} onClick={() => dispatchEvent(new Event("masked-guide:replay"))}>Guide</button>;
}
