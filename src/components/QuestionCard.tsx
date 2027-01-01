import { Check, ChevronDown, ChevronUp, Eye, EyeOff, Link2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { QuestionSolution } from '../types/solutions';
import { DiagramRenderer } from './diagrams/DiagramRenderer';
import { SolutionBlockRenderer } from './SolutionBlockRenderer';

export type AnswerMode = 'two-mark' | 'full';

interface QuestionCardProps {
  question: QuestionSolution;
  isReviewed: boolean;
  onToggleReviewed: (id: string) => void;
  defaultOpen: boolean;
  studyMode: boolean;
  answerMode: AnswerMode;
}

export function QuestionCard({
  question,
  isReviewed,
  onToggleReviewed,
  defaultOpen,
  studyMode,
  answerMode,
}: QuestionCardProps) {
  const [revealed, setRevealed] = useState(defaultOpen);
  const [localMode, setLocalMode] = useState<AnswerMode>(answerMode);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setLocalMode(answerMode);
  }, [answerMode]);

  const isVisible = studyMode ? revealed : true;
  const twoMark = question.twoMarkAnswer;
  const diagramBlock = question.blocks.find((b) => b.type === 'diagram');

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
      {/* Clean unboxed metadata kicker row with Concept Name */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-muted">
          <span className="font-mono font-semibold text-forest tabular-nums">
            Q{question.number}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-forest">{question.concept}</span>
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
              <span>Diagram</span>
            </>
          )}
          {question.isNumerical && (
            <>
              <span aria-hidden="true">·</span>
              <span>Numerical</span>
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
      <h3 className="mt-3 font-serif text-xl sm:text-[22px] font-medium leading-[1.35] text-ink balance-text">
        {question.question}
      </h3>

      {/* Sub-question Concept Breakdown */}
      {question.subConcepts && question.subConcepts.length > 0 && (
        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
          <span className="font-medium text-ink/70">Sub-concepts:</span>
          {question.subConcepts.map((sc, idx) => (
            <span key={sc.label} className="inline-flex items-baseline gap-1">
              <span className="font-mono font-semibold text-forest">{sc.label}</span>
              <span>{sc.concept}</span>
              {idx < question.subConcepts!.length - 1 && (
                <span aria-hidden="true" className="ml-2 text-hairline">
                  |
                </span>
              )}
            </span>
          ))}
        </div>
      )}

      {studyMode && !revealed ? (
        <div className="mt-5 rounded-xl border border-dashed border-hairline bg-paper px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-ink-muted">
            Self-test mode active — recall the answer for <span className="font-medium text-ink">{question.concept}</span> before revealing.
          </p>
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-forest text-white text-xs font-medium hover:bg-forest-mid transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Reveal Answer</span>
          </button>
        </div>
      ) : isVisible ? (
        localMode === 'two-mark' ? (
          /* Crisp 2-Mark Exam Answer View */
          <div className="mt-4 pt-4 border-t border-hairline">
            <div className="rounded-xl border border-hairline bg-paper-warm/50 p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-medium text-forest">
                  {diagramBlock ? '2-Mark Solution · Diagram Included' : '2-Mark Solution'}
                </span>
                <button
                  type="button"
                  onClick={() => setLocalMode('full')}
                  className="no-print text-xs font-medium text-ink-muted hover:text-forest transition-colors cursor-pointer"
                >
                  {question.isNumerical
                    ? 'View full article & calculator →'
                    : 'View full article →'}
                </button>
              </div>

              {/* Crisp 1-line 2-mark opening definition/answer for exam completeness */}
              {twoMark.text && (
                <p className="text-[15px] leading-[1.66] text-ink max-w-[72ch]">
                  {twoMark.text}
                </p>
              )}

              {/* Render the schematic diagram inline whenever this question needs one */}
              {diagramBlock && (
                <DiagramRenderer
                  id={diagramBlock.id}
                  figureLabel={diagramBlock.figureLabel}
                  caption={diagramBlock.caption}
                  compact
                />
              )}

              {/* Keep concise bullet points only for non-diagram questions so text does not duplicate the schematic */}
              {!diagramBlock && twoMark.points.length > 0 && (
                <ul className="space-y-1.5 text-[14.5px] leading-[1.64] text-ink/90 max-w-[72ch] list-disc pl-5 marker:text-forest">
                  {twoMark.points.map((pt, idx) => (
                    <li key={idx} className="pl-0.5">
                      {pt}
                    </li>
                  ))}
                </ul>
              )}

              {twoMark.equation && (
                <div className="reaction-block rounded-lg bg-white border border-hairline px-3.5 py-2.5 overflow-x-auto">
                  <code className="font-mono text-[13px] font-medium text-ink tabular-nums whitespace-nowrap">
                    {twoMark.equation}
                  </code>
                </div>
              )}

              {twoMark.result && (
                <div className="rounded-lg bg-forest-soft border border-forest/20 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-forest">Answer</span>
                  <span className="font-mono text-[13px] font-semibold text-forest tabular-nums">
                    {twoMark.result}
                  </span>
                </div>
              )}
            </div>

            {studyMode && (
              <div className="no-print mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setRevealed(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer"
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Hide Answer</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Full Encyclopedic (Wikipedia-length) Article View */
          <>
            <div className="mt-4 pt-4 flex flex-wrap items-start justify-between gap-4 pb-5 border-t border-b border-hairline">
              <div className="space-y-3 min-w-0 flex-1">
                <p className="text-[15.5px] leading-[1.72] text-ink/90 max-w-[74ch]">
                  {question.summary}
                </p>
                {(() => {
                  const sectionHeadings = question.blocks.filter(
                    (b): b is { type: 'heading'; text: string } => b.type === 'heading',
                  );
                  if (sectionHeadings.length < 2) return null;
                  return (
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-muted">
                      <span className="font-mono font-semibold text-ink/75">Contents:</span>
                      {sectionHeadings.map((h, i) => (
                        <span key={`${h.text}-${i}`} className="inline-flex items-center gap-1.5">
                          <span className="font-mono text-forest">{i + 1}.</span>
                          <span>{h.text}</span>
                          {i < sectionHeadings.length - 1 && (
                            <span aria-hidden="true" className="text-hairline ml-1">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  );
                })()}
              </div>
              <button
                type="button"
                onClick={() => setLocalMode('two-mark')}
                className="no-print text-xs font-medium text-forest hover:underline whitespace-nowrap shrink-0 cursor-pointer pt-0.5"
              >
                Switch to 2-mark
              </button>
            </div>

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

            <div className="mt-5">
              <SolutionBlockRenderer blocks={question.blocks} />

              {question.keyTakeaways.length > 0 && (
                <div className="mt-7 pt-5 border-t border-hairline">
                  <p className="text-xs font-semibold text-ink-muted tracking-wide mb-2.5">
                    Key Facts &amp; Exam Takeaways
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
          </>
        )
      ) : (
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
