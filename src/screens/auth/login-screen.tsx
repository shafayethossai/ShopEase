import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { useAuth } from '@/context/auth-context';
import { useForm } from '@/hooks/use-form';
import type { LoginRequest } from '@/types/auth';
import { validateEmail, validatePassword } from '@/utils/validation';

import { AuthFormLayout } from './auth-form-layout';
import { AuthLink } from './auth-link';

const INITIAL_VALUES: LoginRequest = { email: '', password: '' };

export function LoginScreen() {
  const { login } = useAuth();
  const form = useForm({
    initialValues: INITIAL_VALUES,
    validate: ({ email, password }) => ({
      email: validateEmail(email),
      password: validatePassword(password),
    }),
    onSubmit: login,
  });

  return (
    <AuthFormLayout title="Welcome to ShopEase" subtitle="Log in to continue shopping.">
      <TextField
        label="Email"
        placeholder="you@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        {...form.field('email')}
      />
      <TextField
        label="Password"
        isPassword
        autoCapitalize="none"
        autoComplete="current-password"
        returnKeyType="go"
        onSubmitEditing={form.submit}
        {...form.field('password')}
      />
      <AuthLink href="/forgot-password" title="Forgot password?" />
      {form.submitError && <ThemedText themeColor="danger">{form.submitError}</ThemedText>}
      <Button title="Log in" onPress={form.submit} isLoading={form.isSubmitting} />
      <AuthLink href="/signup" prompt="New to ShopEase?" title="Sign up" />
    </AuthFormLayout>
  );
}
