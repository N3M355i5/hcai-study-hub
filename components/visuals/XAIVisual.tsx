"use client";

import { useState } from "react";

const methods = [
  {
    id: "lime",
    name: "LIME",
    scope: "Local",
    type: "Model-agnostic",
    best: "Explaining a single prediction quickly",
    limit: "Can be unstable across similar inputs",
  },
  {
    id: "shap",
    name: "SHAP",
    scope: "Local & Global",
    type: "Model-agnostic",
    best: "Consistent feature attribution (Shapley values)",
    limit: "Computationally expensive for large models",
  },
  {
    id: "tree",
    name: "Decision Tree",
    scope: "Global + Local",
    type: "Intrinsically interpretable",
    best: "Readable rules, regulatory-friendly",
    limit: "Less accurate for complex patterns",
  },
  {
    id: "counter",
    name: "Counterfactuals",
    scope: "Local",
    type: "Model-agnostic",
    best: "Actionable 'what to change' for users",
    limit: "May not reflect true causal structure",
  },
];

export function XAIVisual() {
  const [selected, setSelected] = useState(methods[0]);
  const [featureWeights] = useState([
    { name: "Income", weight: -0.35 },
    { name: "Debt ratio", weight: -0.28 },
    { name: "Employment yrs", weight: 0.22 },
    { name: "Credit history", weight: 0.15 },
  ]);

  return (
    <div className="card p-6">
      <h3 className="mb-1 text-lg font-semibold text-ink">XAI Method Comparator</h3>
      <p className="mb-6 text-sm text-ink-muted">
        Select a method to see when to use it. Bar chart shows example SHAP-style
        attributions for a loan denial.
      </p>

      <div className="mb-6 flex flex-wrap gap-2">
        {methods.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelected(m)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              selected.id === m.id
                ? "bg-brand text-white"
                : "bg-slate-100 text-ink-muted hover:bg-slate-200"
            }`}
          >
            {m.name}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-sm font-semibold text-ink">{selected.name}</p>
          <dl className="mt-3 space-y-2 text-sm">
            <div>
              <dt className="text-ink-faint">Scope</dt>
              <dd className="text-ink">{selected.scope}</dd>
            </div>
            <div>
              <dt className="text-ink-faint">Type</dt>
              <dd className="text-ink">{selected.type}</dd>
            </div>
            <div>
              <dt className="text-ink-faint">Best for</dt>
              <dd className="text-ink">{selected.best}</dd>
            </div>
            <div>
              <dt className="text-ink-faint">Limitation</dt>
              <dd className="text-ink-muted">{selected.limit}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-xl border border-slate-200 p-4">
          <p className="mb-3 text-sm font-semibold text-ink">
            Example: Why was loan denied?
          </p>
          <div className="space-y-2">
            {featureWeights.map((f) => (
              <div key={f.name} className="flex items-center gap-2">
                <span className="w-28 truncate text-xs text-ink-muted">
                  {f.name}
                </span>
                <div className="relative h-5 flex-1 bg-slate-100">
                  <div
                    className={`absolute top-0 h-full ${
                      f.weight < 0 ? "bg-rose-400 right-1/2" : "bg-emerald-400 left-1/2"
                    }`}
                    style={{
                      width: `${Math.abs(f.weight) * 100 * 1.2}%`,
                      ...(f.weight < 0 ? { right: "50%" } : { left: "50%" }),
                    }}
                  />
                </div>
                <span
                  className={`w-12 text-right text-xs font-mono ${
                    f.weight < 0 ? "text-rose-600" : "text-emerald-600"
                  }`}
                >
                  {f.weight > 0 ? "+" : ""}
                  {f.weight.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-ink-faint">
            Red = pushes toward denial · Green = pushes toward approval
          </p>
        </div>
      </div>
    </div>
  );
}
