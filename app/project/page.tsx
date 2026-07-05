import Link from "next/link";
import { projectContent } from "@/data/project";
import { PageHeader } from "@/components/layout/AppShell";

export default function ProjectPage() {
  return (
    <div>
      <PageHeader
        badge="60% of grade"
        title={projectContent.title}
        description={projectContent.description}
      />

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-ink">HCAI mapping</h2>
        <div className="space-y-4">
          {projectContent.hcaiMapping.map((m) => (
            <div key={m.task} className="card p-5">
              <p className="font-semibold text-ink">{m.task}</p>
              <p className="mt-1 text-sm text-brand">{m.hcaiPrinciple}</p>
              <p className="mt-2 text-sm text-ink-muted">{m.implementation}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-ink">Pipeline flow</h2>
        <div className="card p-6">
          <div className="flex flex-col gap-3">
            {projectContent.pipeline.map((step, i) => (
              <div key={step.step} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                  {step.step}
                </span>
                <div>
                  <p className="font-medium text-ink">{step.name}</p>
                  <p className="text-sm text-ink-muted">{step.detail}</p>
                </div>
                {i < projectContent.pipeline.length - 1 && (
                  <span className="ml-4 hidden text-ink-faint lg:inline">↓</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-ink">Exam & presentation angles</h2>
        <ul className="card list-inside list-disc space-y-2 p-5 text-sm text-ink-muted">
          {projectContent.examAngles.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-ink">Tech stack</h2>
        <div className="flex flex-wrap gap-2">
          {projectContent.techStack.map((t) => (
            <span key={t} className="badge bg-slate-100 text-ink-muted">
              {t}
            </span>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/topics/hcai-framework" className="btn-primary">
          Study HCAI Framework →
        </Link>
        <Link href="/exercises#ex-gdpr-project" className="btn-secondary">
          GDPR exercise →
        </Link>
      </div>
    </div>
  );
}
