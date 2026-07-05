import { youtubeResources } from "@/data/youtube";
import { topics } from "@/data/topics";
import { prerequisites } from "@/data/syllabus";
import { PageHeader } from "@/components/layout/AppShell";

export default function YouTubePage() {
  const byTopic = topics.map((topic) => ({
    topic,
    videos: youtubeResources.filter((v) => v.topicIds.includes(topic.id)),
  })).filter((g) => g.videos.length > 0);

  const prereqVideos = youtubeResources.filter((v) => v.prerequisiteIds?.length);

  return (
    <div>
      <PageHeader
        badge="Curated playlists"
        title="YouTube Study Resources"
        description="Search links organized by topic and prerequisite. Open in YouTube and pick the best recent video."
      />

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-ink">By course topic</h2>
        <div className="space-y-6">
          {byTopic.map(({ topic, videos }) => (
            <div key={topic.id} className="card p-5">
              <h3 className="font-semibold text-ink">
                {topic.icon} {topic.title}
              </h3>
              <ul className="mt-3 space-y-3">
                {videos.map((v) => (
                  <li key={v.id} className="border-t border-slate-100 pt-3 first:border-0 first:pt-0">
                    <a
                      href={v.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-brand hover:underline"
                    >
                      {v.title}
                    </a>
                    <p className="text-xs text-ink-faint">{v.channel}</p>
                    <p className="mt-1 text-sm text-ink-muted">{v.why}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-ink">Prerequisite refreshers</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {prereqVideos.map((v) => (
            <div key={v.id} className="card p-4">
              <a
                href={v.url}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-brand hover:underline"
              >
                {v.title}
              </a>
              <p className="mt-2 text-xs text-ink-faint">
                Covers:{" "}
                {v.prerequisiteIds
                  ?.map(
                    (id) =>
                      prerequisites.find((p) => p.id === id)?.title ?? id
                  )
                  .join(", ")}
              </p>
              <p className="mt-1 text-sm text-ink-muted">{v.why}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
