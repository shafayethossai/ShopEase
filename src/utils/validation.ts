const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

// Each validator returns the message to show, or undefined when the value is valid.

export function validateName(name: string): string | undefined {
  return name.trim() ? undefined : 'Enter your name.';
}

export function validateEmail(email: string): string | undefined {
  if (!email.trim()) return 'Enter your email.';
  return EMAIL_PATTERN.test(email.trim()) ? undefined : 'Enter a valid email address.';
}

export function validatePassword(password: string): string | undefined {
  if (!password) return 'Enter your password.';
  return password.length >= MIN_PASSWORD_LENGTH
    ? undefined
    : `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
}

export function validatePasswordMatch(password: string, confirmation: string): string | undefined {
  return password === confirmation ? undefined : 'Passwords do not match.';
}
