import { Check, Eye, FileText, Menu, Printer, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CourseOutcomesView } from './components/CourseOutcomesView';
import { QuestionCard, type AnswerMode } from './components/QuestionCard';
import { assignment1 } from './data/assignment1';
import { assignment2 } from './data/assignment2';
import { assignment3 } from './data/assignment3';
import { COURSE_INFO, COURSE_OUTCOMES } from './data/courseMeta';
import type { Assignment } from './types/solutions';

const ALL_ASSIGNMENTS: Assignment[] = [assignment1, assignment2, assignment3];
const STORAGE_KEY = 'chm2041_reviewed_questions_v1';

type ActiveTab = 1 | 2 | 3 | 'outcomes';
type KindFilter = 'all' | 'diagram' | 'numerical';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [coFilter, setCoFilter] = useState<string>('ALL');
  const [kindFilter, setKindFilter] = useState<KindFilter>('all');
  const [answerMode, setAnswerMode] = useState<AnswerMode>('two-mark');
  const [studyMode, setStudyMode] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);

  const [reviewedIds, setReviewedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reviewedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviewedIds]);

  // Handle scrolling when jumping from Course Outcomes map
  useEffect(() => {
    if (!pendingScrollId) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(pendingScrollId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setPendingScrollId(null);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [activeTab, pendingScrollId]);

  const toggleReviewed = (id: string) => {
    setReviewedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const totalQuestions = ALL_ASSIGNMENTS.reduce((sum, a) => sum + a.questions.length, 0);
  const reviewedCount = reviewedIds.length;
  const progressPct = totalQuestions > 0 ? Math.round((reviewedCount / totalQuestions) * 100) : 0;

  const currentAssignment =
    typeof activeTab === 'number'
      ? ALL_ASSIGNMENTS.find((a) => a.id === activeTab) ?? ALL_ASSIGNMENTS[0]
      : null;

  const filteredQuestions = useMemo(() => {
    if (!currentAssignment) return [];
    const q = searchQuery.trim().toLowerCase();
    return currentAssignment.questions.filter((item) => {
      if (coFilter !== 'ALL' && !item.cos.includes(coFilter)) return false;
      if (kindFilter === 'diagram' && !item.hasDiagram) return false;
      if (kindFilter === 'numerical' && !item.isNumerical) return false;
      if (!q) return true;
      const hay = [
        item.concept,
        item.subConcepts?.map((sc) => `${sc.label} ${sc.concept}`).join(' ') ?? '',
        item.question,
        item.summary,
        item.twoMarkAnswer.text ?? '',
        item.twoMarkAnswer.points.join(' '),
        item.twoMarkAnswer.equation ?? '',
        item.twoMarkAnswer.result ?? '',
        item.keyTakeaways.join(' '),
        item.cos.join(' '),
        ...item.blocks.map((b) => {
          if (b.type === 'paragraph' || b.type === 'heading') return b.text;
          if (b.type === 'callout') return `${b.title} ${b.body}`;
          if (b.type === 'list') return b.items.map((i) => `${i.label ?? ''} ${i.text}`).join(' ');
          if (b.type === 'table') return `${b.headers.join(' ')} ${b.rows.flat().join(' ')}`;
          if (b.type === 'equations') return b.items.map((e) => `${e.label ?? ''} ${e.equation} ${e.note ?? ''}`).join(' ');
          if (b.type === 'derivation') return `${b.title} ${b.answer}`;
          return '';
        }),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [currentAssignment, searchQuery, coFilter, kindFilter]);

  const activeAssignmentReviewed = currentAssignment
    ? currentAssignment.questions.filter((q) => reviewedIds.includes(q.id)).length
    : 0;

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    setCoFilter('ALL');
    setKindFilter('all');
    setSearchQuery('');
    setMobileTocOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToQuestion = (assignmentId: number, questionId: string) => {
    setActiveTab(assignmentId as ActiveTab);
    setCoFilter('ALL');
    setKindFilter('all');
    setSearchQuery('');
    setPendingScrollId(questionId);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setCoFilter('ALL');
    setKindFilter('all');
  };

  const scrollToAnchor = (id: string) => {
    setMobileTocOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      {/* 3-Zone Top Bar */}
      <header className="no-print sticky top-0 z-30 bg-paper/95 backdrop-blur-sm border-b border-hairline">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleSelectTab(1)}
            className="font-serif text-lg font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 cursor-pointer"
          >
            CHM 2041 Solutions
          </button>

          {/* Zone 2: Clean single-line text navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            {([1, 2, 3] as const).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => handleSelectTab(num)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                  activeTab === num
                    ? 'text-forest border-forest'
                    : 'text-ink-muted border-transparent hover:text-ink'
                }`}
              >
                Assignment {num}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleSelectTab('outcomes')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                activeTab === 'outcomes'
                  ? 'text-forest border-forest'
                  : 'text-ink-muted border-transparent hover:text-ink'
              }`}
            >
              Course Outcomes
            </button>
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-forest text-white text-xs font-medium hover:bg-forest-mid transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Handbook</span>
            </button>
          </div>
        </div>

        {/* Thin horizontal study progress track */}
        <div className="h-[2px] w-full bg-hairline/70">
          <div
            className="h-full bg-forest transition-all duration-300"
            style={{ width: `${progressPct}%` }}
            aria-label={`Overall study progress ${progressPct}%`}
          />
        </div>
      </header>

      {/* Mobile tab switcher (compact below top bar) */}
      <div className="no-print md:hidden border-b border-hairline bg-paper-warm/60 overflow-x-auto">
        <div className="flex items-center gap-1 px-4 py-2 min-w-max">
          {([1, 2, 3] as const).map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => handleSelectTab(num)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === num
                  ? 'bg-white text-forest shadow-xs border border-hairline'
                  : 'text-ink-muted'
              }`}
            >
              Assignment {num}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleSelectTab('outcomes')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'outcomes'
                ? 'bg-white text-forest shadow-xs border border-hairline'
                : 'text-ink-muted'
            }`}
          >
            Course Outcomes
          </button>
        </div>
      </div>

      {/* Print-only Institutional Header */}
      <div className="hidden print-only px-2 pb-4 mb-4 border-b border-ink">
        <p className="text-xs font-mono text-ink-muted">{COURSE_INFO.institution}</p>
        <h1 className="font-serif text-2xl font-semibold text-ink mt-1">
          {COURSE_INFO.courseCode}: {COURSE_INFO.courseName} —{' '}
          {currentAssignment
            ? `${currentAssignment.title} (${answerMode === 'two-mark' ? '2-Mark Solutions' : 'Encyclopedic Solutions'})`
            : 'Course Outcomes'}
        </h1>
        {currentAssignment && (
          <p className="text-sm text-ink-muted mt-1">{currentAssignment.topic}</p>
        )}
      </div>

      {/* Main Content Layout */}
      <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 print-full-width">
        {activeTab === 'outcomes' ? (
          <CourseOutcomesView
            assignments={ALL_ASSIGNMENTS}
            onJumpToQuestion={handleJumpToQuestion}
          />
        ) : currentAssignment ? (
          <div className="grid grid-cols-1 lg:grid-cols-[270px_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
            {/* Desktop Sticky Table of Contents Rail */}
            <aside className="no-print hidden lg:block sticky top-24 max-h-[calc(100vh-7.5rem)] overflow-y-auto subtle-scroll pr-2">
              <div className="pb-4 border-b border-hairline">
                <p className="text-xs font-mono text-ink-muted">
                  {currentAssignment.title} Progress
                </p>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="font-serif text-2xl font-medium text-ink tabular-nums">
                    {activeAssignmentReviewed} / {currentAssignment.questions.length}
                  </span>
                  <span className="text-xs text-ink-muted tabular-nums">
                    Total {reviewedCount}/{totalQuestions} reviewed
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 rounded-full bg-hairline overflow-hidden">
                  <div
                    className="h-full bg-forest transition-all duration-300"
                    style={{
                      width: `${Math.round(
                        (activeAssignmentReviewed / currentAssignment.questions.length) * 100,
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div className="mt-4 space-y-1">
                <p className="text-xs font-semibold text-ink-muted px-2 pb-1.5">Questions</p>
                {currentAssignment.questions.map((q) => {
                  const done = reviewedIds.includes(q.id);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => scrollToAnchor(q.id)}
                      className="w-full text-left flex items-start gap-2.5 px-2 py-2 rounded-lg text-xs leading-snug text-ink-muted hover:text-ink hover:bg-paper-warm/80 transition-colors cursor-pointer"
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded-sm flex items-center justify-center shrink-0 font-mono text-[10px] ${
                          done
                            ? 'bg-forest text-white'
                            : 'border border-hairline bg-white text-ink-muted'
                        }`}
                      >
                        {done ? <Check className="w-3 h-3" /> : q.number}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-ink leading-snug truncate">
                          {q.concept}
                        </span>
                        <span className="block text-[11px] text-ink-muted line-clamp-1 mt-0.5">
                          {q.question}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-4 border-t border-hairline px-2">
                <a
                  href={currentAssignment.sourcePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-forest hover:underline"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Open Original Question PDF</span>
                </a>
              </div>
            </aside>

            {/* Primary Reading Column */}
            <div className="min-w-0 space-y-7">
              {/* Editorial Monograph Hero Header */}
              <section className="no-print border-b border-hairline pb-7">
                <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                  <span>{COURSE_INFO.institution}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{COURSE_INFO.courseCode}</span>
                  <span aria-hidden="true">·</span>
                  <span>{COURSE_INFO.semester}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentAssignment.academicYear}</span>
                </div>

                <h1 className="mt-2.5 font-serif text-3xl sm:text-4xl font-medium tracking-[-0.015em] text-ink balance-text">
                  {currentAssignment.title}: {currentAssignment.topic}
                </h1>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted tabular-nums">
                    <span>{currentAssignment.questions.length} solved questions</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {currentAssignment.questions.filter((q) => q.hasDiagram).length} schematic diagrams
                    </span>
                    {currentAssignment.questions.some((q) => q.isNumerical) && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>
                          {currentAssignment.questions.filter((q) => q.isNumerical).length} worked numericals
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setMobileTocOpen(true)}
                      className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-hairline bg-white text-xs font-medium text-ink whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Menu className="w-3.5 h-3.5" />
                      <span>Index</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStudyMode((s) => !s)}
                      aria-pressed={studyMode}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        studyMode
                          ? 'bg-forest-soft text-forest border-forest/40'
                          : 'bg-white text-ink-muted border-hairline hover:text-ink'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{studyMode ? 'Self-Test: On' : 'Self-Test Mode'}</span>
                    </button>
                  </div>
                </div>
              </section>

              {/* Search & Filter Toolbar */}
              <section className="no-print space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search concepts, questions, equations, or laws..."
                      className="w-full rounded-lg border border-hairline bg-white pl-10 pr-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:outline-none focus:ring-2 focus:ring-forest/25"
                    />
                  </div>

                  {/* Interactive Answer Depth Segmented Control */}
                  <div className="inline-flex items-center p-1 rounded-lg bg-paper-warm border border-hairline self-start shrink-0">
                    {(
                      [
                        { id: 'two-mark', label: '2-Mark' },
                        { id: 'full', label: 'Full Article' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setAnswerMode(opt.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          answerMode === opt.id
                            ? 'bg-forest text-white shadow-xs'
                            : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {/* Interactive Kind Filter Segmented Control */}
                  <div className="inline-flex items-center p-1 rounded-lg bg-paper-warm border border-hairline self-start shrink-0">
                    {(
                      [
                        { id: 'all', label: 'All' },
                        { id: 'diagram', label: 'Diagrams' },
                        { id: 'numerical', label: 'Numericals' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setKindFilter(opt.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          kindFilter === opt.id
                            ? 'bg-white text-ink shadow-xs'
                            : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* CO Filter Row */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs text-ink-muted mr-1.5">Filter by outcome:</span>
                  {['ALL', ...COURSE_OUTCOMES.map((c) => c.code)]
                    .filter(
                      (code) =>
                        code === 'ALL' ||
                        currentAssignment.questions.some((q) => q.cos.includes(code)),
                    )
                    .map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setCoFilter(code)}
                        className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          coFilter === code
                            ? 'bg-forest text-white'
                            : 'bg-paper-warm/70 text-ink-muted hover:text-ink'
                        }`}
                      >
                        {code === 'ALL' ? 'All COs' : code}
                      </button>
                    ))}

                  {(searchQuery || coFilter !== 'ALL' || kindFilter !== 'all') && (
                    <button
                      type="button"
                      onClick={handleClearFilters}
                      className="ml-auto text-xs font-medium text-forest hover:underline cursor-pointer"
                    >
                      Clear filters
                    </button>
                  )}
                </div>
              </section>

              {/* Questions Feed */}
              {filteredQuestions.length === 0 ? (
                <div className="rounded-2xl border border-hairline bg-white px-6 py-12 text-center">
                  <p className="font-serif text-lg text-ink">No matching questions found</p>
                  <p className="text-sm text-ink-muted mt-1">
                    Try adjusting your search keywords or clearing active filters.
                  </p>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="mt-4 px-4 py-2 rounded-lg bg-forest text-white text-xs font-medium hover:bg-forest-mid transition-colors cursor-pointer"
                  >
                    Show All Questions
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredQuestions.map((question) => (
                    <QuestionCard
                      key={`${question.id}-${studyMode ? 'study' : 'read'}`}
                      question={question}
                      isReviewed={reviewedIds.includes(question.id)}
                      onToggleReviewed={toggleReviewed}
                      defaultOpen={!studyMode}
                      studyMode={studyMode}
                      answerMode={answerMode}
                    />
                  ))}
                </div>
              )}

              {/* Bottom Assignment Pagination */}
              <div className="no-print pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
                <div>
                  {currentAssignment.id > 1 && (
                    <button
                      type="button"
                      onClick={() => handleSelectTab((currentAssignment.id - 1) as ActiveTab)}
                      className="text-sm font-medium text-ink-muted hover:text-forest transition-colors cursor-pointer"
                    >
                      ← Assignment {currentAssignment.id - 1}
                    </button>
                  )}
                </div>
                <div>
                  {currentAssignment.id < 3 ? (
                    <button
                      type="button"
                      onClick={() => handleSelectTab((currentAssignment.id + 1) as ActiveTab)}
                      className="px-4 py-2 rounded-lg bg-paper-warm border border-hairline text-sm font-medium text-ink hover:border-forest hover:text-forest transition-colors cursor-pointer"
                    >
                      Next: Assignment {currentAssignment.id + 1} →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSelectTab('outcomes')}
                      className="px-4 py-2 rounded-lg bg-paper-warm border border-hairline text-sm font-medium text-ink hover:border-forest hover:text-forest transition-colors cursor-pointer"
                    >
                      View Course Outcomes Map →
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </main>

      {/* Mobile Index Drawer */}
      {mobileTocOpen && currentAssignment && (
        <div
          className="no-print fixed inset-0 z-50 bg-ink/50 backdrop-blur-[2px] flex justify-end lg:hidden"
          onClick={() => setMobileTocOpen(false)}
        >
          <div
            className="w-full max-w-xs h-full bg-paper border-l border-hairline p-5 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-hairline">
              <span className="font-serif text-lg font-medium text-ink">
                {currentAssignment.title} Index
              </span>
              <button
                type="button"
                onClick={() => setMobileTocOpen(false)}
                className="p-1.5 text-ink-muted hover:text-ink cursor-pointer"
                aria-label="Close index"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4 space-y-1.5">
              {currentAssignment.questions.map((q) => {
                const done = reviewedIds.includes(q.id);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => scrollToAnchor(q.id)}
                    className="w-full text-left flex items-start gap-2.5 px-2.5 py-2 rounded-lg text-xs leading-snug text-ink-muted hover:bg-white transition-colors cursor-pointer"
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded-sm flex items-center justify-center shrink-0 font-mono text-[10px] ${
                        done ? 'bg-forest text-white' : 'border border-hairline bg-white text-ink-muted'
                      }`}
                    >
                      {done ? <Check className="w-3 h-3" /> : q.number}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-ink">{q.concept}</span>
                      <span className="block text-[11px] text-ink-muted line-clamp-1 mt-0.5">
                        {q.question}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Quiet Editorial Footer */}
      <footer className="no-print border-t border-hairline bg-paper-warm/40 mt-8">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-ink-muted">
          <span>
            {COURSE_INFO.courseCode} · {COURSE_INFO.courseName} · {COURSE_INFO.institution}
          </span>
          <span className="tabular-nums">
            {totalQuestions} total questions solved · Progress saved locally in this browser
          </span>
        </div>
      </footer>
    </div>
  );
}
