"use client";

import { useState } from "react";

const tiers = [
  {
    id: "unacceptable",
    label: "Unacceptable",
    color: "bg-rose-100 border-rose-300 text-rose-900",
    examples: ["Social scoring by government", "Subliminal manipulation", "Real-time biometric ID in public (with exceptions)"],
  },
  {
    id: "high",
    label: "High-risk",
    color: "bg-amber-100 border-amber-300 text-amber-900",
    examples: ["Hiring / CV screening", "Credit scoring", "Medical diagnosis AI", "Critical infrastructure"],
  },
  {
    id: "limited",
    label: "Limited risk",
    color: "bg-sky-100 border-sky-300 text-sky-900",
    examples: ["Chatbots", "Deepfake content", "Emotion recognition (some cases)"],
    duty: "Transparency — users must know they interact with AI",
  },
  {
    id: "minimal",
    label: "Minimal risk",
    color: "bg-emerald-100 border-emerald-300 text-emerald-900",
    examples: ["Spam filters", "AI in video games", "Inventory optimization"],
  },
];

const classifyItems = [
  { text: "AI résumé screening for HR", answer: "high" },
  { text: "Customer service chatbot", answer: "limited" },
  { text: "Government citizen social score", answer: "unacceptable" },
  { text: "Email spam filter", answer: "minimal" },
  { text: "AI-assisted medical imaging", answer: "high" },
];

export function GovernanceVisual() {
  const [selectedTier, setSelectedTier] = useState(tiers[1]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const item = classifyItems[quizIndex];
  const correct = revealed && selectedTier.id === item.answer;

  return (
    <div className="card p-6">
      <h3 className="mb-1 text-lg font-semibold text-ink">EU AI Act Risk Tiers</h3>
      <p className="mb-6 text-sm text-ink-muted">
        Explore each tier, then classify the scenario below.
      </p>

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {tiers.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setSelectedTier(t);
              setRevealed(false);
            }}
            className={`rounded-xl border p-3 text-left text-sm font-medium transition ${t.color} ${
              selectedTier.id === t.id ? "ring-2 ring-brand" : ""
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className={`mt-4 rounded-xl border p-4 ${selectedTier.color}`}>
        <p className="font-medium">Examples:</p>
        <ul className="mt-2 list-inside list-disc text-sm">
          {selectedTier.examples.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
        {selectedTier.duty && (
          <p className="mt-2 text-sm">
            <strong>Obligation:</strong> {selectedTier.duty}
          </p>
        )}
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-surface-muted p-5">
        <p className="text-sm font-semibold text-ink">Classify this system:</p>
        <p className="mt-2 text-ink">{item.text}</p>
        <p className="mt-3 text-sm text-ink-muted">
          Select a tier above, then check your answer.
        </p>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="btn-primary"
          >
            Check answer
          </button>
          <button
            type="button"
            onClick={() => {
              setQuizIndex((i) => (i + 1) % classifyItems.length);
              setRevealed(false);
            }}
            className="btn-secondary"
          >
            Next scenario
          </button>
        </div>
        {revealed && (
          <p
            className={`mt-3 text-sm font-medium ${
              correct ? "text-emerald-600" : "text-rose-600"
            }`}
          >
            {correct
              ? "✓ Correct!"
              : `✗ Correct tier: ${tiers.find((t) => t.id === item.answer)?.label}`}
          </p>
        )}
      </div>
    </div>
  );
}
