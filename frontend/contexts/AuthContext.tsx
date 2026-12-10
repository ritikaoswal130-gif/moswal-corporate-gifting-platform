"use client";

import {
  createContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import { apiFetch } from "@/lib/api";
import {
  LoginData,
  LoginResponse,
  RegisterData,
  User,
} from "@/types/auth";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (data: LoginData) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
}

export const AuthContext =
  createContext<AuthContextType>({
    user: null,
    loading: true,
    login: async () => {},
    register: async () => {},
    logout: () => {},
  });

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] =
    useState<User | null>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    restoreUser();
  }, []);

  async function restoreUser() {
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const res = await apiFetch("/auth/me");

      setUser({
        id: res.data.id,
        name: res.data.name,
        email: res.data.email,
        role: res.data.role.name,
      });
    } catch {
      localStorage.removeItem("token");
      sessionStorage.removeItem("token");
      setUser(null);
    }

    setLoading(false);
  }

  async function login(
    data: LoginData
  ) {
    const res: LoginResponse =
      await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify(data),
      });

    localStorage.setItem(
      "token",
      res.token
    );

    setUser(res.user);
  }

  async function register(
    data: RegisterData
  ) {
    const res: LoginResponse =
      await apiFetch("/auth/register", {
        method: "POST",
        body: JSON.stringify(data),
      });

    localStorage.setItem(
      "token",
      res.token
    );

    setUser(res.user);
  }

  function logout() {
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    setUser(null);
  }

  if (loading)
    return (
      <div className="flex h-screen items-center justify-center text-lg">
        Loading...
      </div>
    );

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}