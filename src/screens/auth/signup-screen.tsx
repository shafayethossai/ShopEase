import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { useAuth } from '@/context/auth-context';
import { useForm } from '@/hooks/use-form';
import type { SignupRequest } from '@/types/auth';
import {
  validateEmail,
  validateName,
  validatePassword,
  validatePasswordMatch,
} from '@/utils/validation';

import { AuthFormLayout } from './auth-form-layout';
import { AuthLink } from './auth-link';

interface SignupFormValues extends SignupRequest {
  confirmPassword: string;
}

const INITIAL_VALUES: SignupFormValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

export function SignupScreen() {
  const { signup } = useAuth();
  const form = useForm({
    initialValues: INITIAL_VALUES,
    validate: ({ name, email, password, confirmPassword }) => ({
      name: validateName(name),
      email: validateEmail(email),
      password: validatePassword(password),
      confirmPassword: validatePasswordMatch(password, confirmPassword),
    }),
    onSubmit: ({ name, email, password }) => signup({ name, email, password }),
  });

  return (
    <AuthFormLayout title="Create your account" subtitle="It only takes a minute.">
      <TextField
        label="Full name"
        autoCapitalize="words"
        autoComplete="name"
        {...form.field('name')}
      />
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
        placeholder="At least 8 characters"
        isPassword
        autoCapitalize="none"
        autoComplete="new-password"
        {...form.field('password')}
      />
      <TextField
        label="Confirm password"
        isPassword
        autoCapitalize="none"
        autoComplete="new-password"
        returnKeyType="go"
        onSubmitEditing={form.submit}
        {...form.field('confirmPassword')}
      />
      {form.submitError && <ThemedText themeColor="danger">{form.submitError}</ThemedText>}
      <Button title="Sign up" onPress={form.submit} isLoading={form.isSubmitting} />
      <AuthLink href="/login" prompt="Already have an account?" title="Log in" dismissTo />
    </AuthFormLayout>
  );
}
