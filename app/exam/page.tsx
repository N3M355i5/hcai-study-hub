import Link from "next/link";
import { courseMeta } from "@/data/syllabus";
import { topics } from "@/data/topics";
import { PageHeader } from "@/components/layout/AppShell";

const flashcards = [
  {
    q: "What is the HCAI sweet spot on Shneiderman's framework?",
    a: "High automation + high human control — AI does heavy lifting but humans retain meaningful oversight.",
  },
  {
    q: "Demographic parity formula?",
    a: "P(Ŷ=1|A=a) = P(Ŷ=1|A=b). DPD = |rate_A − rate_B|.",
  },
  {
    q: "Equalized odds requires?",
    a: "Equal TPR AND equal FPR across protected groups.",
  },
  {
    q: "ART in responsible AI?",
    a: "Accountability, Responsibility, Transparency.",
  },
  {
    q: "LIME vs counterfactual explanations?",
    a: "LIME shows feature contributions for one prediction; counterfactuals show what to change for a different outcome (more actionable).",
  },
  {
    q: "EU AI Act — hiring AI risk tier?",
    a: "High-risk (Annex III employment).",
  },
  {
    q: "Supertool vs intelligent agent?",
    a: "Supertool amplifies user's direct action (high control); agent acts autonomously on user's behalf (lower direct control).",
  },
  {
    q: "Course grading split?",
    a: "40% written exam, 60% project.",
  },
];

export default function ExamPage() {
  return (
    <div>
      <PageHeader
        badge={`Exam: ${courseMeta.examDates.writtenExam}`}
        title="Exam Preparation"
        description="Key dates, checklists, and rapid-review flashcards for the written exam."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="card border-rose-200 bg-rose-50 p-4">
          <p className="text-xs font-semibold uppercase text-rose-700">Paper deadline</p>
          <p className="mt-1 text-lg font-bold text-rose-900">
            {courseMeta.examDates.paperDeadline}
          </p>
        </div>
        <div className="card border-amber-200 bg-amber-50 p-4">
          <p className="text-xs font-semibold uppercase text-amber-700">Presentation</p>
          <p className="mt-1 text-lg font-bold text-amber-900">
            {courseMeta.examDates.presentation}
          </p>
        </div>
        <div className="card border-brand/30 bg-brand-light p-4">
          <p className="text-xs font-semibold uppercase text-brand-dark">Written exam</p>
          <p className="mt-1 text-lg font-bold text-brand-dark">
            {courseMeta.examDates.writtenExam}
          </p>
        </div>
      </div>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-ink">Written exam checklist</h2>
        <div className="card p-5">
          <ul className="space-y-2 text-sm text-ink-muted">
            {[
              "Can define HCAI and contrast with automation-first AI",
              "Can draw and place examples on the 2D HCAI framework",
              "Know levels of automation L0–L5 with examples",
              "Can compute demographic parity difference and TPR/FPR gaps",
              "Explain fairness impossibility (can't satisfy all metrics)",
              "Compare utilitarian vs deontological ethics on a case",
              "Classify systems under EU AI Act risk tiers",
              "Distinguish LIME, SHAP, counterfactuals, interpretable models",
              "List ART principles and responsible AI practices",
              "Describe HCD phases and human oversight patterns",
              "Know design metaphors (supertools, agents, control centres)",
              "Choose research methods for a given HCI question",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <input type="checkbox" className="mt-1 rounded border-slate-300" readOnly />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-ink">Rapid review flashcards</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {flashcards.map((card) => (
            <details key={card.q} className="card group p-4">
              <summary className="cursor-pointer font-medium text-ink marker:text-brand">
                {card.q}
              </summary>
              <p className="mt-3 border-t border-slate-100 pt-3 text-sm text-ink-muted">
                {card.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-ink">Study all topics</h2>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <Link
              key={t.id}
              href={`/topics/${t.slug}`}
              className="badge border border-slate-200 bg-white px-3 py-1.5 text-ink-muted hover:border-brand hover:text-brand"
            >
              {t.icon} {t.title}
            </Link>
          ))}
        </div>
        <Link href="/exercises" className="btn-primary mt-6 inline-flex">
          Practice exercises →
        </Link>
      </section>
    </div>
  );
}
