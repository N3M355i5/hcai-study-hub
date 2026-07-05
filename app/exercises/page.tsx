import { exercises } from "@/data/exercises";
import { topics } from "@/data/topics";
import { StepByStepSolution } from "@/components/exercises/StepByStepSolution";
import { PageHeader } from "@/components/layout/AppShell";

export default function ExercisesPage() {
  return (
    <div>
      <PageHeader
        badge={`${exercises.length} problems`}
        title="Practice Exercises"
        description="Exam-style questions with step-by-step solutions. Use 'Reveal next step' to practice before seeing the full answer."
      />

      <div className="mb-8 flex flex-wrap gap-2">
        {topics.map((t) => {
          const count = exercises.filter((e) => e.topicId === t.id).length;
          if (!count) return null;
          return (
            <span
              key={t.id}
              className="badge bg-slate-100 text-ink-muted"
            >
              {t.icon} {t.title}: {count}
            </span>
          );
        })}
      </div>

      <div className="space-y-10">
        {exercises.map((exercise) => (
          <div key={exercise.id} id={exercise.id}>
            <StepByStepSolution exercise={exercise} />
          </div>
        ))}
      </div>
    </div>
  );
}
