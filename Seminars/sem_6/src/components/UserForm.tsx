import { FormEvent, useEffect, useState } from "react";
import { User, UserPayload } from "../types/user";

interface UserFormProps {
  mode: "create" | "edit";
  title: string;
  submitLabel: string;
  initialValues?: UserPayload;
  loading?: boolean;
  successMessage?: string;
  onSubmit: (values: UserPayload) => Promise<void> | void;
  selectedUser?: User | null;
}

const EMPTY_VALUES: UserPayload = {
  name: "",
  email: ""
};

function UserForm({
  mode,
  title,
  submitLabel,
  initialValues = EMPTY_VALUES,
  loading = false,
  successMessage = "",
  onSubmit,
  selectedUser = null
}: UserFormProps) {
  const [values, setValues] = useState<UserPayload>(initialValues);
  const [error, setError] = useState("");

  useEffect(() => {
    setValues(initialValues);
    setError("");
  }, [initialValues]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (mode === "edit" && !selectedUser) {
      setError("Сначала выберите пользователя из списка.");
      return;
    }

    const normalized = {
      name: values.name.trim(),
      email: values.email.trim()
    };

    if (normalized.name.length < 3) {
      setError("Имя должно содержать минимум 3 символа.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized.email)) {
      setError("Введите корректный email.");
      return;
    }

    setError("");
    await onSubmit(normalized);

    if (mode === "create") {
      setValues(EMPTY_VALUES);
    }
  };

  return (
    <section className="panel-card">
      <div className="section-head">
        <div>
          <p className="section-kicker">{mode === "create" ? "POST Mutation" : "PUT Mutation"}</p>
          <h2>{title}</h2>
        </div>
        {selectedUser ? <span className="inline-chip">ID: {selectedUser.id}</span> : null}
      </div>

      <form className="user-form" onSubmit={handleSubmit}>
        <label className="field-label" htmlFor={`${mode}-name`}>
          Имя
        </label>
        <input
          id={`${mode}-name`}
          className={`field-input ${error && error.includes("Имя") ? "field-input-error" : ""}`}
          value={values.name}
          onChange={(event) => {
            setValues((prev) => ({ ...prev, name: event.target.value }));
            if (error) {
              setError("");
            }
          }}
          placeholder="Введите имя"
        />

        <label className="field-label" htmlFor={`${mode}-email`}>
          Email
        </label>
        <input
          id={`${mode}-email`}
          className={`field-input ${error && error.includes("email") ? "field-input-error" : ""}`}
          value={values.email}
          onChange={(event) => {
            setValues((prev) => ({ ...prev, email: event.target.value }));
            if (error) {
              setError("");
            }
          }}
          placeholder="Введите email"
        />

        <button
          className="primary-button"
          type="submit"
          disabled={loading || (mode === "edit" && !selectedUser)}
        >
          {loading
            ? "Сохранение..."
            : mode === "edit" && !selectedUser
              ? "Выберите пользователя"
              : submitLabel}
        </button>

        <p className="feedback error-text">{error}</p>
        <p className="feedback success-text">{successMessage}</p>
      </form>
    </section>
  );
}

export default UserForm;
