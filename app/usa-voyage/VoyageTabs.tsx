"use client";

import { useState } from "react";
import ProfessorTable from "./ProfessorTable";
import TodoLists from "./TodoLists";

const categories = ["Professional PhD", "Teaching", "Others"];
const tabs = [...categories, "To-Do"];

export default function VoyageTabs() {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-10">
      <div role="tablist" aria-label="USA Voyage" className="flex flex-wrap justify-center gap-2">
        {tabs.map((t, i) => (
          <button
            key={t}
            type="button"
            role="tab"
            id={`voyage-tab-${i}`}
            aria-selected={active === i}
            aria-controls="voyage-panel"
            onClick={() => setActive(i)}
            className={"rounded-full px-5 py-2 text-sm font-semibold transition-colors " + (active === i ? "bg-navy-700 text-white" : "bg-navy-50 text-navy-700 hover:bg-navy-100")}
          >
            {t}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="voyage-panel" aria-labelledby={`voyage-tab-${active}`} className="mt-6 min-h-32 rounded-2xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-navy-700">{tabs[active]}</h2>
        {tabs[active] === "To-Do" ? (
          <TodoLists categories={categories} />
        ) : tabs[active] === "Professional PhD" ? (
          <ProfessorTable />
        ) : (
          <p className="mt-2 text-gray-600">Details coming soon.</p>
        )}
      </div>
    </div>
  );
}
