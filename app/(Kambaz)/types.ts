export interface User {
  _id: string;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  email: string;
  dob?: string;
  role: "STUDENT" | "FACULTY" | "ADMIN" | "USER";
  loginId?: string;
  section?: string;
  lastActivity?: string;
  totalActivity?: string;
}

export interface Course {
  _id: string;
  name: string;
  number: string;
  credits: number;
  description: string;
  department?: string;
  startDate?: string;
  endDate?: string;
}

export interface Module {
  _id: string;
  name: string;
  description: string;
  course: string;
  lessons?: Lesson[];
}

export interface Lesson {
  _id: string;
  name: string;
  description: string;
  module: string;
}

export interface Assignment {
  _id: string;
  title: string;
  course: string;
  description: string;
  points: number;
  dueDate: string;
  availableDate: string;
  availableUntilDate: string;
}

export interface Enrollment {
  _id: string;
  user: string;
  course: string;
  grade?: number;
  letterGrade?: string;
  enrollmentDate?: Date;
  status?: "ENROLLED" | "DROPPED" | "COMPLETED";
}