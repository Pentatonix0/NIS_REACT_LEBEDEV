import { ChangeEvent, FocusEvent, RefObject } from "react";
import { FieldName } from "../types/form";

interface FormFieldProps {
  field: FieldName;
  label: string;
  type: "text" | "email" | "password";
  placeholder: string;
  value: string;
  error: string;
  showError: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onBlur: (event: FocusEvent<HTMLInputElement>) => void;
}

function FormField({
  field,
  label,
  type,
  placeholder,
  value,
  error,
  showError,
  inputRef,
  onChange,
  onBlur
}: FormFieldProps) {
  return (
    <div className="field-group">
      <label className="field-label" htmlFor={field}>
        {label}
      </label>
      <input
        id={field}
        ref={inputRef}
        name={field}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={`field-input ${showError ? "field-input-invalid" : ""}`}
        aria-invalid={showError}
        aria-describedby={showError ? `${field}-error` : undefined}
      />
      <div className="field-message">
        {showError ? (
          <span id={`${field}-error`} className="field-error">
            {error}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export default FormField;
