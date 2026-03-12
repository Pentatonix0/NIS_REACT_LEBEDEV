import { useMemo, useState } from 'react';

interface FormValues {
  username: string;
  password: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const DEFAULT_VALUES: FormValues = {
  username: '',
  password: '',
};

const validate = (values: FormValues): FormErrors => {
  const errors: FormErrors = {};

  if (!values.username.trim()) {
    errors.username = 'required';
  }

  if (!values.password.trim()) {
    errors.password = 'required';
  } else if (values.password.length < 4) {
    errors.password = 'passwordShort';
  }

  return errors;
};

export const useLoginForm = () => {
  const [values, setValues] = useState<FormValues>(DEFAULT_VALUES);
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => validate(values), [values]);

  const updateField = (name: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const markSubmitted = () => {
    setSubmitted(true);
  };

  const reset = () => {
    setValues(DEFAULT_VALUES);
    setSubmitted(false);
  };

  return {
    values,
    errors,
    submitted,
    isValid: Object.keys(errors).length === 0,
    updateField,
    markSubmitted,
    reset,
  };
};
