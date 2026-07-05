import Link from "next/link";
import { notFound } from "next/navigation";
import { getTopicBySlug, topics } from "@/data/topics";
import { getExercisesByTopic } from "@/data/exercises";
import { TopicVisual } from "@/components/visuals/TopicVisual";
import { PageHeader } from "@/components/layout/AppShell";

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) notFound();

  const related = topic.relatedTopicIds
    ?.map((id) => topics.find((t) => t.id === id))
    .filter(Boolean);
  const topicExercises = getExercisesByTopic(topic.id);

  return (
    <div>
      <PageHeader
        badge={topic.lectureDate ?? "Core topic"}
        title={`${topic.icon} ${topic.title}`}
        description={topic.summary}
      />

      <TopicVisual visualId={topic.visualId} />

      <section className="prose-hcai mb-10">
        <h2>Learning objectives</h2>
        <ul>
          {topic.learningObjectives.map((obj) => (
            <li key={obj}>{obj}</li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-ink">Key concepts</h2>
        <div className="grid gap-3">
          {topic.keyConcepts.map((c) => (
            <div key={c.term} className="card p-4">
              <p className="font-semibold text-brand-dark">{c.term}</p>
              <p className="mt-1 text-sm text-ink-muted">{c.definition}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-ink">Exam tips</h2>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
          <ul className="space-y-2 text-sm text-amber-900">
            {topic.examTips.map((tip) => (
              <li key={tip}>• {tip}</li>
            ))}
          </ul>
        </div>
      </section>

      {topicExercises.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-ink">
            Related exercises
          </h2>
          <div className="flex flex-wrap gap-2">
            {topicExercises.map((ex) => (
              <Link
                key={ex.id}
                href={`/exercises#${ex.id}`}
                className="btn-secondary text-xs"
              >
                {ex.id.replace("ex-", "").replace(/-/g, " ")}
              </Link>
            ))}
          </div>
        </section>
      )}

      {related && related.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-semibold text-ink">Related topics</h2>
          <div className="flex flex-wrap gap-2">
            {related.map(
              (t) =>
                t && (
                  <Link
                    key={t.id}
                    href={`/topics/${t.slug}`}
                    className="badge border border-slate-200 bg-white px-3 py-1.5 text-ink-muted hover:border-brand hover:text-brand"
                  >
                    {t.icon} {t.title}
                  </Link>
                )
            )}
          </div>
        </section>
      )}
    </div>
  );
}
