import { useMemo } from "react";
import { FormValues, ValidationErrors, ValidationState } from "../types/form";

interface UseFormValidationResult {
  validationState: ValidationState;
  validationErrors: ValidationErrors;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function useFormValidation(values: FormValues): UseFormValidationResult {
  return useMemo(() => {
    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();
    const password = values.password;

    const validationState: ValidationState = {
      name: trimmedName.length >= 3,
      email: EMAIL_REGEX.test(trimmedEmail),
      password: password.length >= 6
    };

    const validationErrors: ValidationErrors = {
      name: validationState.name ? "" : "Имя должно содержать хотя бы 3 символа",
      email: validationState.email ? "" : "Введите правильный email",
      password: validationState.password ? "" : "Пароль должен содержать минимум 6 символов"
    };

    return {
      validationState,
      validationErrors
    };
  }, [values]);
}

export default useFormValidation;
