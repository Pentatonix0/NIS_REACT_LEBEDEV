export interface FormValues {
  name: string;
  email: string;
  password: string;
}

export type FieldName = keyof FormValues;

export type ValidationState = Record<FieldName, boolean>;

export type ValidationErrors = Record<FieldName, string>;
