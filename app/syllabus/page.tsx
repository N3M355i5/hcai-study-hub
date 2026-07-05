import { courseMeta, schedule } from "@/data/syllabus";
import { PageHeader } from "@/components/layout/AppShell";

const typeStyles: Record<string, string> = {
  lecture: "bg-amber-100 text-amber-800",
  practice: "bg-orange-100 text-orange-800",
  exam: "bg-blue-100 text-blue-800",
  "no-class": "bg-slate-100 text-slate-600",
};

export default function SyllabusPage() {
  return (
    <div>
      <PageHeader
        badge="Official syllabus"
        title="Course Syllabus"
        description={`${courseMeta.title} — ${courseMeta.term}`}
      />

      <div className="mb-8 grid gap-4 md:grid-cols-2">
        <div className="card p-5">
          <h2 className="font-semibold text-ink">Course description</h2>
          <p className="mt-2 text-sm text-ink-muted">
            HCAI creates AI systems that amplify human abilities while operating
            transparently, delivering fair outcomes, and respecting privacy. Humans
            retain meaningful control.
          </p>
        </div>
        <div className="card p-5">
          <h2 className="font-semibold text-ink">Grading</h2>
          <div className="mt-3 space-y-2">
            <div className="flex items-center gap-3">
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full bg-brand"
                  style={{ width: `${courseMeta.grading.writtenExam}%` }}
                />
              </div>
              <span className="text-sm text-ink-muted">
                Written exam {courseMeta.grading.writtenExam}%
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full bg-accent-teal"
                  style={{ width: `${courseMeta.grading.project}%` }}
                />
              </div>
              <span className="text-sm text-ink-muted">
                Project {courseMeta.grading.project}%
              </span>
            </div>
          </div>
        </div>
      </div>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-ink">Schedule</h2>
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-slate-100 bg-surface-muted">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-ink-muted">Date</th>
                <th className="px-4 py-3 text-left font-medium text-ink-muted">Type</th>
                <th className="px-4 py-3 text-left font-medium text-ink-muted">Title</th>
                <th className="hidden px-4 py-3 text-left font-medium text-ink-muted md:table-cell">
                  Lecturer
                </th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((entry) => (
                <tr key={entry.id} className="border-b border-slate-50 hover:bg-surface-muted/50">
                  <td className="px-4 py-3 whitespace-nowrap text-ink-muted">
                    {entry.date}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`badge ${typeStyles[entry.type]}`}>
                      {entry.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-ink">{entry.title}</td>
                  <td className="hidden px-4 py-3 text-ink-muted md:table-cell">
                    {entry.lecturers.join(", ")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-ink">Course literature</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {courseMeta.books.map((book) => (
            <div key={book.title} className="card p-5">
              <p className="font-semibold text-ink">{book.title}</p>
              <p className="mt-1 text-sm text-ink-muted">
                {book.author} · {book.publisher} ({book.year})
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
