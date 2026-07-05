import { prerequisites } from "@/data/syllabus";
import { PageHeader } from "@/components/layout/AppShell";

export default function PrerequisitesPage() {
  return (
    <div>
      <PageHeader
        badge="Recommended prior knowledge"
        title="Prerequisites"
        description="Not mandatory, but strongly recommended. Each section links concepts to how they appear in HCAI and your project."
      />

      <div className="space-y-6">
        {prerequisites.map((pre) => (
          <article key={pre.id} className="card p-6">
            <h2 className="text-xl font-semibold text-ink">{pre.title}</h2>
            <p className="mt-2 text-ink-muted">{pre.summary}</p>

            <h3 className="mt-5 text-sm font-semibold uppercase tracking-wide text-ink-faint">
              Key concepts to review
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {pre.keyConcepts.map((c) => (
                <span
                  key={c}
                  className="badge border border-slate-200 bg-surface-muted text-ink-muted"
                >
                  {c}
                </span>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-brand/20 bg-brand-light/40 p-4">
              <p className="text-sm font-semibold text-brand-dark">
                Why it matters for HCAI
              </p>
              <p className="mt-1 text-sm text-ink-muted">{pre.hcaiLink}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
