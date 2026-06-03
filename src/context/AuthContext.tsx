import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { loginUser } from "../api/auth";
import { setAuthTokenProvider } from "../api/client";
import { LoginCredentials, Session, User } from "../types/user";
import { clearSession, loadSession, saveSession } from "../utils/storage";

interface AuthContextValue {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [session, setSession] = useState<Session | null>(() => loadSession());

  useEffect(() => {
    setAuthTokenProvider(() => session?.token || null);

    return () => setAuthTokenProvider(null);
  }, [session]);

  const clearAuthState = useCallback(() => {
    clearSession();
    setSession(null);
    queryClient.clear();
  }, [queryClient]);

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      const user = await loginUser(credentials);
      const nextSession = { token: user.token, user };

      saveSession(nextSession);
      setSession(nextSession);
      queryClient.clear();

      return user;
    },
    [queryClient]
  );

  const logout = useCallback(() => {
    clearAuthState();
  }, [clearAuthState]);

  const auth = useMemo<AuthContextValue>(
    () => ({
      user: session?.user || null,
      token: session?.token || null,
      isAuthenticated: Boolean(session?.token),
      login,
      logout,
    }),
    [login, logout, session]
  );

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const auth = useContext(AuthContext);

  if (!auth) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return auth;
}
