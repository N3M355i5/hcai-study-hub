"use client";

import { useMemo, useState } from "react";

type GroupStats = { tp: number; fn: number; fp: number; tn: number };

function tpr(s: GroupStats) {
  return s.tp + s.fn === 0 ? 0 : s.tp / (s.tp + s.fn);
}
function fpr(s: GroupStats) {
  return s.fp + s.tn === 0 ? 0 : s.fp / (s.fp + s.tn);
}
function approvalRate(s: GroupStats) {
  const total = s.tp + s.fn + s.fp + s.tn;
  return total === 0 ? 0 : (s.tp + s.fp) / total;
}

export function FairnessCalculator() {
  const [groupA, setGroupA] = useState<GroupStats>({ tp: 80, fn: 20, fp: 10, tn: 90 });
  const [groupB, setGroupB] = useState<GroupStats>({ tp: 60, fn: 40, fp: 8, tn: 92 });

  const metrics = useMemo(() => {
    const tprA = tpr(groupA);
    const tprB = tpr(groupB);
    const fprA = fpr(groupA);
    const fprB = fpr(groupB);
    const dpA = approvalRate(groupA);
    const dpB = approvalRate(groupB);
    return {
      tprA,
      tprB,
      tprGap: Math.abs(tprA - tprB),
      fprA,
      fprB,
      fprGap: Math.abs(fprA - fprB),
      dpDiff: Math.abs(dpA - dpB),
      dpA,
      dpB,
    };
  }, [groupA, groupB]);

  const update = (
    group: "A" | "B",
    field: keyof GroupStats,
    value: number
  ) => {
    const setter = group === "A" ? setGroupA : setGroupB;
    setter((prev) => ({ ...prev, [field]: Math.max(0, value) }));
  };

  const MetricBar = ({
    label,
    valueA,
    valueB,
    gap,
    threshold,
  }: {
    label: string;
    valueA: number;
    valueB: number;
    gap: number;
    threshold: number;
  }) => (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-ink">{label}</span>
        <span
          className={
            gap <= threshold ? "text-emerald-600" : "text-rose-600"
          }
        >
          Gap: {(gap * 100).toFixed(1)}% {gap <= threshold ? "✓" : "✗"}
        </span>
      </div>
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="w-14 text-xs text-ink-faint">Group A</span>
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-sky-500 transition-all"
              style={{ width: `${valueA * 100}%` }}
            />
          </div>
          <span className="w-12 text-right text-xs">{(valueA * 100).toFixed(0)}%</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-14 text-xs text-ink-faint">Group B</span>
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-violet-500 transition-all"
              style={{ width: `${valueB * 100}%` }}
            />
          </div>
          <span className="w-12 text-right text-xs">{(valueB * 100).toFixed(0)}%</span>
        </div>
      </div>
    </div>
  );

  const ConfusionEditor = ({
    label,
    stats,
    group,
  }: {
    label: string;
    stats: GroupStats;
    group: "A" | "B";
  }) => (
    <div className="rounded-xl border border-slate-200 p-4">
      <p className="mb-3 text-sm font-semibold text-ink">{label}</p>
      <div className="grid grid-cols-2 gap-2">
        {(["tp", "fn", "fp", "tn"] as const).map((field) => (
          <label key={field} className="text-xs text-ink-muted">
            {field.toUpperCase()}
            <input
              type="number"
              min={0}
              value={stats[field]}
              onChange={(e) => update(group, field, Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm text-ink"
            />
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div className="card p-6">
      <h3 className="mb-1 text-lg font-semibold text-ink">
        Fairness Metrics Calculator
      </h3>
      <p className="mb-6 text-sm text-ink-muted">
        Edit confusion matrix counts to see demographic parity and equalized odds
        update live.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        <ConfusionEditor label="Group A" stats={groupA} group="A" />
        <ConfusionEditor label="Group B" stats={groupB} group="B" />
      </div>

      <div className="mt-6 space-y-5 rounded-xl bg-surface-muted p-5">
        <MetricBar
          label="Demographic parity (approval rate)"
          valueA={metrics.dpA}
          valueB={metrics.dpB}
          gap={metrics.dpDiff}
          threshold={0.1}
        />
        <MetricBar
          label="Equalized odds — TPR"
          valueA={metrics.tprA}
          valueB={metrics.tprB}
          gap={metrics.tprGap}
          threshold={0.05}
        />
        <MetricBar
          label="Equalized odds — FPR"
          valueA={metrics.fprA}
          valueB={metrics.fprB}
          gap={metrics.fprGap}
          threshold={0.05}
        />
      </div>
    </div>
  );
}
