"use client";
import { useState, useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { setCourses } from "../Courses/reducer";
import * as coursesClient from "../Courses/client";
import { Course, User } from "../types";

interface CourseWithEnrollment extends Course {
  enrolled?: boolean;
}

interface RootState {
  coursesReducer: {
    courses: CourseWithEnrollment[];
  };
  accountReducer: {
    currentUser: User | null;
  };
}

export default function Dashboard() {
  const { courses } = useSelector((state: RootState) => state.coursesReducer);
  const { currentUser } = useSelector(
    (state: RootState) => state.accountReducer
  );
  const dispatch = useDispatch();
  const router = useRouter();

  const [course, setCourse] = useState<Partial<Course>>({
    _id: "0",
    name: "New Course",
    number: "New Number",
    startDate: "2023-09-10",
    endDate: "2023-12-15",
    description: "New Description",
    credits: 3,
  });

  const [enrolling, setEnrolling] = useState(false);

  const fetchCourses = useCallback(async () => {
    if (!currentUser) return;
    try {
      const courses = await coursesClient.fetchCoursesForUser(currentUser._id);
      dispatch(setCourses(courses));
    } catch (error) {
      console.error(error);
    }
  }, [dispatch, currentUser]);

  const fetchAllCourses = useCallback(async () => {
    if (!currentUser) return;
    try {
      const allCourses = await coursesClient.fetchAllCourses();
      const enrolledCourses = await coursesClient.fetchCoursesForUser(
        currentUser._id
      );
      const coursesWithEnrollment = allCourses.map((course: Course) => ({
        ...course,
        enrolled: enrolledCourses.some((c: Course) => c._id === course._id),
      }));
      dispatch(setCourses(coursesWithEnrollment));
    } catch (error) {
      console.error(error);
    }
  }, [dispatch, currentUser]);

  const onAddNewCourse = async () => {
    try {
      const newCourse = await coursesClient.createCourse(course);
      dispatch(setCourses([...courses, newCourse]));
    } catch (error) {
      console.error(error);
    }
  };

  const onDeleteCourse = async (courseId: string) => {
    try {
      await coursesClient.deleteCourse(courseId);
      dispatch(
        setCourses(
          courses.filter((c: CourseWithEnrollment) => c._id !== courseId)
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  const onUpdateCourse = async () => {
    if (!course._id) return;
    try {
      await coursesClient.updateCourse(course._id, course);
      dispatch(
        setCourses(
          courses.map((c: CourseWithEnrollment) => {
            if (c._id === course._id) {
              return { ...c, ...course } as CourseWithEnrollment;
            }
            return c;
          })
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  const updateEnrollment = async (courseId: string, enrolled: boolean) => {
    if (!currentUser) return;
    try {
      if (enrolled) {
        await coursesClient.enrollIntoCourse(currentUser._id, courseId);
      } else {
        await coursesClient.unenrollFromCourse(currentUser._id, courseId);
      }
      dispatch(
        setCourses(
          courses.map((c: CourseWithEnrollment) => {
            if (c._id === courseId) {
              return { ...c, enrolled };
            }
            return c;
          })
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (!currentUser) {
      router.push("/Account/Signin");
      return;
    }
    if (enrolling) {
      fetchAllCourses();
    } else {
      fetchCourses();
    }
  }, [currentUser, enrolling, fetchCourses, fetchAllCourses, router]);

  return (
    <div id="wd-dashboard" style={{ padding: "20px" }}>
      <h1 id="wd-dashboard-title">
        Dashboard
        {currentUser && (
          <button
            onClick={() => setEnrolling(!enrolling)}
            style={{
              float: "right",
              padding: "8px 16px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {enrolling ? "My Courses" : "All Courses"}
          </button>
        )}
      </h1>
      <hr />

      {currentUser && currentUser.role === "FACULTY" && (
        <>
          <div style={{ marginBottom: "30px" }}>
            <h5>
              New Course
              <button
                onClick={onAddNewCourse}
                id="wd-add-new-course-click"
                style={{
                  float: "right",
                  padding: "8px 16px",
                  backgroundColor: "#dc3545",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Add
              </button>
              <button
                onClick={onUpdateCourse}
                id="wd-update-course-click"
                style={{
                  float: "right",
                  marginRight: "10px",
                  padding: "8px 16px",
                  backgroundColor: "#ffc107",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Update
              </button>
            </h5>
            <br />
            <br />
            <input
              value={course.name || ""}
              onChange={(e) => setCourse({ ...course, name: e.target.value })}
              placeholder="Course Name"
              style={{
                width: "100%",
                padding: "8px",
                marginBottom: "10px",
                border: "1px solid #ccc",
                borderRadius: "4px",
              }}
            />
            <textarea
              value={course.description || ""}
              onChange={(e) =>
                setCourse({ ...course, description: e.target.value })
              }
              placeholder="Course Description"
              rows={3}
              style={{
                width: "100%",
                padding: "8px",
                marginBottom: "10px",
                border: "1px solid #ccc",
                borderRadius: "4px",
              }}
            />
          </div>
          <hr />
        </>
      )}

      <h2 id="wd-dashboard-published">Published Courses ({courses.length})</h2>
      <hr />

      <div
        id="wd-dashboard-courses"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >
        {courses.map((c: CourseWithEnrollment) => (
          <div
            key={c._id}
            className="wd-dashboard-course"
            style={{ width: "100%" }}
          >
            <div
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                overflow: "hidden",
              }}
            >
              <Link
                href={`/Courses/${c._id}/Home`}
                className="wd-dashboard-course-link"
              >
                <Image
                  src="/images/reactjs.jpg"
                  alt="Course Image"
                  width={300}
                  height={150}
                  style={{ width: "100%", height: "auto" }}
                />
              </Link>

              <div style={{ padding: "15px", backgroundColor: "#f5f5f5" }}>
                <h5>
                  {enrolling && (
                    <button
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        updateEnrollment(c._id, !c.enrolled);
                      }}
                      style={{
                        float: "right",
                        padding: "6px 12px",
                        backgroundColor: c.enrolled ? "#dc3545" : "#28a745",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                    >
                      {c.enrolled ? "Unenroll" : "Enroll"}
                    </button>
                  )}
                  {c.name}
                </h5>
                <p className="wd-dashboard-course-title">{c.description}</p>

                <Link href={`/Courses/${c._id}/Home`}>
                  <button style={{ padding: "8px 16px", cursor: "pointer" }}>
                    Go
                  </button>
                </Link>

                {currentUser && currentUser.role === "FACULTY" && (
                  <>
                    <button
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        onDeleteCourse(c._id);
                      }}
                      id="wd-delete-course-click"
                      style={{
                        float: "right",
                        marginLeft: "5px",
                        padding: "8px 16px",
                        backgroundColor: "#dc3545",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                    >
                      Delete
                    </button>
                    <button
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        setCourse(c);
                      }}
                      id="wd-edit-course-click"
                      style={{
                        float: "right",
                        padding: "8px 16px",
                        backgroundColor: "#ffc107",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                    >
                      Edit
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
