import {
  AttendanceRecord,
  ClassSession,
  ExamResult,
  Invoice,
  BookItem,
  NotificationItem,
  UserProfile,
} from '../types';

export const mockUser: UserProfile = {
  id: 'std-2026-8819',
  fullName: 'Kavindu Bandara',
  email: 'kavindu.bandara@science.lk',
  indexNumber: 'AL/2026/PHY/8819',
  nic: '200428901234',
  stream: 'Physical Science',
  campusCenter: 'Hatton Main Auditorium Campus',
  batchYear: '2026 A/L Batch',
  avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200',
  phone: '+94 77 123 4567',
  guardianName: 'Dharmadasa Bandara',
  guardianPhone: '+94 71 987 6543',
  isBiometricEnabled: true,
};

export const mockClassSessions: ClassSession[] = [
  {
    id: 'cs-01',
    subjectName: 'Combined Mathematics',
    subjectId: 'combined-maths',
    teacherName: 'Mr. K. Perera',
    startTime: '08:30 AM',
    endTime: '11:30 AM',
    hallName: 'Auditorium Hall A (Hatton)',
    status: 'Live',
    zoomLink: 'https://zoom.us/j/9876543210',
  },
  {
    id: 'cs-02',
    subjectName: 'Physics',
    subjectId: 'physics',
    teacherName: 'Dr. S. Ramanathan',
    startTime: '01:00 PM',
    endTime: '04:00 PM',
    hallName: 'Lab Complex B (Hatton)',
    status: 'Upcoming',
  },
  {
    id: 'cs-03',
    subjectName: 'Chemistry',
    subjectId: 'chemistry',
    teacherName: 'Prof. N. Jayasinghe',
    startTime: '04:30 PM',
    endTime: '06:30 PM',
    hallName: 'Lecture Room 3',
    status: 'Upcoming',
  },
];

export const mockAttendanceRecords: AttendanceRecord[] = [
  { id: 'att-01', date: '2026-07-26', status: 'Present', checkInTime: '08:14 AM', subjectName: 'Combined Mathematics', method: 'Gate QR' },
  { id: 'att-02', date: '2026-07-25', status: 'Present', checkInTime: '08:22 AM', subjectName: 'Physics', method: 'Gate QR' },
  { id: 'att-03', date: '2026-07-24', status: 'Present', checkInTime: '08:10 AM', subjectName: 'Chemistry', method: 'Gate QR' },
  { id: 'att-04', date: '2026-07-22', status: 'Late', checkInTime: '08:45 AM', subjectName: 'Combined Mathematics', method: 'NFC' },
  { id: 'att-05', date: '2026-07-21', status: 'Absent', subjectName: 'Physics', method: 'Manual' },
];

export const mockExamResults: ExamResult[] = [
  {
    id: 'ex-01',
    examTitle: 'A/L Model Paper 04 (All Island)',
    date: '2026-07-15',
    subjectId: 'combined-maths',
    marksObtained: 89,
    maxMarks: 100,
    islandRank: 14,
    batchRank: 2,
    districtRank: 1,
    grade: 'A',
    weakTopics: ['Differential Equations', 'Virtual Work in Statics'],
  },
  {
    id: 'ex-02',
    examTitle: 'Physics Term Assessment 03',
    date: '2026-07-02',
    subjectId: 'physics',
    marksObtained: 84,
    maxMarks: 100,
    islandRank: 28,
    batchRank: 4,
    districtRank: 2,
    grade: 'A',
    weakTopics: ['Op-Amps Comparators', 'Diffraction Grating'],
  },
  {
    id: 'ex-03',
    examTitle: 'Chemistry Revision Paper 02',
    date: '2026-06-20',
    subjectId: 'chemistry',
    marksObtained: 92,
    maxMarks: 100,
    islandRank: 8,
    batchRank: 1,
    districtRank: 1,
    grade: 'A',
    weakTopics: ['Solubility Product Ksp'],
  },
];

export const mockBooks: BookItem[] = [
  {
    id: 'bk-01',
    title: 'A/L Combined Mathematics Past Paper Analysis (2010 - 2025)',
    author: 'Mr. K. Perera',
    subjectId: 'combined-maths',
    priceLKR: 2800,
    rating: 4.9,
    coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300',
    isWishlisted: true,
  },
  {
    id: 'bk-02',
    title: 'Physics Master Formulae & Problem Solvers Guide',
    author: 'Dr. S. Ramanathan',
    subjectId: 'physics',
    priceLKR: 2400,
    rating: 4.8,
    coverImage: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300',
    isWishlisted: false,
  },
  {
    id: 'bk-03',
    title: 'Organic Chemistry Reaction Mechanism Map',
    author: 'Prof. N. Jayasinghe',
    subjectId: 'chemistry',
    priceLKR: 1950,
    rating: 5.0,
    coverImage: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=300',
    isWishlisted: true,
  },
];

export const mockInvoices: Invoice[] = [
  {
    id: 'INV-2026-07',
    monthYear: 'July 2026 Tuition Fee',
    amountLKR: 7500,
    dueDate: '2026-07-31',
    status: 'Paid',
    paidDate: '2026-07-02',
    paymentMethod: 'LANKAQR (Bank of Ceylon)',
    receiptNumber: 'REC-992140',
  },
  {
    id: 'INV-2026-08',
    monthYear: 'August 2026 Tuition Fee',
    amountLKR: 7500,
    dueDate: '2026-08-10',
    status: 'Pending',
  },
];

export const mockNotifications: NotificationItem[] = [
  {
    id: 'notif-01',
    title: 'Class Gate Attendance Logged',
    body: 'Checked in at Hatton Main Campus at 08:14 AM for Combined Maths.',
    category: 'Attendance',
    timestamp: '2 hours ago',
    isRead: false,
  },
  {
    id: 'notif-02',
    title: 'All-Island Rank Published',
    body: 'Model Paper 04 results released! You placed #14 in Island Rank.',
    category: 'Exam',
    timestamp: '1 day ago',
    isRead: false,
  },
  {
    id: 'notif-03',
    title: 'New Whiteboard Photos Uploaded',
    body: 'Dr. S. Ramanathan uploaded 12 high-resolution Physics board snaps.',
    category: 'Homework',
    timestamp: '2 days ago',
    isRead: true,
  },
];

export const mockAIPrompts = [
  'Explain Integration by Parts step-by-step',
  'Derive Bernoulli Equation in Fluid Dynamics',
  'Solve Organic Chemistry SN1 vs SN2 mechanism',
  'Calculate pH of a weak acid buffer solution',
  'What is the formula for Virtual Work in Statics?',
];
