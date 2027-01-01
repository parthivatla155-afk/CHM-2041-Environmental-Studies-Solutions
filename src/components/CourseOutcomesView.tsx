import { ArrowUpRight } from 'lucide-react';
import { COURSE_INFO, COURSE_OUTCOMES, LEARNING_LEVELS } from '../data/courseMeta';
import type { Assignment } from '../types/solutions';

interface CourseOutcomesViewProps {
  assignments: Assignment[];
  onJumpToQuestion: (assignmentId: number, questionId: string) => void;
}

export function CourseOutcomesView({ assignments, onJumpToQuestion }: CourseOutcomesViewProps) {
  const allQuestions = assignments.flatMap((a) => a.questions);

  return (
    <div className="space-y-10">
      <section className="border-b border-hairline pb-8">
        <p className="text-xs text-ink-muted font-mono tracking-wide">
          {COURSE_INFO.courseCode} · {COURSE_INFO.programme} · {COURSE_INFO.semester}
        </p>
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-ink balance-text">
          Course Outcomes &amp; Taxonomy Map
        </h2>
        <p className="mt-3 text-[15.5px] leading-relaxed text-ink-muted max-w-[68ch]">
          Official Course Outcomes (CO1–CO6) and Bloom’s Learning Levels (L1–L6) from the {COURSE_INFO.institution} assignment booklets, mapped directly to every solved question.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="font-serif text-2xl font-medium text-ink">Course Outcomes (CO1–CO6)</h3>
        <div className="overflow-x-auto rounded-xl border border-hairline bg-white">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-hairline bg-paper-warm/70">
                <th className="px-5 py-3.5 text-xs font-semibold text-ink w-24">Outcome</th>
                <th className="px-5 py-3.5 text-xs font-semibold text-ink">Description</th>
                <th className="px-5 py-3.5 text-xs font-semibold text-ink w-60">Mapped Questions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {COURSE_OUTCOMES.map((co) => {
                const mapped = allQuestions.filter((q) => q.cos.includes(co.code));
                return (
                  <tr key={co.code} className="hover:bg-paper/50 transition-colors">
                    <td className="px-5 py-4 align-top font-mono font-semibold text-forest">
                      {co.code}
                    </td>
                    <td className="px-5 py-4 align-top text-ink/90 leading-relaxed">
                      {co.description}
                    </td>
                    <td className="px-5 py-4 align-top">
                      <div className="flex flex-wrap gap-1.5">
                        {mapped.map((q) => (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => onJumpToQuestion(q.assignmentId, q.id)}
                            title={`${q.concept} — ${q.question}`}
                            className="inline-flex items-center gap-0.5 px-2 py-1 rounded-md border border-hairline bg-paper text-xs font-mono text-ink hover:border-forest hover:text-forest transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <span>A{q.assignmentId}·Q{q.number}</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-serif text-2xl font-medium text-ink">Learning Levels (Bloom’s Taxonomy)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {LEARNING_LEVELS.map((ll) => {
            const count = allQuestions.filter((q) => q.learningLevels.includes(ll.code)).length;
            return (
              <div key={ll.code} className="rounded-xl border border-hairline bg-white p-5">
                <div className="flex items-center justify-between text-xs text-ink-muted">
                  <span className="font-mono font-semibold text-forest">{ll.code}</span>
                  <span className="tabular-nums">{count} questions</span>
                </div>
                <p className="mt-2 font-serif text-lg font-medium text-ink">{ll.label}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{ll.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-serif text-2xl font-medium text-ink">Source Assignment PDFs</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {assignments.map((a) => (
            <a
              key={a.id}
              href={a.sourcePdf}
              target="_blank"
              rel="noreferrer"
              className="group rounded-xl border border-hairline bg-white p-5 hover:border-forest transition-colors block"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-forest">{a.title}</span>
                <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-forest transition-colors" />
              </div>
              <p className="mt-2 font-serif text-base font-medium text-ink leading-snug">{a.topic}</p>
              <p className="mt-2 text-xs text-ink-muted tabular-nums">
                {a.questions.length} questions · Academic Year {a.academicYear}
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
