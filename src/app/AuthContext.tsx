/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User, Credentials } from '../shared/types/User';

type Session = { token: string; username: string };

type AuthContextType = {
  user: User | null;
  login: (creds: Credentials, remember: boolean) => Promise<string | null>;
  register: (creds: Credentials) => Promise<string | null>;
  logout: () => void;
  deleteAccount: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

async function post(url: string, body: Credentials) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return { ok: res.ok, data: await res.json() };
}

function isSession(v: unknown): v is Session {
  return (
    typeof v === 'object' &&
    v !== null &&
    typeof (v as Session).token === 'string' &&
    typeof (v as Session).username === 'string'
  );
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem('session') || 'null');
      return isSession(parsed) ? parsed : null;
    } catch {
      return null;
    }
  });

  const login = async (creds: Credentials, remember: boolean) => {
    const { ok, data } = await post('/api/login', creds);
    if (!ok) return data.error as string;
    setSession(data);
    if (remember) localStorage.setItem('session', JSON.stringify(data));
    return null;
  };

  const register = async (creds: Credentials) => {
    const { ok, data } = await post('/api/register', creds);
    return ok ? null : (data.error as string);
  };

  const logout = () => {
    localStorage.removeItem('session');
    setSession(null);
  };

  const deleteAccount = async () => {
    const res = await fetch('/api/me', {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${session?.token}` },
    });
    if (!res.ok) throw new Error('Не удалось удалить аккаунт');
    logout();
  };

  const user = session ? { username: session.username } : null;

  return (
    <AuthContext.Provider value={{ user, login, register, logout, deleteAccount }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
