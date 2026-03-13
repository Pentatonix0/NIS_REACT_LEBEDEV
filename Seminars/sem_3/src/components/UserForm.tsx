import { ChangeEvent, FocusEvent, FormEvent, useCallback, useEffect, useRef, useState } from "react";
import useFormValidation from "../hooks/useFormValidation";
import { FieldName, FormValues } from "../types/form";
import FormField from "./FormField";
import ValidationSummary from "./ValidationSummary";

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  password: ""
};

type TouchedState = Record<FieldName, boolean>;

type SubmissionStatus = "idle" | "error" | "success";

function UserForm() {
  const [formValues, setFormValues] = useState<FormValues>(INITIAL_VALUES);
  const [isFormValid, setIsFormValid] = useState(false);
  const [touchedFields, setTouchedFields] = useState<TouchedState>({
    name: false,
    email: false,
    password: false
  });
  const [submissionStatus, setSubmissionStatus] = useState<SubmissionStatus>("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);

  const { validationState, validationErrors } = useFormValidation(formValues);

  useEffect(() => {
    const nextFormValidity = Object.values(validationState).every(Boolean);
    setIsFormValid(nextFormValidity);
  }, [validationState]);

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const fieldName = name as FieldName;

    if (submissionStatus !== "idle") {
      setSubmissionStatus("idle");
      setSubmitMessage("");
    }

    setFormValues((prevValues) => ({
      ...prevValues,
      [fieldName]: value
    }));
  }, [submissionStatus]);

  const handleBlur = useCallback((event: FocusEvent<HTMLInputElement>) => {
    const fieldName = event.target.name as FieldName;

    setTouchedFields((prevState) => ({
      ...prevState,
      [fieldName]: true
    }));
  }, []);

  const focusFirstInvalidField = useCallback(() => {
    if (!validationState.name) {
      nameRef.current?.focus();
      return;
    }

    if (!validationState.email) {
      emailRef.current?.focus();
      return;
    }

    if (!validationState.password) {
      passwordRef.current?.focus();
    }
  }, [validationState]);

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      setTouchedFields({
        name: true,
        email: true,
        password: true
      });

      if (!isFormValid) {
        setSubmissionStatus("error");
        setSubmitMessage("Исправьте ошибки в форме перед отправкой.");
        focusFirstInvalidField();
        return;
      }

      setSubmissionStatus("success");
      setSubmitMessage("Форма успешно отправлена.");
      setFormValues(INITIAL_VALUES);
      setTouchedFields({
        name: false,
        email: false,
        password: false
      });
      nameRef.current?.focus();
    },
    [focusFirstInvalidField, isFormValid]
  );

  return (
    <section className="form-layout">
      <form className="form-card" onSubmit={handleSubmit} noValidate>
        <div className="section-head">
          <p className="section-kicker">React Hooks</p>
          <p className="section-copy">
            В форме используются `useState`, `useEffect`, `useRef`, `useCallback`,
            `useMemo` и пользовательский хук `useFormValidation`.
          </p>
        </div>

        <FormField
          field="name"
          label="Имя"
          type="text"
          placeholder="Введите имя"
          value={formValues.name}
          error={validationErrors.name}
          showError={touchedFields.name && !validationState.name}
          inputRef={nameRef}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <FormField
          field="email"
          label="Email"
          type="email"
          placeholder="name@example.com"
          value={formValues.email}
          error={validationErrors.email}
          showError={touchedFields.email && !validationState.email}
          inputRef={emailRef}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <FormField
          field="password"
          label="Пароль"
          type="password"
          placeholder="Минимум 6 символов"
          value={formValues.password}
          error={validationErrors.password}
          showError={touchedFields.password && !validationState.password}
          inputRef={passwordRef}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <div className="form-actions">
          <button className="submit-button" type="submit" disabled={!isFormValid}>
            Отправить
          </button>
          <p
            className={`submit-message ${
              submissionStatus === "success" ? "submit-message-success" : ""
            } ${submissionStatus === "error" ? "submit-message-error" : ""}`}
          >
            {submitMessage || "Заполните все поля корректно, чтобы разблокировать отправку."}
          </p>
        </div>
      </form>

      <ValidationSummary validationState={validationState} isFormValid={isFormValid} />
    </section>
  );
}

export default UserForm;
