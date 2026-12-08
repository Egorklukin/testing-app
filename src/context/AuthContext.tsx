import { createContext, useState, type ReactNode } from "react";
import type { User } from "../utils/types";

export interface AuthContextType {
  role: User | null;
  login(role: User, remember: boolean): void;
  logout(): void;
}
export const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = "role";
function getSavedUser(): User | null {
  const currentUser =
    localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
  return currentUser === "student" || currentUser === "admin"
    ? currentUser
    : null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(getSavedUser);

  function login(role: User, remember: boolean) {
    remember
      ? localStorage.setItem(STORAGE_KEY, role)
      : sessionStorage.setItem(STORAGE_KEY, role);
    setUser(role);
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }
  const value = { role: user, login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
