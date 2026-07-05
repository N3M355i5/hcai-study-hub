"use client";

import { useState } from "react";

const metaphors = [
  {
    id: "agents",
    name: "Intelligent Agents",
    icon: "🤖",
    control: "Medium",
    automation: "High",
    example: "Calendar bot that schedules meetings autonomously",
    risk: "User may not understand what agent did on their behalf",
  },
  {
    id: "supertools",
    name: "Supertools",
    icon: "🔧",
    control: "High",
    automation: "Medium",
    example: "AI-assisted photo editor, Copilot in IDE",
    risk: "Lower — user drives each action",
    hcai: true,
  },
  {
    id: "teammates",
    name: "Teammates",
    icon: "🤝",
    control: "Medium",
    automation: "High",
    example: "Collaborative coding partner, co-pilot in cockpit",
    risk: "Role confusion — who is responsible?",
  },
  {
    id: "telebots",
    name: "Tele-bots",
    icon: "📡",
    control: "Medium",
    automation: "High",
    example: "Remote surgery robot, telepresence drone",
    risk: "Latency and accountability across distance",
  },
  {
    id: "control",
    name: "Control Centres",
    icon: "🎛️",
    control: "High",
    automation: "Very High",
    example: "Air traffic control, fleet monitoring dashboard",
    risk: "Alert fatigue if too many systems to monitor",
    hcai: true,
  },
  {
    id: "social",
    name: "Social Robots",
    icon: "🦾",
    control: "Low–Medium",
    automation: "High",
    example: "Home assistant with personality, care robot",
    risk: "Anthropomorphism → over-trust",
  },
];

export function DesignMetaphorsVisual() {
  const [selected, setSelected] = useState(metaphors[1]);

  return (
    <div className="card p-6">
      <h3 className="mb-1 text-lg font-semibold text-ink">Design Metaphors Explorer</h3>
      <p className="mb-6 text-sm text-ink-muted">
        Click each metaphor to compare control, automation, and HCAI fit.
      </p>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {metaphors.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelected(m)}
            className={`rounded-xl border p-3 text-left transition ${
              selected.id === m.id
                ? "border-brand bg-brand-light ring-2 ring-brand/20"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <span className="text-2xl">{m.icon}</span>
            <p className="mt-1 text-sm font-medium text-ink">{m.name}</p>
            {m.hcai && (
              <span className="mt-1 inline-block text-xs text-emerald-600">HCAI-friendly</span>
            )}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-surface-muted p-5">
        <h4 className="font-semibold text-ink">
          {selected.icon} {selected.name}
        </h4>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="text-sm">
            <span className="text-ink-faint">Human control:</span>{" "}
            <strong>{selected.control}</strong>
          </div>
          <div className="text-sm">
            <span className="text-ink-faint">Automation:</span>{" "}
            <strong>{selected.automation}</strong>
          </div>
        </div>
        <p className="mt-3 text-sm text-ink-muted">
          <strong>Example:</strong> {selected.example}
        </p>
        <p className="mt-2 text-sm text-amber-800">
          <strong>Risk:</strong> {selected.risk}
        </p>
      </div>
    </div>
  );
}
