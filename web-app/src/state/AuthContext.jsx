import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { api } from '../api/client.js';

const AuthContext = createContext(null);
const STORAGE_KEY = 'lms_user';

function createId(prefix) {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  });
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const login = useCallback(async (email, password) => {
    setAuthError('');
    try {
      const users = await api(`/users?email=${encodeURIComponent(email.trim())}&password=${encodeURIComponent(password)}`);
      const found = users[0];

      if (!found || found.status !== 'active') {
        setAuthError('Имэйл эсвэл нууц үг буруу байна.');
        return null;
      }

      setUser(found);
      return found;
    } catch (error) {
      setAuthError(error.message);
      return null;
    }
  }, []);

  const register = useCallback(async (payload) => {
    setAuthError('');
    try {
      const email = payload.email.trim().toLowerCase();
      const existing = await api(`/users?email=${encodeURIComponent(email)}`);
      if (existing.length) {
        setAuthError('Энэ имэйлээр хэрэглэгч бүртгэлтэй байна.');
        return null;
      }

      const created = await api('/users', {
        method: 'POST',
        body: JSON.stringify({
          id: createId('user'),
          status: 'active',
          role: payload.role,
          name: payload.name.trim(),
          email,
          password: payload.password,
          bio: ''
        })
      });
      setUser(created);
      return created;
    } catch (error) {
      setAuthError(error.message);
      return null;
    }
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), authError, login, register, logout, setUser }),
    [authError, login, logout, register, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export { AuthContext };
