import { Check, ChevronDown, ChevronUp, Eye, EyeOff, Link2 } from 'lucide-react';
import { useState } from 'react';
import type { QuestionSolution } from '../types/solutions';
import { SolutionBlockRenderer } from './SolutionBlockRenderer';

interface QuestionCardProps {
  question: QuestionSolution;
  isReviewed: boolean;
  onToggleReviewed: (id: string) => void;
  defaultOpen: boolean;
  studyMode: boolean;
}

export function QuestionCard({
  question,
  isReviewed,
  onToggleReviewed,
  defaultOpen,
  studyMode,
}: QuestionCardProps) {
  const [revealed, setRevealed] = useState(defaultOpen);
  const [copied, setCopied] = useState(false);

  const isVisible = studyMode ? revealed : true;

  const handleCopyLink = () => {
    const url = `${window.location.origin}${window.location.pathname}#${question.id}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <article
      id={question.id}
      className="question-article scroll-mt-24 rounded-2xl border border-hairline bg-white p-6 sm:p-8"
    >
      {/* Clean unboxed metadata kicker row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-muted">
          <span className="font-mono font-semibold text-forest tabular-nums">
            Q{question.number}
          </span>
          {question.cos.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{question.cos.join(', ')}</span>
            </>
          )}
          {question.learningLevels.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{question.learningLevels.join(', ')}</span>
            </>
          )}
          {question.hasDiagram && (
            <>
              <span aria-hidden="true">·</span>
              <span>Schematic diagram</span>
            </>
          )}
          {question.isNumerical && (
            <>
              <span aria-hidden="true">·</span>
              <span>Worked numerical</span>
            </>
          )}
        </div>

        <div className="no-print flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium text-ink-muted hover:text-ink hover:bg-paper transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Copy link to this question"
          >
            <Link2 className="w-3.5 h-3.5" />
            <span>{copied ? 'Copied' : 'Link'}</span>
          </button>
          <button
            type="button"
            onClick={() => onToggleReviewed(question.id)}
            aria-pressed={isReviewed}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isReviewed
                ? 'bg-forest text-white border-forest'
                : 'bg-paper text-ink-muted border-hairline hover:text-ink hover:border-ink/30'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            <span>{isReviewed ? 'Reviewed' : 'Mark Reviewed'}</span>
          </button>
        </div>
      </div>

      {/* Question Headline */}
      <h3 className="mt-3 font-serif text-xl sm:text-[23px] font-medium leading-[1.35] text-ink balance-text">
        {question.question}
      </h3>

      {/* Quick answer summary + optional self-test toggle */}
      {studyMode && !revealed ? (
        <div className="mt-5 rounded-xl border border-dashed border-hairline bg-paper px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-ink-muted">
            Self-test mode active — recall the answer before revealing the solution.
          </p>
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-forest text-white text-xs font-medium hover:bg-forest-mid transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Reveal Solution</span>
          </button>
        </div>
      ) : (
        <>
          <p className="mt-3.5 text-sm leading-relaxed text-ink-muted max-w-[70ch] pb-5 border-b border-hairline">
            <span className="font-semibold text-ink">Summary: </span>
            {question.summary}
          </p>

          {studyMode && (
            <div className="no-print mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setRevealed(false)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer"
              >
                <EyeOff className="w-3.5 h-3.5" />
                <span>Hide Solution</span>
              </button>
            </div>
          )}

          {isVisible && (
            <div className="mt-5">
              <SolutionBlockRenderer blocks={question.blocks} />

              {question.keyTakeaways.length > 0 && (
                <div className="mt-7 pt-5 border-t border-hairline">
                  <p className="text-xs font-semibold text-ink-muted tracking-wide mb-2.5">
                    Key Exam Points
                  </p>
                  <ul className="space-y-1.5 text-sm text-ink/85 leading-relaxed">
                    {question.keyTakeaways.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-forest shrink-0" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {studyMode && (
                <div className="no-print mt-5 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setRevealed(false)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer"
                  >
                    <ChevronUp className="w-3.5 h-3.5" />
                    <span>Collapse</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {!isVisible && !studyMode && (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-forest hover:underline cursor-pointer"
        >
          <ChevronDown className="w-3.5 h-3.5" />
          <span>Expand</span>
        </button>
      )}
    </article>
  );
}
