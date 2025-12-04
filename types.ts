export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password?: string; // In a real app, never store plain text
}

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  email: string;
  phone: string;
  mainLanguage: string;
}

export interface Teacher {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  languages: string[];
  availability: string;
}

export interface Course {
  id: string;
  language: string;
  level: string; // A1, A2, etc.
  schedule: string;
  teacherId: string;
  capacity: number;
}

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  enrollmentDate: string;
}

export interface Payment {
  id: string;
  studentId: string;
  amount: number;
  type: 'INSCRIPTION' | 'MONTHLY';
  paymentDate: string;
}

export type ViewState = 
  | 'LOGIN'
  | 'HOME'
  | 'STUDENTS'
  | 'STUDENT_DETAIL'
  | 'TEACHERS'
  | 'TEACHER_DETAIL'
  | 'COURSES'
  | 'COURSE_DETAIL'
  | 'ENROLLMENTS'
  | 'PAYMENTS';
