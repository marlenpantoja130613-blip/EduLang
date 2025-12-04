import { User, Student, Teacher, Course, Enrollment, Payment, UserRole } from '../types';

// Initial Seed Data
const INITIAL_USERS: User[] = [
  { id: 'u1', name: 'Admin User', email: 'admin@edulang.com', role: UserRole.ADMIN, password: '123' },
  { id: 'u2', name: 'John Teacher', email: 'teacher@edulang.com', role: UserRole.TEACHER, password: '123' },
  { id: 'u3', name: 'Jane Student', email: 'student@edulang.com', role: UserRole.STUDENT, password: '123' },
];

const INITIAL_TEACHERS: Teacher[] = [
  { id: 't1', firstName: 'John', lastName: 'Doe', email: 'john@edulang.com', languages: ['English', 'Spanish'], availability: 'Mon-Wed 9-12' },
];

const INITIAL_COURSES: Course[] = [
  { id: 'c1', language: 'English', level: 'B1', schedule: 'Mon 10:00', teacherId: 't1', capacity: 20 },
];

class DatabaseService {
  private get<T>(key: string, initial: T[]): T[] {
    const data = localStorage.getItem(key);
    if (!data) {
      localStorage.setItem(key, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(data);
  }

  private set<T>(key: string, data: T[]): void {
    localStorage.setItem(key, JSON.stringify(data));
  }

  // Users
  getUsers(): User[] { return this.get('users', INITIAL_USERS); }
  
  // Students
  getStudents(): Student[] { return this.get('students', []); }
  saveStudent(student: Student): void {
    const list = this.getStudents();
    const index = list.findIndex(s => s.id === student.id);
    if (index >= 0) list[index] = student;
    else list.push(student);
    this.set('students', list);
  }
  deleteStudent(id: string): void {
    const list = this.getStudents().filter(s => s.id !== id);
    this.set('students', list);
  }

  // Teachers
  getTeachers(): Teacher[] { return this.get('teachers', INITIAL_TEACHERS); }
  saveTeacher(teacher: Teacher): void {
    const list = this.getTeachers();
    const index = list.findIndex(t => t.id === teacher.id);
    if (index >= 0) list[index] = teacher;
    else list.push(teacher);
    this.set('teachers', list);
  }
  deleteTeacher(id: string): void {
    const list = this.getTeachers().filter(t => t.id !== id);
    this.set('teachers', list);
  }

  // Courses
  getCourses(): Course[] { return this.get('courses', INITIAL_COURSES); }
  saveCourse(course: Course): void {
    const list = this.getCourses();
    const index = list.findIndex(c => c.id === course.id);
    if (index >= 0) list[index] = course;
    else list.push(course);
    this.set('courses', list);
  }
  deleteCourse(id: string): void {
    const list = this.getCourses().filter(c => c.id !== id);
    this.set('courses', list);
  }

  // Enrollments
  getEnrollments(): Enrollment[] { return this.get('enrollments', []); }
  saveEnrollment(enrollment: Enrollment): void {
    const list = this.getEnrollments();
    // Check if already enrolled
    if (list.some(e => e.studentId === enrollment.studentId && e.courseId === enrollment.courseId && e.id !== enrollment.id)) {
      throw new Error("Student already enrolled in this course");
    }
    // Check capacity
    const course = this.getCourses().find(c => c.id === enrollment.courseId);
    if (course) {
        const currentCount = list.filter(e => e.courseId === course.id && e.id !== enrollment.id).length;
        if (currentCount >= course.capacity) {
            throw new Error("Course is full");
        }
    }

    const index = list.findIndex(e => e.id === enrollment.id);
    if (index >= 0) list[index] = enrollment;
    else list.push(enrollment);
    this.set('enrollments', list);
  }
  deleteEnrollment(id: string): void {
    const list = this.getEnrollments().filter(e => e.id !== id);
    this.set('enrollments', list);
  }

  // Payments
  getPayments(): Payment[] { return this.get('payments', []); }
  savePayment(payment: Payment): void {
    const list = this.getPayments();
    const index = list.findIndex(p => p.id === payment.id);
    if (index >= 0) list[index] = payment;
    else list.push(payment);
    this.set('payments', list);
  }
}

export const db = new DatabaseService();
