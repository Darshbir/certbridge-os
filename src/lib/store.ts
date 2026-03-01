import { create } from "zustand";
import type { AssessmentForm, QuizState } from "@/types";

/* ── Pipeline stage labels (6 agents) ─────────────────── */

export const PIPELINE_LABELS = [
  "Profile",
  "Eligibility",
  "Learn Path",
  "Study Plan",
  "Assessment",
  "Feedback",
] as const;

/* ── Store shape ──────────────────────────────────────── */

interface AppState {
  /* pipeline */
  pipelineStep: number;
  setPipelineStep: (step: number) => void;
  advancePipeline: () => void;

  /* assessment wizard (0-3) */
  assessmentStep: number;
  setAssessmentStep: (step: number) => void;
  assessmentForm: AssessmentForm;
  updateAssessmentForm: (patch: Partial<AssessmentForm>) => void;

  /* learning paths */
  selectedPaths: number[];
  togglePath: (index: number) => void;

  /* study plan */
  expandedWeek: number;
  setExpandedWeek: (week: number) => void;

  /* quiz */
  quiz: QuizState;
  answerQuestion: (questionIndex: number, optionIndex: number) => void;
  submitQuiz: () => void;
  nextQuestion: (total: number) => void;
  resetQuiz: () => void;
}

/* ── Default values ───────────────────────────────────── */

const defaultAssessmentForm: AssessmentForm = {
  cert: "",
  level: "",
  domains: [],
  hours: "",
  examDate: "",
};

const defaultQuiz: QuizState = {
  currentQ: 0,
  answers: {},
  submitted: false,
  done: false,
};

/* ── Store ────────────────────────────────────────────── */

export const useAppStore = create<AppState>((set) => ({
  pipelineStep: 0,
  setPipelineStep: (step) => set({ pipelineStep: step }),
  advancePipeline: () =>
    set((s) => ({
      pipelineStep: Math.min(s.pipelineStep + 1, PIPELINE_LABELS.length - 1),
    })),

  assessmentStep: 0,
  setAssessmentStep: (step) => set({ assessmentStep: step }),
  assessmentForm: defaultAssessmentForm,
  updateAssessmentForm: (patch) =>
    set((s) => ({ assessmentForm: { ...s.assessmentForm, ...patch } })),

  selectedPaths: [0, 1],
  togglePath: (index) =>
    set((s) => ({
      selectedPaths: s.selectedPaths.includes(index)
        ? s.selectedPaths.filter((i) => i !== index)
        : [...s.selectedPaths, index],
    })),

  expandedWeek: 0,
  setExpandedWeek: (week) => set({ expandedWeek: week }),

  quiz: defaultQuiz,
  answerQuestion: (qi, oi) =>
    set((s) => ({
      quiz: { ...s.quiz, answers: { ...s.quiz.answers, [qi]: oi } },
    })),
  submitQuiz: () =>
    set((s) => ({ quiz: { ...s.quiz, submitted: true } })),
  nextQuestion: (total) =>
    set((s) => {
      const next = s.quiz.currentQ + 1;
      return next >= total
        ? { quiz: { ...s.quiz, done: true } }
        : { quiz: { ...s.quiz, currentQ: next, submitted: false } };
    }),
  resetQuiz: () => set({ quiz: defaultQuiz }),
}));
