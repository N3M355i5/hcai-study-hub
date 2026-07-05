"use client";

import { useState } from "react";

const levels = [
  { level: 0, name: "No automation", desc: "Human performs entire task" },
  { level: 1, name: "Decision support", desc: "AI suggests, human decides" },
  { level: 2, name: "Shared control", desc: "AI acts, human monitors & can override" },
  { level: 3, name: "Supervised autonomy", desc: "AI acts, human intervenes on exception" },
  { level: 4, name: "High autonomy", desc: "AI acts; human reviews periodically" },
  { level: 5, name: "Full autonomy", desc: "No human in the loop" },
];

const examples: Record<number, string> = {
  0: "Manual lead research in spreadsheets",
  1: "AI suggests companies; marketer picks",
  2: "Sales funnel scores & explains; marketer approves/rejects",
  3: "Auto-filter spam; user checks quarantine",
  4: "Algorithmic trading with daily audit",
  5: "Autonomous weapon — no veto (NOT HCAI)",
};

export function AutomationLevelsVisual() {
  const [level, setLevel] = useState(2);

  return (
    <div className="card p-6">
      <h3 className="mb-1 text-lg font-semibold text-ink">Levels of Automation</h3>
      <p className="mb-6 text-sm text-ink-muted">
        HCAI typically targets L2–L3: meaningful human oversight without giving up AI benefits.
      </p>

      <input
        type="range"
        min={0}
        max={5}
        step={1}
        value={level}
        onChange={(e) => setLevel(Number(e.target.value))}
        className="mb-4 h-3 w-full cursor-pointer appearance-none rounded-full bg-gradient-to-r from-sky-200 via-emerald-300 to-rose-300 accent-brand"
      />

      <div className="mb-4 flex justify-between text-xs text-ink-faint">
        {levels.map((l) => (
          <span key={l.level} className={level === l.level ? "font-bold text-brand" : ""}>
            L{l.level}
          </span>
        ))}
      </div>

      <div
        className={`rounded-xl border p-5 transition ${
          level <= 3
            ? "border-emerald-200 bg-emerald-50"
            : "border-rose-200 bg-rose-50"
        }`}
      >
        <p className="text-sm font-semibold text-ink">
          Level {level}: {levels[level].name}
        </p>
        <p className="mt-1 text-sm text-ink-muted">{levels[level].desc}</p>
        <p className="mt-3 rounded-lg bg-white/70 p-3 text-sm text-ink">
          <strong>Example:</strong> {examples[level]}
        </p>
      </div>
    </div>
  );
}
