import { useMemo, useState } from 'react';
import { api } from '../api/client.js';
import { useAuth } from '../hooks/useAuth.js';
import { useFetch } from '../hooks/useFetch.js';

export function Grades() {
  const { user } = useAuth();
  const { data: grades, setData: setGrades } = useFetch('/grades');
  const { data: users } = useFetch('/users');
  const { data: courses } = useFetch('/courses');
  const [form, setForm] = useState({ courseId: '', studentId: '', score: '', feedback: '' });
  const [studentSearch, setStudentSearch] = useState('');

  const visibleGrades = useMemo(() => {
    if (user.role === 'STUDENT') return grades.filter((grade) => grade.studentId === user.id);
    if (user.role === 'TEACHER') return grades.filter((grade) => grade.teacherId === user.id);
    return grades;
  }, [grades, user.id, user.role]);

  const students = useMemo(() => {
    const query = studentSearch.toLowerCase();
    return users.filter((item) => item.role === 'STUDENT' && item.name.toLowerCase().includes(query));
  }, [studentSearch, users]);

  function labelCourse(courseId) {
    return courses.find((course) => course.id === courseId)?.title || courseId;
  }

  function labelUser(userId) {
    return users.find((item) => item.id === userId)?.name || userId;
  }

  async function saveGrade(event) {
    event.preventDefault();
    const existing = grades.find((grade) => grade.courseId === form.courseId && grade.studentId === form.studentId);
    const payload = { ...form, score: Number(form.score), teacherId: user.id };
    if (existing) {
      const updated = await api(`/grades/${existing.id}`, { method: 'PUT', body: JSON.stringify({ ...existing, ...payload }) });
      setGrades((items) => items.map((item) => (item.id === existing.id ? updated : item)));
    } else {
      const created = await api('/grades', { method: 'POST', body: JSON.stringify({ ...payload, id: crypto.randomUUID() }) });
      setGrades((items) => [...items, created]);
    }
    setForm({ courseId: '', studentId: '', score: '', feedback: '' });
  }

  return (
    <section>
      <div className="page-title">
        <h1>Дүнгийн бүртгэл</h1>
      </div>
      {user.role === 'TEACHER' && (
        <form className="panel form-grid" onSubmit={saveGrade}>
          <label>
            Хичээл
            <select value={form.courseId} onChange={(event) => setForm({ ...form, courseId: event.target.value })} required>
              <option value="">Сонгох</option>
              {courses
                .filter((course) => course.teacherId === user.id)
                .map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.title}
                  </option>
                ))}
            </select>
          </label>
          <label>
            Сурагч хайх
            <input value={studentSearch} onChange={(event) => setStudentSearch(event.target.value)} placeholder="Нэрээр хайх" />
          </label>
          <label>
            Сурагч
            <select value={form.studentId} onChange={(event) => setForm({ ...form, studentId: event.target.value })} required>
              <option value="">Сонгох</option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Оноо
            <input type="number" min="0" max="100" value={form.score} onChange={(event) => setForm({ ...form, score: event.target.value })} required />
          </label>
          <label className="wide">
            Тайлбар
            <textarea value={form.feedback} onChange={(event) => setForm({ ...form, feedback: event.target.value })} />
          </label>
          <button type="submit">Дүн хадгалах</button>
        </form>
      )}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Хичээл</th>
              <th>Сурагч</th>
              <th>Оноо</th>
              <th>Тайлбар</th>
            </tr>
          </thead>
          <tbody>
            {visibleGrades.map((grade) => (
              <tr key={grade.id}>
                <td>{labelCourse(grade.courseId)}</td>
                <td>{labelUser(grade.studentId)}</td>
                <td>{grade.score}</td>
                <td>{grade.feedback}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
