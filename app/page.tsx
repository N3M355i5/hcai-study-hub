import Link from "next/link";
import { courseMeta, schedule } from "@/data/syllabus";
import { topics } from "@/data/topics";
import { exercises } from "@/data/exercises";
import { PageHeader } from "@/components/layout/AppShell";

export default function HomePage() {
  const lectures = schedule.filter((s) => s.type === "lecture");

  return (
    <div>
      <PageHeader
        badge={courseMeta.term}
        title="Human-Centred AI Study Hub"
        description="Your complete guide to the OVGU HCAI syllabus — interactive visuals, step-by-step exercises, YouTube resources, and exam preparation."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <p className="text-3xl font-bold text-brand">{topics.length}</p>
          <p className="text-sm text-ink-muted">Core topics covered</p>
        </div>
        <div className="card p-5">
          <p className="text-3xl font-bold text-accent-teal">{exercises.length}</p>
          <p className="text-sm text-ink-muted">Practice exercises with solutions</p>
        </div>
        <div className="card p-5">
          <p className="text-3xl font-bold text-accent-violet">{lectures.length}</p>
          <p className="text-sm text-ink-muted">Lecture sessions</p>
        </div>
      </div>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-ink">Start studying</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              href: "/topics",
              title: "📚 All Topics",
              desc: "Concepts, key terms, exam tips & interactive visuals",
            },
            {
              href: "/prerequisites",
              title: "🧩 Prerequisites",
              desc: "ML, NLP, IR, Data Science refreshers linked to HCAI",
            },
            {
              href: "/exercises",
              title: "✏️ Exercises",
              desc: "Step-by-step solved problems for exam practice",
            },
            {
              href: "/youtube",
              title: "▶️ YouTube Study",
              desc: "Curated videos per topic and prerequisite",
            },
            {
              href: "/syllabus",
              title: "📅 Syllabus",
              desc: "Full schedule, grading, books & exam dates",
            },
            {
              href: "/exam",
              title: "🎯 Exam Prep",
              desc: "Checklists, flash concepts & grading breakdown",
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="card group p-5 transition hover:border-brand/30 hover:shadow-soft"
            >
              <h3 className="font-semibold text-ink group-hover:text-brand">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-ink">Main learning pillars</h2>
        <div className="flex flex-wrap gap-2">
          {courseMeta.mainTopics.map((t) => (
            <span
              key={t}
              className="badge border border-slate-200 bg-white px-3 py-1.5 text-ink-muted"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      <section className="card p-6">
        <h2 className="mb-2 text-lg font-semibold text-ink">Course at a glance</h2>
        <ul className="space-y-2 text-sm text-ink-muted">
          <li>
            <strong className="text-ink">Written exam:</strong>{" "}
            {courseMeta.grading.writtenExam}% ·{" "}
            <strong className="text-ink">Project:</strong>{" "}
            {courseMeta.grading.project}%
          </li>
          <li>
            <strong className="text-ink">Attendance:</strong> {courseMeta.attendance}
          </li>
          <li>
            <strong className="text-ink">Written exam date:</strong>{" "}
            {courseMeta.examDates.writtenExam}
          </li>
          <li>
            <strong className="text-ink">Paper deadline:</strong>{" "}
            {courseMeta.examDates.paperDeadline}
          </li>
        </ul>
        <Link href="/project" className="btn-primary mt-4 inline-flex">
          View Intelligent Sales Funnel project →
        </Link>
      </section>
    </div>
  );
}
