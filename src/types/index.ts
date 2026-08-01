export type StreamType = 'Physical Science' | 'Bio Science';

export type SubjectId = 'combined-maths' | 'physics' | 'chemistry' | 'biology';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  indexNumber: string;
  nic: string;
  stream: StreamType;
  campusCenter: string;
  batchYear: string;
  avatarUrl: string;
  phone: string;
  guardianName: string;
  guardianPhone: string;
  isBiometricEnabled: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  completedPercent: number;
  pdfUrl?: string;
  videoUrl?: string;
  hasPastPapers: boolean;
}

export interface Chapter {
  id: string;
  chapterNumber: number;
  title: string;
  totalLessons: number;
  completedLessons: number;
  lessons: Lesson[];
}

export interface SubjectModule {
  id: SubjectId;
  name: string;
  code: string;
  iconName: string;
  teacherName: string;
  teacherTitle: string;
  teacherAvatar: string;
  overallProgress: number;
  chapters: Chapter[];
}

export interface ClassSession {
  id: string;
  subjectName: string;
  subjectId: SubjectId;
  teacherName: string;
  startTime: string;
  endTime: string;
  hallName: string;
  status: 'Upcoming' | 'Live' | 'Completed';
  zoomLink?: string;
}

export interface AttendanceRecord {
  id: string;
  date: string; // YYYY-MM-DD
  status: 'Present' | 'Absent' | 'Late';
  checkInTime?: string;
  subjectName: string;
  method: 'Gate QR' | 'NFC' | 'Manual';
}

export interface ExamResult {
  id: string;
  examTitle: string;
  date: string;
  subjectId: SubjectId;
  marksObtained: number;
  maxMarks: number;
  islandRank: number;
  batchRank: number;
  districtRank: number;
  grade: string;
  weakTopics: string[];
}

export interface AIProblemSolution {
  id: string;
  query: string;
  subjectId: SubjectId;
  stepByStep: string[];
  finalAnswer: string;
  keyFormulas: string[];
  timestamp: string;
}

export interface TeacherContact {
  id: string;
  name: string;
  subject: string;
  avatar: string;
  isOnline: boolean;
  lastSeen?: string;
  unreadCount: number;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isTeacher: boolean;
  attachmentType?: 'image' | 'pdf' | 'audio';
  attachmentUrl?: string;
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  subjectId: SubjectId;
  priceLKR: number;
  rating: number;
  coverImage: string;
  isWishlisted: boolean;
}

export interface Invoice {
  id: string;
  monthYear: string;
  amountLKR: number;
  dueDate: string;
  status: 'Paid' | 'Pending' | 'Overdue';
  paidDate?: string;
  paymentMethod?: string;
  receiptNumber?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  category: 'Attendance' | 'Exam' | 'Homework' | 'Payment' | 'AI' | 'Announcement';
  timestamp: string;
  isRead: boolean;
}
