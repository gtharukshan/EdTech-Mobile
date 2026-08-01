import { TeacherContact } from '../types';

export const teacherData: TeacherContact[] = [
  {
    id: 't-01',
    name: 'Mr. K. Perera',
    subject: 'Combined Mathematics',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
    isOnline: true,
    unreadCount: 2,
  },
  {
    id: 't-02',
    name: 'Dr. S. Ramanathan',
    subject: 'Physics',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    isOnline: false,
    lastSeen: '10 mins ago',
    unreadCount: 0,
  },
  {
    id: 't-03',
    name: 'Prof. N. Jayasinghe',
    subject: 'Chemistry',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    isOnline: true,
    unreadCount: 1,
  },
  {
    id: 't-04',
    name: 'Dr. M. Wickramasinghe',
    subject: 'Biology',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200',
    isOnline: false,
    lastSeen: '1 hour ago',
    unreadCount: 0,
  },
];
