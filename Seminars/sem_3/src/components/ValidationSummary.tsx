import { ValidationState } from "../types/form";

interface ValidationSummaryProps {
  validationState: ValidationState;
  isFormValid: boolean;
}

function ValidationSummary({ validationState, isFormValid }: ValidationSummaryProps) {
  const items = [
    { label: "Имя", valid: validationState.name },
    { label: "Email", valid: validationState.email },
    { label: "Пароль", valid: validationState.password }
  ];

  return (
    <aside className="status-card">
      <p className="status-label">Статус проверки</p>
      <h2>{isFormValid ? "Форма готова к отправке" : "Есть поля с ошибками"}</h2>
      <ul className="status-list">
        {items.map((item) => (
          <li key={item.label} className={item.valid ? "status-valid" : "status-invalid"}>
            <span>{item.label}</span>
            <strong>{item.valid ? "OK" : "Ошибка"}</strong>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default ValidationSummary;
