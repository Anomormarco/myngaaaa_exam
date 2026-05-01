import { useMemo, useState } from 'react';
import { api } from '../api/client.js';
import { useFetch } from '../hooks/useFetch.js';

export function AdminUsers() {
  const { data: users, setData: setUsers } = useFetch('/users');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesQuery = !query || `${user.name} ${user.email}`.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = status === 'all' || user.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [query, status, users]);

  async function updateUser(id, payload) {
    const current = users.find((user) => user.id === id);
    const updated = await api(`/users/${id}`, { method: 'PUT', body: JSON.stringify({ ...current, ...payload }) });
    setUsers((items) => items.map((item) => (item.id === id ? updated : item)));
  }

  async function deleteUser(id) {
    await api(`/users/${id}`, { method: 'DELETE' });
    setUsers((items) => items.filter((item) => item.id !== id));
  }

  return (
    <section>
      <div className="page-title">
        <h1>Хэрэглэгчийн удирдлага</h1>
        <p>Role өөрчлөх, идэвхгүй болгох, устгах.</p>
      </div>
      <div className="toolbar">
        <input placeholder="Хэрэглэгч хайх..." value={query} onChange={(event) => setQuery(event.target.value)} />
        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="all">Бүх төлөв</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Нэр</th>
              <th>Имэйл</th>
              <th>Role</th>
              <th>Төлөв</th>
              <th>Үйлдэл</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <select value={user.role} onChange={(event) => updateUser(user.id, { role: event.target.value })}>
                    <option>ADMIN</option>
                    <option>TEACHER</option>
                    <option>STUDENT</option>
                  </select>
                </td>
                <td>{user.status}</td>
                <td className="actions">
                  <button className="ghost" type="button" onClick={() => updateUser(user.id, { status: user.status === 'active' ? 'inactive' : 'active' })}>
                    {user.status === 'active' ? 'Идэвхгүй' : 'Идэвхтэй'}
                  </button>
                  <button className="danger" type="button" onClick={() => deleteUser(user.id)}>
                    Устгах
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
