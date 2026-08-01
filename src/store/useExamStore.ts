import { create } from 'zustand';
import { ExamResult } from '../types';
import { mockExamResults } from '../constants/mockData';

interface ExamState {
  examResults: ExamResult[];
  predictedGrade: string;
  predictedIslandRank: number;
  weakTopics: string[];
}

export const useExamStore = create<ExamState>(() => ({
  examResults: mockExamResults,
  predictedGrade: 'A, A, A',
  predictedIslandRank: 14,
  weakTopics: [
    'Differential Equations (Pure Maths)',
    'Op-Amps & Comparators (Physics)',
    'Solubility Product Ksp (Chemistry)',
    'Recombinant DNA Technology (Biology)',
  ],
}));
