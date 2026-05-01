import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api/client.js';
import { useAuth } from '../hooks/useAuth.js';
import { useFetch } from '../hooks/useFetch.js';

export function Assignments() {
  const { id } = useParams();
  const { user } = useAuth();
  const { data: assignments, setData: setAssignments } = useFetch(`/assignments?courseId=${id}`);
  const [form, setForm] = useState({ title: '', description: '', dueDate: '' });
  const [submission, setSubmission] = useState('');

  const completedCount = useMemo(
    () => assignments.filter((assignment) => assignment.submissions?.some((item) => item.studentId === user.id)).length,
    [assignments, user.id]
  );

  async function createAssignment(event) {
    event.preventDefault();
    const created = await api('/assignments', {
      method: 'POST',
      body: JSON.stringify({ ...form, id: crypto.randomUUID(), courseId: id, submissions: [] })
    });
    setAssignments((items) => [...items, created]);
    setForm({ title: '', description: '', dueDate: '' });
  }

  async function submitAssignment(assignment) {
    const submissions = [
      ...(assignment.submissions || []).filter((item) => item.studentId !== user.id),
      { studentId: user.id, content: submission, submittedAt: new Date().toISOString().slice(0, 10) }
    ];
    const updated = { ...assignment, submissions };
    await api(`/assignments/${assignment.id}`, { method: 'PUT', body: JSON.stringify(updated) });
    setAssignments((items) => items.map((item) => (item.id === assignment.id ? updated : item)));
    setSubmission('');
  }

  return (
    <section>
      <div className="page-title">
        <h1>Даалгавар</h1>
        <p>Илгээсэн даалгавар: {completedCount}</p>
      </div>
      {user.role === 'TEACHER' && (
        <form className="panel form-grid" onSubmit={createAssignment}>
          <label>
            Гарчиг
            <input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required />
          </label>
          <label>
            Дуусах огноо
            <input type="date" value={form.dueDate} onChange={(event) => setForm({ ...form, dueDate: event.target.value })} required />
          </label>
          <label className="wide">
            Тайлбар
            <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} required />
          </label>
          <button type="submit">Даалгавар нэмэх</button>
        </form>
      )}
      <div className="list">
        {assignments.map((assignment) => (
          <article className="panel" key={assignment.id}>
            <h2>{assignment.title}</h2>
            <p>{assignment.description}</p>
            <span className="badge">{assignment.dueDate}</span>
            {user.role === 'STUDENT' && (
              <div className="submit-row">
                <input placeholder="Хариулт эсвэл линк" value={submission} onChange={(event) => setSubmission(event.target.value)} />
                <button type="button" onClick={() => submitAssignment(assignment)} disabled={!submission.trim()}>
                  Илгээх
                </button>
              </div>
            )}
            {user.role === 'TEACHER' && <p>Илгээсэн: {assignment.submissions?.length || 0}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
