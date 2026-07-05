"use client";

import { useState } from "react";

const quadrants = [
  {
    id: "q1",
    label: "Low automation\nHigh control",
    color: "bg-sky-100 border-sky-300",
    example: "Manual spreadsheets, human-only decisions",
    hcai: false,
  },
  {
    id: "q2",
    label: "High automation\nHigh control",
    color: "bg-emerald-100 border-emerald-400",
    example: "Spam filter + override, AI writing assistant with edit",
    hcai: true,
  },
  {
    id: "q3",
    label: "Low automation\nLow control",
    color: "bg-slate-100 border-slate-300",
    example: "Opaque manual bureaucracy",
    hcai: false,
  },
  {
    id: "q4",
    label: "High automation\nLow control",
    color: "bg-rose-100 border-rose-300",
    example: "Fully autonomous systems with no human veto",
    hcai: false,
  },
];

const scenarios = [
  { name: "Gmail spam filter", quadrant: 1, x: 75, y: 75 },
  { name: "Autonomous weapon", quadrant: 3, x: 85, y: 15 },
  { name: "Medical AI + doctor review", quadrant: 1, x: 70, y: 80 },
  { name: "Credit auto-decision (no appeal)", quadrant: 3, x: 90, y: 10 },
];

export function HCAIFrameworkVisual() {
  const [automation, setAutomation] = useState(65);
  const [control, setControl] = useState(70);
  const [selectedScenario, setSelectedScenario] = useState<number | null>(null);

  const isHcaiZone = automation >= 50 && control >= 50;

  return (
    <div className="card p-6">
      <h3 className="mb-1 text-lg font-semibold text-ink">
        Interactive HCAI Framework
      </h3>
      <p className="mb-6 text-sm text-ink-muted">
        Drag sliders to place a system. HCAI sweet spot: high automation AND high
        human control.
      </p>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="relative aspect-square rounded-2xl border-2 border-slate-200 bg-gradient-to-br from-slate-50 to-white p-4">
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-slate-200" />
          <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-slate-200" />
          <span className="absolute left-2 top-2 text-xs font-medium text-ink-faint">
            Human control →
          </span>
          <span className="absolute bottom-2 right-2 text-xs font-medium text-ink-faint">
            Automation →
          </span>
          {isHcaiZone && (
            <div className="absolute right-0 top-0 h-1/2 w-1/2 rounded-tr-2xl bg-emerald-50/80 ring-2 ring-emerald-300/50" />
          )}
          <div
            className="absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand shadow-lg ring-4 ring-brand/20 transition-all duration-300"
            style={{
              left: `${control}%`,
              bottom: `${automation}%`,
            }}
          />
          {scenarios.map((s, i) => (
            <button
              key={s.name}
              type="button"
              onClick={() => {
                setSelectedScenario(i);
                setAutomation(s.x);
                setControl(s.y);
              }}
              className={`absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow transition hover:scale-125 ${
                selectedScenario === i ? "bg-accent-amber" : "bg-accent-violet"
              }`}
              style={{ left: `${s.y}%`, bottom: `${s.x}%` }}
              title={s.name}
            />
          ))}
        </div>

        <div className="space-y-5">
          <div>
            <label className="mb-2 flex justify-between text-sm font-medium text-ink">
              <span>Automation level</span>
              <span className="text-brand">{automation}%</span>
            </label>
            <input
              type="range"
              min={0}
              max={100}
              value={automation}
              onChange={(e) => setAutomation(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-brand"
            />
          </div>
          <div>
            <label className="mb-2 flex justify-between text-sm font-medium text-ink">
              <span>Human control level</span>
              <span className="text-brand">{control}%</span>
            </label>
            <input
              type="range"
              min={0}
              max={100}
              value={control}
              onChange={(e) => setControl(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-brand"
            />
          </div>
          <div
            className={`rounded-xl border p-4 text-sm ${
              isHcaiZone
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-amber-200 bg-amber-50 text-amber-900"
            }`}
          >
            {isHcaiZone
              ? "✓ HCAI-aligned zone — high automation with meaningful human oversight."
              : "⚠ Outside HCAI sweet spot — consider increasing human control or reducing unchecked automation."}
          </div>
          <div className="flex flex-wrap gap-2">
            {scenarios.map((s, i) => (
              <button
                key={s.name}
                type="button"
                onClick={() => {
                  setSelectedScenario(i);
                  setAutomation(s.x);
                  setControl(s.y);
                }}
                className="btn-secondary text-xs"
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {quadrants.map((q) => (
          <div
            key={q.id}
            className={`rounded-xl border p-3 text-center text-xs ${q.color}`}
          >
            <p className="whitespace-pre-line font-medium">{q.label}</p>
            {q.hcai && (
              <span className="mt-1 inline-block text-emerald-700">★ HCAI</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
