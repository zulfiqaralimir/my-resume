"use client";

import { useState } from "react";
import states from "./us-states.json";

export default function UsMap() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState("");
  const active = hovered ?? selected;

  return (
    <div className="lg:flex lg:h-full lg:flex-col lg:justify-center">
      <p aria-live="polite" className="mb-3 text-center font-display text-2xl font-bold text-[#f2d27a]">
        {active || "Explore the states"}
      </p>
      <svg viewBox="0 0 975 610" className="h-auto w-full lg:min-h-0 lg:shrink" role="group" aria-label="Map of the United States">
        {states.map((s) => (
          <path
            key={s.name}
            d={s.d}
            aria-label={s.name}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(s.name)}
            onPointerLeave={() => setHovered(null)}
            onClick={() => setSelected(s.name)}
            strokeWidth={1.2}
            strokeLinejoin="round"
            className={"cursor-pointer stroke-[#f2d27a] transition-colors " + (active === s.name ? "fill-[#d4a73a]" : "fill-[#d4a73a]/15")}
          >
            <title>{s.name}</title>
          </path>
        ))}
      </svg>
      <select
        aria-label="Choose a state"
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        className="mt-4 block shrink-0 self-center rounded-lg border border-white/40 bg-navy-800 px-3 py-2 text-sm text-white"
      >
        <option value="">Select a state…</option>
        {states.map((s) => (
          <option key={s.name} value={s.name}>{s.name}</option>
        ))}
      </select>
    </div>
  );
}
