import axios from "axios";
import { Course, Module, Assignment, User } from "../types";

const axiosWithCredentials = axios.create({ withCredentials: true });

export const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export const COURSES_API = `${HTTP_SERVER}/api/courses`;
export const USERS_API = `${HTTP_SERVER}/api/users`;

// Courses
export const fetchAllCourses = async (): Promise<Course[]> => {
  const { data } = await axiosWithCredentials.get<Course[]>(COURSES_API);
  return data;
};

export const fetchCoursesForUser = async (userId: string): Promise<Course[]> => {
  const { data } = await axiosWithCredentials.get<Course[]>(`${USERS_API}/${userId}/courses`);
  return data;
};

export const createCourse = async (course: Partial<Course>): Promise<Course> => {
  const { data } = await axiosWithCredentials.post<Course>(COURSES_API, course);
  return data;
};

export const updateCourse = async (courseId: string, course: Partial<Course>): Promise<Course> => {
  const { data } = await axiosWithCredentials.put<Course>(`${COURSES_API}/${courseId}`, course);
  return data;
};

export const deleteCourse = async (courseId: string): Promise<void> => {
  await axiosWithCredentials.delete(`${COURSES_API}/${courseId}`);
};

// Modules
export const findModulesForCourse = async (courseId: string): Promise<Module[]> => {
  const { data } = await axiosWithCredentials.get<Module[]>(`${COURSES_API}/${courseId}/modules`);
  return data;
};

export const createModule = async (courseId: string, module: Partial<Module>): Promise<Module> => {
  const { data } = await axiosWithCredentials.post<Module>(`${COURSES_API}/${courseId}/modules`, module);
  return data;
};

export const updateModule = async (courseId: string, module: Module): Promise<Module> => {
  const { data } = await axiosWithCredentials.put<Module>(
    `${COURSES_API}/${courseId}/modules/${module._id}`,
    module
  );
  return data;
};

export const deleteModule = async (courseId: string, moduleId: string): Promise<void> => {
  await axiosWithCredentials.delete(`${COURSES_API}/${courseId}/modules/${moduleId}`);
};

// Assignments
export const findAssignmentsForCourse = async (courseId: string): Promise<Assignment[]> => {
  const { data } = await axiosWithCredentials.get<Assignment[]>(`${COURSES_API}/${courseId}/assignments`);
  return data;
};

export const createAssignment = async (courseId: string, assignment: Partial<Assignment>): Promise<Assignment> => {
  const { data } = await axiosWithCredentials.post<Assignment>(
    `${COURSES_API}/${courseId}/assignments`,
    assignment
  );
  return data;
};

export const updateAssignment = async (assignment: Assignment): Promise<Assignment> => {
  const { data } = await axiosWithCredentials.put<Assignment>(
    `${HTTP_SERVER}/api/assignments/${assignment._id}`,
    assignment
  );
  return data;
};

export const deleteAssignment = async (assignmentId: string): Promise<void> => {
  await axiosWithCredentials.delete(`${HTTP_SERVER}/api/assignments/${assignmentId}`);
};

// Enrollments
export const enrollIntoCourse = async (userId: string, courseId: string): Promise<void> => {
  await axiosWithCredentials.post(`${USERS_API}/${userId}/courses/${courseId}`);
};

export const unenrollFromCourse = async (userId: string, courseId: string): Promise<void> => {
  await axiosWithCredentials.delete(`${USERS_API}/${userId}/courses/${courseId}`);
};

export const findUsersForCourse = async (courseId: string): Promise<User[]> => {
  const { data } = await axiosWithCredentials.get<User[]>(`${COURSES_API}/${courseId}/users`);
  return data;
};