import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

export function Login() {
  const emailRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { login, authError, user } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  useEffect(() => {
    if (user) navigate('/dashboard');
  }, [navigate, user]);

  async function handleSubmit(event) {
    event.preventDefault();
    const found = await login(form.email, form.password);
    if (found) navigate(location.state?.from || '/dashboard');
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Нэвтрэх</h1>
        <form onSubmit={handleSubmit}>
          <label>
            Имэйл
            <input
              ref={emailRef}
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              required
            />
          </label>
          <label>
            Нууц үг
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              required
            />
          </label>
          {authError && <div className="alert">{authError}</div>}
          <button className="full" type="submit">
            Нэвтрэх
          </button>
        </form>
        <Link to="/register">Шинэ хэрэглэгч бүртгүүлэх</Link>
      </section>
    </main>
  );
}
