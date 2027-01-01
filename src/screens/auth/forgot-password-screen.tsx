import { router } from 'expo-router';
import { useState } from 'react';

import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { useForm } from '@/hooks/use-form';
import { requestPasswordReset } from '@/services/auth-service';
import type { ForgotPasswordRequest } from '@/types/auth';
import { validateEmail } from '@/utils/validation';

import { AuthFormLayout } from './auth-form-layout';
import { AuthLink } from './auth-link';

const INITIAL_VALUES: ForgotPasswordRequest = { email: '' };

export function ForgotPasswordScreen() {
  const [sentTo, setSentTo] = useState<string>();
  const form = useForm({
    initialValues: INITIAL_VALUES,
    validate: ({ email }) => ({ email: validateEmail(email) }),
    onSubmit: async (values) => {
      const { email } = await requestPasswordReset(values);
      setSentTo(email);
    },
  });

  if (sentTo) {
    return (
      <AuthFormLayout
        title="Check your email"
        subtitle={`If an account exists for ${sentTo}, you will get a link to reset your password.`}>
        <Button title="Back to log in" onPress={() => router.dismissTo('/login')} />
      </AuthFormLayout>
    );
  }

  return (
    <AuthFormLayout
      title="Forgot password?"
      subtitle="Enter your email and we will send you a link to reset it.">
      <TextField
        label="Email"
        placeholder="you@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        returnKeyType="send"
        onSubmitEditing={form.submit}
        {...form.field('email')}
      />
      {form.submitError && <ThemedText themeColor="danger">{form.submitError}</ThemedText>}
      <Button title="Send reset link" onPress={form.submit} isLoading={form.isSubmitting} />
      <AuthLink href="/login" title="Back to log in" dismissTo />
    </AuthFormLayout>
  );
}
