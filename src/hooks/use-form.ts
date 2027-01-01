import { useState } from 'react';

type FormErrors<V> = Partial<Record<keyof V, string>>;

interface UseFormOptions<V> {
  initialValues: V;
  validate: (values: V) => FormErrors<V>;
  onSubmit: (values: V) => Promise<void>;
}

export function useForm<V extends Record<keyof V, string>>({
  initialValues,
  validate,
  onSubmit,
}: UseFormOptions<V>) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FormErrors<V>>({});
  const [submitError, setSubmitError] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  /** Props that connect a TextField to one form value. */
  function field(name: keyof V) {
    return {
      value: values[name] as string,
      error: errors[name],
      onChangeText: (text: string) => {
        setValues((current) => ({ ...current, [name]: text }));
        setErrors((current) => ({ ...current, [name]: undefined }));
      },
    };
  }

  async function submit() {
    if (isSubmitting) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSubmitError(undefined);
    if (Object.values(nextErrors).some(Boolean)) return;

    setIsSubmitting(true);
    try {
      await onSubmit(values);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Something went wrong. Try again.');
    }
    setIsSubmitting(false);
  }

  return { field, submit, submitError, isSubmitting };
}
