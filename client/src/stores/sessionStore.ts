import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ModuleResult {
    moduleId: string;
    score: number;
    totalQuestions: number;
    hazardMistakes: number;
    hintsUsed: number;
    completedAt: string;
    conceptScores: Record<string, number>;
    timeSpentSeconds: number;
}

interface SessionState {
    // Current session
    currentModuleId: string | null;
    currentStep: number;
    totalSteps: number;
    completedSteps: number[];
    hazardMistakes: number;
    hintsUsed: number;
    sessionStartTime: number | null;
    isPaused: boolean;

    // Assessment
    assessmentAnswers: Record<number, string>;
    assessmentScore: number | null;
    conceptScores: Record<string, number>;

    // History
    completedModules: ModuleResult[];

    // Actions
    startSession: (moduleId: string, totalSteps: number) => void;
    completeStep: (stepIndex: number) => void;
    addHazardMistake: () => void;
    addHintUsed: () => void;
    togglePause: () => void;
    setAssessmentAnswer: (questionIndex: number, answer: string) => void;
    finishAssessment: (score: number, total: number, conceptScores: Record<string, number>) => void;
    saveModuleResult: () => void;
    resetSession: () => void;
}

export const useSessionStore = create<SessionState>()(
    persist(
        (set, get) => ({
            currentModuleId: null,
            currentStep: 0,
            totalSteps: 0,
            completedSteps: [],
            hazardMistakes: 0,
            hintsUsed: 0,
            sessionStartTime: null,
            isPaused: false,
            assessmentAnswers: {},
            assessmentScore: null,
            conceptScores: {},
            completedModules: [],

            startSession: (moduleId, totalSteps) =>
                set({
                    currentModuleId: moduleId,
                    currentStep: 0,
                    totalSteps,
                    completedSteps: [],
                    hazardMistakes: 0,
                    hintsUsed: 0,
                    sessionStartTime: Date.now(),
                    isPaused: false,
                    assessmentAnswers: {},
                    assessmentScore: null,
                    conceptScores: {},
                }),

            completeStep: (stepIndex) =>
                set((state) => ({
                    completedSteps: [...state.completedSteps, stepIndex],
                    currentStep: stepIndex + 1,
                })),

            addHazardMistake: () =>
                set((state) => ({ hazardMistakes: state.hazardMistakes + 1 })),

            addHintUsed: () =>
                set((state) => ({ hintsUsed: state.hintsUsed + 1 })),

            togglePause: () =>
                set((state) => ({ isPaused: !state.isPaused })),

            setAssessmentAnswer: (questionIndex, answer) =>
                set((state) => ({
                    assessmentAnswers: { ...state.assessmentAnswers, [questionIndex]: answer },
                })),

            finishAssessment: (score, _total, conceptScores) =>
                set({ assessmentScore: score, conceptScores }),

            saveModuleResult: () => {
                const state = get();
                if (!state.currentModuleId || state.assessmentScore === null) return;

                const result: ModuleResult = {
                    moduleId: state.currentModuleId,
                    score: state.assessmentScore,
                    totalQuestions: Object.keys(state.assessmentAnswers).length,
                    hazardMistakes: state.hazardMistakes,
                    hintsUsed: state.hintsUsed,
                    completedAt: new Date().toISOString(),
                    conceptScores: state.conceptScores,
                    timeSpentSeconds: state.sessionStartTime
                        ? Math.floor((Date.now() - state.sessionStartTime) / 1000)
                        : 0,
                };

                set((s) => ({
                    completedModules: [...s.completedModules, result],
                }));
            },

            resetSession: () =>
                set({
                    currentModuleId: null,
                    currentStep: 0,
                    totalSteps: 0,
                    completedSteps: [],
                    hazardMistakes: 0,
                    hintsUsed: 0,
                    sessionStartTime: null,
                    isPaused: false,
                    assessmentAnswers: {},
                    assessmentScore: null,
                    conceptScores: {},
                }),
        }),
        { name: 'labsafe-session' }
    )
);
