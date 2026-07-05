"use client";

import { useState } from "react";
import type { Exercise } from "@/data/exercises";

export function StepByStepSolution({ exercise }: { exercise: Exercise }) {
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const stepsToShow = showAll ? exercise.steps.length : visibleSteps;

  return (
    <div className="card overflow-hidden">
      <div className="border-b border-slate-100 bg-surface-muted px-6 py-4">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`badge ${
              exercise.difficulty === "easy"
                ? "bg-emerald-100 text-emerald-800"
                : exercise.difficulty === "medium"
                  ? "bg-amber-100 text-amber-800"
                  : "bg-rose-100 text-rose-800"
            }`}
          >
            {exercise.difficulty}
          </span>
          <span className="badge bg-slate-100 text-ink-muted">
            {exercise.topicId}
          </span>
        </div>
        <p className="mt-3 font-medium text-ink">{exercise.question}</p>
        {exercise.given && (
          <ul className="mt-3 space-y-1 text-sm text-ink-muted">
            <li className="font-medium text-ink">Given:</li>
            {exercise.given.map((g) => (
              <li key={g}>• {g}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="px-6 py-5">
        <div className="mb-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              setVisibleSteps((s) => Math.min(s + 1, exercise.steps.length))
            }
            disabled={showAll || visibleSteps >= exercise.steps.length}
            className="btn-primary disabled:opacity-40"
          >
            Reveal next step
          </button>
          <button
            type="button"
            onClick={() => {
              setShowAll(true);
              setVisibleSteps(exercise.steps.length);
            }}
            className="btn-secondary"
          >
            Show all steps
          </button>
          <button
            type="button"
            onClick={() => {
              setShowAll(false);
              setVisibleSteps(0);
            }}
            className="btn-secondary"
          >
            Reset
          </button>
        </div>

        <ol className="space-y-4">
          {exercise.steps.slice(0, stepsToShow).map((step, i) => (
            <li
              key={step.title}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-ink">{step.title}</p>
                  <p className="mt-1 text-sm text-ink-muted">{step.content}</p>
                  {step.formula && (
                    <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-900 px-3 py-2 font-mono text-sm text-emerald-300">
                      {step.formula}
                    </pre>
                  )}
                  {step.result && (
                    <p className="mt-2 text-sm font-medium text-brand-dark">
                      → {step.result}
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>

        {stepsToShow >= exercise.steps.length && (
          <div className="mt-6 rounded-xl border-2 border-emerald-200 bg-emerald-50 p-4">
            <p className="text-sm font-semibold text-emerald-900">Final answer</p>
            <p className="mt-1 text-emerald-800">{exercise.finalAnswer}</p>
            <p className="mt-3 text-xs text-emerald-700">
              <strong>Exam tip:</strong> {exercise.examRelevance}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
