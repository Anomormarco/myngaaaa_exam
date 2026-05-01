import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { useFetch } from '../hooks/useFetch.js';

export function Dashboard() {
  const { user } = useAuth();
  const { data: courses } = useFetch('/courses');
  const { data: grades } = useFetch('/grades');
  const { data: assignments } = useFetch('/assignments');
  const { data: users } = useFetch('/users');

  const dashboardData = useMemo(() => {
    const visibleCourses =
      user.role === 'TEACHER'
        ? courses.filter((course) => course.teacherId === user.id)
        : user.role === 'STUDENT'
          ? courses.filter((course) => course.studentIds?.includes(user.id))
          : courses;

    const visibleCourseIds = visibleCourses.map((course) => course.id);
    const visibleAssignments =
      user.role === 'ADMIN'
        ? assignments
        : assignments.filter((assignment) => visibleCourseIds.includes(assignment.courseId));

    const visibleGrades =
      user.role === 'STUDENT'
        ? grades.filter((grade) => grade.studentId === user.id)
        : user.role === 'TEACHER'
          ? grades.filter((grade) => grade.teacherId === user.id)
          : grades;

    return [
      { label: 'Хичээл', value: visibleCourses.length },
      { label: 'Даалгавар', value: visibleAssignments.length },
      { label: 'Дүн', value: visibleGrades.length }
    ];
  }, [assignments, courses, grades, user.id, user.role]);

  const visibleCourses = useMemo(() => {
    if (user.role === 'TEACHER') return courses.filter((course) => course.teacherId === user.id);
    if (user.role === 'STUDENT') return courses.filter((course) => course.studentIds?.includes(user.id));
    return courses;
  }, [courses, user.id, user.role]);

  const visibleCourseIds = useMemo(() => visibleCourses.map((course) => course.id), [visibleCourses]);

  const visibleAssignments = useMemo(() => {
    if (user.role === 'ADMIN') return assignments;
    return assignments.filter((assignment) => visibleCourseIds.includes(assignment.courseId));
  }, [assignments, user.role, visibleCourseIds]);

  const visibleGrades = useMemo(() => {
    if (user.role === 'STUDENT') return grades.filter((grade) => grade.studentId === user.id);
    if (user.role === 'TEACHER') return grades.filter((grade) => grade.teacherId === user.id);
    return grades;
  }, [grades, user.id, user.role]);

  function courseName(courseId) {
    return courses.find((course) => course.id === courseId)?.title || 'Хичээл';
  }

  function studentName(studentId) {
    return users.find((item) => item.id === studentId)?.name || 'Сурагч';
  }

  const assignmentPath = visibleCourses[0] ? `/courses/${visibleCourses[0].id}/assignments` : '/courses';
  const statLinks = {
    Хичээл: '/courses',
    Даалгавар: assignmentPath,
    Дүн: '/grades'
  };

  return (
    <section>
      <div className="page-title">
        <h1>Самбар</h1>
      </div>
      <div className="stats">
        {dashboardData.map((item) => (
          <Link className="stat stat-link" to={statLinks[item.label]} key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </Link>
        ))}
      </div>

      <div className="dashboard-grid">
        <article className="panel">
          <h2>Хичээлүүд</h2>
          {visibleCourses.length ? (
            <ul className="preview-list">
              {visibleCourses.slice(0, 5).map((course) => (
                <li key={course.id}>
                  <div>
                    <strong>{course.title}</strong>
                    <span>{course.category}</span>
                  </div>
                  <Link className="small-link" to={`/courses/${course.id}`}>
                    Нээх
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>Одоогоор хичээл байхгүй.</p>
          )}
        </article>

        <article className="panel">
          <h2>Даалгаврууд</h2>
          {visibleAssignments.length ? (
            <ul className="preview-list">
              {visibleAssignments.slice(0, 5).map((assignment) => (
                <li key={assignment.id}>
                  <div>
                    <strong>{assignment.title}</strong>
                    <span>{courseName(assignment.courseId)} · {assignment.dueDate}</span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p>Одоогоор даалгавар байхгүй.</p>
          )}
        </article>

        <article className="panel">
          <h2>Дүн</h2>
          {visibleGrades.length ? (
            <ul className="preview-list">
              {visibleGrades.slice(0, 5).map((grade) => (
                <li key={grade.id}>
                  <div>
                    <strong>{courseName(grade.courseId)} - {grade.score}</strong>
                    <span>{user.role === 'STUDENT' ? grade.feedback : studentName(grade.studentId)}</span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p>Одоогоор дүн байхгүй.</p>
          )}
        </article>
      </div>
    </section>
  );
}
