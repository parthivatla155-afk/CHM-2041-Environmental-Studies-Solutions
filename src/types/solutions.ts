export type DiagramId =
  | 'atmosphere-layers'
  | 'nitrogen-cycle'
  | 'energy-flow'
  | 'ecological-succession'
  | 'biomagnification'
  | 'eutrophication'
  | 'activated-sludge'
  | 'coagulation-flocculation'
  | 'sedimentation-tank'
  | 'electrostatic-precipitator'
  | 'msw-management'
  | 'sustainable-pillars'
  | 'cfc-ozone-cycle'
  | 'greenhouse-effect'
  | 'photochemical-smog'
  | 'eia-procedure';

export type CalculatorId = 'wtp-dosage' | 'baghouse-sizing';

export type SolutionBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered?: boolean; items: { label?: string; text: string }[] }
  | { type: 'table'; caption?: string; headers: string[]; rows: string[][] }
  | { type: 'equations'; title?: string; items: { label?: string; equation: string; note?: string }[] }
  | { type: 'callout'; title: string; body: string }
  | { type: 'derivation'; title: string; steps: { step: string; formula?: string; result?: string }[]; answer: string }
  | { type: 'diagram'; id: DiagramId; figureLabel: string; caption: string }
  | { type: 'calculator'; id: CalculatorId };

export interface SubConcept {
  label: string;
  concept: string;
}

export interface TwoMarkAnswer {
  text?: string;
  points: string[];
  equation?: string;
  result?: string;
}

export interface QuestionSolution {
  id: string;
  assignmentId: number;
  number: number;
  concept: string;
  subConcepts?: SubConcept[];
  question: string;
  cos: string[];
  learningLevels: string[];
  hasDiagram?: boolean;
  isNumerical?: boolean;
  summary: string;
  twoMarkAnswer: TwoMarkAnswer;
  blocks: SolutionBlock[];
  keyTakeaways: string[];
}

export interface Assignment {
  id: number;
  title: string;
  shortTitle: string;
  topic: string;
  academicYear: string;
  sourcePdf: string;
  questions: QuestionSolution[];
}

export interface CourseOutcome {
  code: string;
  description: string;
}

export interface LearningLevel {
  code: string;
  label: string;
  description: string;
}
