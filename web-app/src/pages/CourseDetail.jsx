import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CourseForm } from '../components/CourseForm.jsx';
import { api } from '../api/client.js';
import { useAuth } from '../hooks/useAuth.js';
import { useFetch } from '../hooks/useFetch.js';

export function CourseDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { data: courses, setData: setCourses } = useFetch('/courses');
  const { data: users } = useFetch('/users');
  const [editing, setEditing] = useState(false);

  const course = courses.find((item) => item.id === id);
  const enrolledStudents = useMemo(() => {
    if (!course) return [];
    return users.filter((item) => course.studentIds?.includes(item.id));
  }, [course, users]);

  async function enroll() {
    const updated = { ...course, studentIds: [...new Set([...(course.studentIds || []), user.id])] };
    await api(`/courses/${id}`, { method: 'PUT', body: JSON.stringify(updated) });
    setCourses((items) => items.map((item) => (item.id === id ? updated : item)));
  }

  async function update(payload) {
    const updated = { ...course, ...payload };
    await api(`/courses/${id}`, { method: 'PUT', body: JSON.stringify(updated) });
    setCourses((items) => items.map((item) => (item.id === id ? updated : item)));
    setEditing(false);
  }

  if (!course) return <div className="panel">Хичээл олдсонгүй.</div>;

  const canEdit = user.role === 'TEACHER' && user.id === course.teacherId;
  const enrolled = course.studentIds?.includes(user.id);

  return (
    <section>
      <div className="page-title">
        <h1>{course.title}</h1>
        <p>{course.description}</p>
      </div>
      <div className="actions">
        <Link className="button" to={`/courses/${id}/assignments`}>
          Даалгавар
        </Link>
        {user.role === 'STUDENT' && (
          <button type="button" onClick={enroll} disabled={enrolled}>
            {enrolled ? 'Бүртгэгдсэн' : 'Бүртгүүлэх'}
          </button>
        )}
        {canEdit && (
          <button className="ghost" type="button" onClick={() => setEditing((value) => !value)}>
            Засах
          </button>
        )}
      </div>
      {editing && <CourseForm initialCourse={course} onSubmit={update} onCancel={() => setEditing(false)} />}
      <div className="panel">
        <h2>Бүртгэлтэй сурагчид</h2>
        {enrolledStudents.length ? (
          <ul className="clean-list">
            {enrolledStudents.map((student) => (
              <li key={student.id}>{student.name}</li>
            ))}
          </ul>
        ) : (
          <p>Одоогоор сурагч бүртгэлгүй.</p>
        )}
      </div>
    </section>
  );
}
