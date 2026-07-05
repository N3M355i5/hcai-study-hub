import Link from "next/link";
import { topics } from "@/data/topics";
import { PageHeader } from "@/components/layout/AppShell";

export default function TopicsPage() {
  return (
    <div>
      <PageHeader
        badge={`${topics.length} modules`}
        title="Study Topics"
        description="Every lecture topic with concepts, exam tips, and interactive visuals."
      />

      <div className="grid gap-4">
        {topics.map((topic) => (
          <Link
            key={topic.id}
            href={`/topics/${topic.slug}`}
            className="card group flex items-start gap-4 p-5 transition hover:border-brand/30 hover:shadow-soft"
          >
            <span className="text-3xl">{topic.icon}</span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-semibold text-ink group-hover:text-brand">
                  {topic.title}
                </h2>
                {topic.lectureDate && (
                  <span className="badge bg-slate-100 text-ink-faint">
                    {topic.lectureDate}
                  </span>
                )}
                {topic.visualId && (
                  <span className="badge bg-brand-light text-brand-dark">
                    Interactive visual
                  </span>
                )}
              </div>
              <p className="mt-1 line-clamp-2 text-sm text-ink-muted">
                {topic.summary}
              </p>
              <p className="mt-2 text-xs text-ink-faint">
                {topic.keyConcepts.length} key concepts ·{" "}
                {topic.learningObjectives.length} learning objectives
              </p>
            </div>
            <span className="text-ink-faint transition group-hover:text-brand">→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
