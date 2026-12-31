import type { CourseOutcome, LearningLevel } from '../types/solutions';

export const COURSE_INFO = {
  institution: "ITER, Siksha 'O' Anusandhan (Deemed to be University)",
  programme: 'B.Tech (All Branches)',
  courseName: 'Introduction to Environmental Studies',
  courseCode: 'CHM 2041',
  semester: '3rd Semester',
  academicYear: '2026–27',
};

export const COURSE_OUTCOMES: CourseOutcome[] = [
  {
    code: 'CO1',
    description:
      'Ability to understand the Environment, its importance, interdisciplinary approach, Environment and its segments, Natural resources and conservation, Structure and function of ecosystem, ecological succession, Biodiversity, its values and conservation strategies.',
  },
  {
    code: 'CO2',
    description:
      'Analyze different types, sources and effect of water pollutants, their standard and applies engineering science principles to design of water pollution control strategies.',
  },
  {
    code: 'CO3',
    description:
      'Analyze different types of pollutants air, their measurement, standard and applies engineering science principles to design of air pollution control devices.',
  },
  {
    code: 'CO4',
    description:
      'Apply the knowledge on MSW Management, Hazardous waste management. Analyse and evaluate impact of noise pollution and basic remediation strategies.',
  },
  {
    code: 'CO5',
    description:
      'Ability to analyse different contemporary issues related to environment, such as global warming, ozone depletion, acid rain and their mitigation measures. Rainwater harvesting and watershed management.',
  },
  {
    code: 'CO6',
    description:
      'To understand environmental legislations and their application for sustainable development. Analyse and interpret EIA methodology for project, planning, approval and proper implementation based on health risk. Value of education and population growth.',
  },
];

export const LEARNING_LEVELS: LearningLevel[] = [
  { code: 'L1', label: 'Remembering', description: 'Recall definitions, facts, laws, and classifications.' },
  { code: 'L2', label: 'Understanding', description: 'Explain processes, mechanisms, and relationships.' },
  { code: 'L3', label: 'Applying', description: 'Use engineering principles and formulas to solve problems.' },
  { code: 'L4', label: 'Analysing', description: 'Break down systems, compare trade-offs, and evaluate parameters.' },
  { code: 'L5', label: 'Evaluating', description: 'Assess environmental impacts, policies, and standards.' },
  { code: 'L6', label: 'Creating', description: 'Design sustainable mitigation strategies and systems.' },
];
