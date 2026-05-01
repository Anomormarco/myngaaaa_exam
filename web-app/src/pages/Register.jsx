import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

export function Register() {
  const navigate = useNavigate();
  const { register, authError } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'STUDENT'
  });

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    try {
      const created = await register(form);
      if (created) navigate('/dashboard');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Бүртгүүлэх</h1>
        <form onSubmit={handleSubmit}>
          <label>
            Нэр
            <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          </label>
          <label>
            Имэйл
            <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          </label>
          <label>
            Нууц үг
            <input
              type="password"
              minLength="6"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              required
            />
          </label>
          <label>
            Role
            <select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}>
              <option value="STUDENT">STUDENT</option>
              <option value="TEACHER">TEACHER</option>
            </select>
          </label>
          {authError && <div className="alert">{authError}</div>}
          <button className="full" type="submit" disabled={submitting}>
            {submitting ? 'Бүртгэж байна...' : 'Бүртгүүлэх'}
          </button>
        </form>
        <Link to="/login">Нэвтрэх рүү буцах</Link>
      </section>
    </main>
  );
}
