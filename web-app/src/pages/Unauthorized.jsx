import { Link } from 'react-router-dom';

export function Unauthorized() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Зөвшөөрөлгүй</h1>
        <p>Таны role энэ хуудсанд хандах эрхгүй байна.</p>
        <Link className="button" to="/dashboard">
          Самбар руу буцах
        </Link>
      </section>
    </main>
  );
}
