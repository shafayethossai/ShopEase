import type {
  AuthResponse,
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  LoginRequest,
  SignupRequest,
} from '@/types/auth';

import { mockRequest } from './mock-request';

// Mock only: every request succeeds and no password is checked or stored.

export function login({ email }: LoginRequest): Promise<AuthResponse> {
  const normalizedEmail = email.trim().toLowerCase();
  const name = normalizedEmail.split('@')[0];
  return mockRequest({ user: { id: normalizedEmail, name, email: normalizedEmail } });
}

export function signup({ name, email }: SignupRequest): Promise<AuthResponse> {
  const normalizedEmail = email.trim().toLowerCase();
  return mockRequest({
    user: { id: normalizedEmail, name: name.trim(), email: normalizedEmail },
  });
}

export function requestPasswordReset({
  email,
}: ForgotPasswordRequest): Promise<ForgotPasswordResponse> {
  return mockRequest({ email: email.trim().toLowerCase() });
}
