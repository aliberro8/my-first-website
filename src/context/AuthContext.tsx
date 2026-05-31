import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type User = { username: string; email: string };

type AuthCtx = {
  user: User | null;
  login: (username: string, email: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthCtx | null>(null);
const KEY = "fyf_user_v1";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem(KEY, JSON.stringify(user));
    else localStorage.removeItem(KEY);
  }, [user]);

  const login = (username: string, email: string) => setUser({ username, email });
  const logout = () => setUser(null);

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
