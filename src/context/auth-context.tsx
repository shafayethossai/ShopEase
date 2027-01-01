import { createContext, use, useState, type PropsWithChildren } from 'react';

import * as authService from '@/services/auth-service';
import type { LoginRequest, SignupRequest, User } from '@/types/auth';

interface AuthContextValue {
  user: User | null;
  login: (request: LoginRequest) => Promise<void>;
  signup: (request: SignupRequest) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

/** Keeps the session in memory only, so restarting the app logs the user out. */
export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);

  async function login(request: LoginRequest) {
    const response = await authService.login(request);
    setUser(response.user);
  }

  async function signup(request: SignupRequest) {
    const response = await authService.signup(request);
    setUser(response.user);
  }

  return (
    <AuthContext value={{ user, login, signup, logout: () => setUser(null) }}>
      {children}
    </AuthContext>
  );
}

export function useAuth(): AuthContextValue {
  const value = use(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}
