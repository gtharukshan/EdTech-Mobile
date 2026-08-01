import { create } from 'zustand';
import { SubjectId } from '../types';

export interface SubjectTopicMastery {
  topicName: string;
  masteryPercent: number;
  gradeAStudentsCount: number;
  weakStudentsCount: number;
}

interface TeacherAnalyticsState {
  getSubjectTopics: (subjectId: SubjectId) => SubjectTopicMastery[];
  averageAttendancePercent: number;
  averageExamScore: number;
  topRankerName: string;
}

export const topicAnalyticsData: Record<SubjectId, SubjectTopicMastery[]> = {
  'combined-maths': [
    { topicName: 'Calculus & Integration', masteryPercent: 88, gradeAStudentsCount: 210, weakStudentsCount: 25 },
    { topicName: 'Algebra & Matrices', masteryPercent: 92, gradeAStudentsCount: 245, weakStudentsCount: 15 },
    { topicName: 'Trigonometry & Identities', masteryPercent: 84, gradeAStudentsCount: 190, weakStudentsCount: 38 },
    { topicName: 'Statics & Dynamics', masteryPercent: 78, gradeAStudentsCount: 165, weakStudentsCount: 45 },
  ],
  physics: [
    { topicName: 'Mechanics & Dynamics', masteryPercent: 82, gradeAStudentsCount: 185, weakStudentsCount: 32 },
    { topicName: 'Electricity & Magnetism', masteryPercent: 89, gradeAStudentsCount: 220, weakStudentsCount: 20 },
    { topicName: 'Waves & Oscillations', masteryPercent: 86, gradeAStudentsCount: 200, weakStudentsCount: 28 },
    { topicName: 'Electronics & Op-Amps', masteryPercent: 75, gradeAStudentsCount: 150, weakStudentsCount: 50 },
  ],
  chemistry: [
    { topicName: 'Organic Reaction Mechanisms', masteryPercent: 90, gradeAStudentsCount: 230, weakStudentsCount: 18 },
    { topicName: 'Physical Chem & Equilibrium', masteryPercent: 85, gradeAStudentsCount: 195, weakStudentsCount: 30 },
    { topicName: 'Inorganic Qualitative Analysis', masteryPercent: 79, gradeAStudentsCount: 160, weakStudentsCount: 42 },
  ],
  biology: [
    { topicName: 'Genetics & Molecular Biology', masteryPercent: 94, gradeAStudentsCount: 260, weakStudentsCount: 10 },
    { topicName: 'Ecology & Biodiversity', masteryPercent: 91, gradeAStudentsCount: 240, weakStudentsCount: 14 },
    { topicName: 'Human Biology & Physiology', masteryPercent: 87, gradeAStudentsCount: 210, weakStudentsCount: 26 },
  ],
};

export const useTeacherAnalyticsStore = create<TeacherAnalyticsState>(() => ({
  getSubjectTopics: (subjectId: SubjectId) => topicAnalyticsData[subjectId] || topicAnalyticsData['combined-maths'],
  averageAttendancePercent: 93.4,
  averageExamScore: 84.6,
  topRankerName: 'Nimali Senanayake (Island #02)',
}));
