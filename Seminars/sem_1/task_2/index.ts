export {};

interface FormData {
  username: string;
  email: string;
  age: number;
}

type ValidationRule<T> = (value: T, fieldName: string) => string | null;

type ValidationRules = {
  [K in keyof FormData]: ValidationRule<FormData[K]>;
};

type ValidationErrors = Partial<Record<keyof FormData, string>>;

function validateForm(formData: FormData, rules: ValidationRules): ValidationErrors {
  const errors: ValidationErrors = {};

  const validateField = <K extends keyof FormData>(fieldName: K): void => {
    const validator = rules[fieldName];
    const value = formData[fieldName];
    const error = validator(value, fieldName);

    if (error) {
      errors[fieldName] = error;
    }
  };

  (Object.keys(rules) as Array<keyof FormData>).forEach(validateField);

  return errors;
}

const rules: ValidationRules = {
  username: (value, fieldName) =>
    value.trim().length > 0 ? null : `Поле '${fieldName}' не может быть пустым`,
  email: (value, fieldName) =>
    value.trim().length > 0 ? null : `Поле '${fieldName}' не может быть пустым`,
  age: (value, fieldName) =>
    value > 0 ? null : `Поле '${fieldName}' должно быть больше нуля`
};

const validFormData: FormData = {
  username: "denis",
  email: "denis@example.com",
  age: 25
};

const invalidFormData: FormData = {
  username: "",
  email: "   ",
  age: 0
};

console.log("Ошибки для корректной формы:", validateForm(validFormData, rules));
console.log("Ошибки для некорректной формы:", validateForm(invalidFormData, rules));
