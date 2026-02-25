import type { InputHTMLAttributes } from 'react';
import './input.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = ({ label, error, id, className = '', ...rest }: InputProps): JSX.Element => {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');

  return (
    <label className="ui-input-field" htmlFor={inputId}>
      <span className="ui-input-field__label">{label}</span>
      <input id={inputId} className={`ui-input-field__control ${className}`.trim()} {...rest} />
      {error ? <span className="ui-input-field__error">{error}</span> : null}
    </label>
  );
};
