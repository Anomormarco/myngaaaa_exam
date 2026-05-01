import { useState } from 'react';
import { api } from '../api/client.js';
import { useAuth } from '../hooks/useAuth.js';

export function Profile() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ name: user.name, bio: user.bio || '' });

  async function saveProfile(event) {
    event.preventDefault();
    const updated = await api(`/users/${user.id}`, { method: 'PUT', body: JSON.stringify({ ...user, ...form }) });
    setUser(updated);
  }

  return (
    <section>
      <div className="page-title">
        <h1>Профайл</h1>
        <p>Хувийн мэдээллээ шинэчлэх.</p>
      </div>
      <form className="panel form-grid" onSubmit={saveProfile}>
        <label>
          Нэр
          <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
        </label>
        <label>
          Role
          <input value={user.role} disabled />
        </label>
        <label className="wide">
          Bio
          <textarea value={form.bio} onChange={(event) => setForm({ ...form, bio: event.target.value })} />
        </label>
        <button type="submit">Хадгалах</button>
      </form>
    </section>
  );
}
