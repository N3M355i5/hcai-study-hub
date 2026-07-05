"use client";

import type { ReactNode } from "react";
import { HCAIFrameworkVisual } from "./HCAIFrameworkVisual";
import { AutomationLevelsVisual } from "./AutomationLevelsVisual";
import { FairnessCalculator } from "./FairnessCalculator";
import { DesignMetaphorsVisual } from "./DesignMetaphorsVisual";
import { XAIVisual } from "./XAIVisual";
import { GovernanceVisual } from "./GovernanceVisual";
import { EthicsWheelVisual } from "./EthicsWheelVisual";

export function TopicVisual({ visualId }: { visualId?: string }) {
  if (!visualId) return null;

  const map: Record<string, ReactNode> = {
    "hcai-framework": <HCAIFrameworkVisual />,
    "automation-levels": <AutomationLevelsVisual />,
    fairness: <FairnessCalculator />,
    "design-metaphors": <DesignMetaphorsVisual />,
    xai: <XAIVisual />,
    governance: <GovernanceVisual />,
    "ethics-wheel": <EthicsWheelVisual />,
    "research-methods": <ResearchMethodsVisual />,
    "nlp-flow": <NLPFlowVisual />,
  };

  return <div className="my-8">{map[visualId] ?? null}</div>;
}

function ResearchMethodsVisual() {
  const methods = [
    { q: "How do users feel about AI explanations?", method: "Interviews + thematic analysis", type: "Qualitative" },
    { q: "Is AI faster than manual review?", method: "Controlled experiment + timing", type: "Quantitative" },
    { q: "Trust and usability of the funnel?", method: "SUS survey + think-aloud", type: "Mixed" },
  ];

  return (
    <div className="card p-6">
      <h3 className="mb-4 text-lg font-semibold text-ink">Research Method Matcher</h3>
      <div className="space-y-3">
        {methods.map((m) => (
          <div key={m.q} className="rounded-xl border border-slate-200 p-4">
            <p className="text-sm font-medium text-ink">{m.q}</p>
            <p className="mt-1 text-sm text-brand">{m.method}</p>
            <span className="badge mt-2 bg-violet-100 text-violet-800">{m.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function NLPFlowVisual() {
  return (
    <div className="card p-6">
      <h3 className="mb-4 text-lg font-semibold text-ink">Human-Centred NLP Pipeline</h3>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        {["Retrieve docs", "LLM draft", "Human edit", "Approve & publish"].map(
          (step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-medium shadow-sm">
                {step}
              </div>
              {i < 3 && <span className="hidden text-ink-faint sm:inline">→</span>}
            </div>
          )
        )}
      </div>
      <p className="mt-4 text-sm text-ink-muted">
        RAG grounds generation in sources; human edit step prevents blind trust in hallucinations.
      </p>
    </div>
  );
}
