import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

const links = [
  { to: '/dashboard', label: 'Самбар', roles: ['TEACHER', 'STUDENT', 'ADMIN'] },
  { to: '/courses', label: 'Хичээл', roles: ['TEACHER', 'STUDENT', 'ADMIN'] },
  { to: '/grades', label: 'Дүн', roles: ['TEACHER', 'STUDENT', 'ADMIN'] },
  { to: '/admin/users', label: 'Хэрэглэгч', roles: ['ADMIN'] },
  { to: '/profile', label: 'Профайл', roles: ['TEACHER', 'STUDENT', 'ADMIN'] }
];

export function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <span>LMS</span>
          <small>Сургалтын систем</small>
        </div>
        <nav>
          {links
            .filter((link) => link.roles.includes(user.role))
            .map((link) => (
              <NavLink key={link.to} to={link.to}>
                {link.label}
              </NavLink>
            ))}
        </nav>
        <button className="ghost full" type="button" onClick={handleLogout}>
          Гарах
        </button>
      </aside>
      <main className="content">
        <header className="topbar">
          <div>
            <strong>{user.name}</strong>
            <span>{user.role}</span>
          </div>
        </header>
        <Outlet />
      </main>
    </div>
  );
}
