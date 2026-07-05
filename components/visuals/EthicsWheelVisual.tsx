"use client";

import { useState } from "react";

const pillars = [
  { id: "accountability", label: "Accountability", desc: "Clear ownership when AI causes harm" },
  { id: "responsibility", label: "Responsibility", desc: "Obligation to act ethically throughout lifecycle" },
  { id: "transparency", label: "Transparency", desc: "Explainable decisions and open processes" },
  { id: "fairness", label: "Fairness", desc: "Equitable outcomes across groups" },
  { id: "privacy", label: "Privacy", desc: "Data minimization and user control" },
  { id: "safety", label: "Safety", desc: "Prevent physical and psychological harm" },
];

export function EthicsWheelVisual() {
  const [active, setActive] = useState(pillars[0]);

  return (
    <div className="card p-6">
      <h3 className="mb-1 text-lg font-semibold text-ink">Responsible AI Pillars</h3>
      <p className="mb-6 text-sm text-ink-muted">
        Click each pillar — maps to Dignum&apos;s Responsible AI and course ART framework.
      </p>
      <div className="flex flex-wrap gap-2">
        {pillars.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActive(p)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              active.id === p.id
                ? "bg-brand text-white shadow-md"
                : "bg-slate-100 text-ink-muted hover:bg-slate-200"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="mt-6 rounded-xl border border-brand/20 bg-brand-light/50 p-5">
        <p className="text-lg font-semibold text-brand-dark">{active.label}</p>
        <p className="mt-2 text-ink-muted">{active.desc}</p>
      </div>
    </div>
  );
}
