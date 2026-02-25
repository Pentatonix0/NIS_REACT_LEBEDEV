import type { ChangeEvent } from 'react';
import './select.css';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  id?: string;
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
}

export const Select = ({ id, label, value, options, onChange }: SelectProps): JSX.Element => {
  const selectId = id ?? label.toLowerCase().replace(/\s+/g, '-');

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange(event.target.value);
  };

  return (
    <label className="ui-select" htmlFor={selectId}>
      <span className="ui-select__label">{label}</span>
      <select id={selectId} className="ui-select__control" value={value} onChange={handleChange}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
};
