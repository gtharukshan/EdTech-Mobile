import { SubjectModule } from '../types';

export const syllabusData: SubjectModule[] = [
  {
    id: 'combined-maths',
    name: 'Combined Mathematics',
    code: 'AL-CM-01',
    iconName: 'Calculator',
    teacherName: 'Mr. K. Perera',
    teacherTitle: 'B.Sc. Eng (Moratuwa), 18+ Yrs Experience',
    teacherAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
    overallProgress: 72,
    chapters: [
      {
        id: 'cm-ch-01',
        chapterNumber: 1,
        title: 'Pure Maths: Integration & Calculus',
        totalLessons: 8,
        completedLessons: 6,
        lessons: [
          { id: 'cm-l-01', title: 'Integration by Parts & Partial Fractions', subtitle: 'Advanced substitution methods for A/L past papers', durationMinutes: 45, completedPercent: 100, pdfUrl: 'https://example.com/maths-integration.pdf', hasPastPapers: true },
          { id: 'cm-l-02', title: 'Definite Integrals & Area Under Curves', subtitle: 'Bounding region areas & revolution volumes', durationMinutes: 50, completedPercent: 100, pdfUrl: 'https://example.com/definite-integrals.pdf', hasPastPapers: true },
          { id: 'cm-l-03', title: 'Differential Equations of First Order', subtitle: 'Separable variables & integrating factor', durationMinutes: 60, completedPercent: 40, pdfUrl: 'https://example.com/diff-equations.pdf', hasPastPapers: true },
        ],
      },
      {
        id: 'cm-ch-02',
        chapterNumber: 2,
        title: 'Applied Maths: Statics & Rigid Bodies',
        totalLessons: 6,
        completedLessons: 4,
        lessons: [
          { id: 'cm-l-04', title: 'Equilibrium of Rigid Bodies under Coplanar Forces', subtitle: 'Moments about an axis & Virtual Work', durationMinutes: 55, completedPercent: 100, hasPastPapers: true },
          { id: 'cm-l-05', title: 'Center of Gravity of Composite Laminas', subtitle: 'Integration for CG of solid cones & spheres', durationMinutes: 45, completedPercent: 70, hasPastPapers: true },
        ],
      },
      {
        id: 'cm-ch-03',
        chapterNumber: 3,
        title: 'Complex Numbers & De Moivre Theorem',
        totalLessons: 5,
        completedLessons: 5,
        lessons: [
          { id: 'cm-l-06', title: 'Argand Diagrams & Locus Problems', subtitle: 'Geometrical representation of |z - z0| = r', durationMinutes: 40, completedPercent: 100, hasPastPapers: true },
        ],
      },
    ],
  },
  {
    id: 'physics',
    name: 'Physics',
    code: 'AL-PHY-02',
    iconName: 'Zap',
    teacherName: 'Dr. S. Ramanathan',
    teacherTitle: 'Ph.D. Physics (Cambridge), Senior Lecturer',
    teacherAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    overallProgress: 68,
    chapters: [
      {
        id: 'phy-ch-01',
        chapterNumber: 1,
        title: 'Oscillations & Waves (Acoustics & Optics)',
        totalLessons: 7,
        completedLessons: 5,
        lessons: [
          { id: 'phy-l-01', title: 'Doppler Effect & Sound Intensity Levels', subtitle: 'Moving observer & source frequency shift equations', durationMinutes: 50, completedPercent: 100, hasPastPapers: true },
          { id: 'phy-l-02', title: 'Interference & Diffraction Grating', subtitle: 'Youngs double slit experiment & wave optics', durationMinutes: 55, completedPercent: 80, hasPastPapers: true },
        ],
      },
      {
        id: 'phy-ch-02',
        chapterNumber: 2,
        title: 'Current Electricity & Electronics',
        totalLessons: 9,
        completedLessons: 6,
        lessons: [
          { id: 'phy-l-03', title: 'Kirchhoff Laws & Potentiometer Circuits', subtitle: 'Internal resistance determination & null points', durationMinutes: 60, completedPercent: 100, hasPastPapers: true },
          { id: 'phy-l-04', title: 'Operational Amplifiers (Op-Amps)', subtitle: 'Inverting, non-inverting & comparator circuits', durationMinutes: 50, completedPercent: 50, hasPastPapers: true },
        ],
      },
    ],
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    code: 'AL-CHE-03',
    iconName: 'FlaskConical',
    teacherName: 'Prof. N. Jayasinghe',
    teacherTitle: 'M.Sc. Chemistry (Colombo), Author & Examiner',
    teacherAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    overallProgress: 81,
    chapters: [
      {
        id: 'che-ch-01',
        chapterNumber: 1,
        title: 'Organic Reaction Mechanisms & Synthesis',
        totalLessons: 10,
        completedLessons: 9,
        lessons: [
          { id: 'che-l-01', title: 'Electrophilic Addition of Alkenes & Alkynes', subtitle: 'Markovnikov rule & carbocation stability', durationMinutes: 45, completedPercent: 100, hasPastPapers: true },
          { id: 'che-l-02', title: 'Nucleophilic Substitution (SN1 vs SN2)', subtitle: 'Steric hindrance & solvent polarity factors', durationMinutes: 50, completedPercent: 100, hasPastPapers: true },
        ],
      },
      {
        id: 'che-ch-02',
        chapterNumber: 2,
        title: 'Chemical Equilibrium & pH Calculations',
        totalLessons: 6,
        completedLessons: 4,
        lessons: [
          { id: 'che-l-03', title: 'Buffer Solutions & Solubility Product (Ksp)', subtitle: 'Henderson-Hasselbalch equation & common ion effect', durationMinutes: 55, completedPercent: 65, hasPastPapers: true },
        ],
      },
    ],
  },
  {
    id: 'biology',
    name: 'Biology',
    code: 'AL-BIO-04',
    iconName: 'Dna',
    teacherName: 'Dr. M. Wickramasinghe',
    teacherTitle: 'M.D., Senior Biology Resource Person',
    teacherAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200',
    overallProgress: 60,
    chapters: [
      {
        id: 'bio-ch-01',
        chapterNumber: 1,
        title: 'Molecular Biology & Genetics',
        totalLessons: 8,
        completedLessons: 4,
        lessons: [
          { id: 'bio-l-01', title: 'DNA Replication & Transcription Mechanism', subtitle: 'RNA Polymerase & Okazaki fragments', durationMinutes: 50, completedPercent: 100, hasPastPapers: true },
          { id: 'bio-l-02', title: 'Recombinant DNA Technology & PCR', subtitle: 'Restriction enzymes & gel electrophoresis', durationMinutes: 45, completedPercent: 20, hasPastPapers: true },
        ],
      },
    ],
  },
];
