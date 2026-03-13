import { CSSProperties, FormEvent, useMemo, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { FinanceEntry, FinanceEntryType, ThemeName } from "../types/dashboard";

interface FinanceWidgetProps {
  theme: ThemeName;
}

interface FinanceFormState {
  title: string;
  amount: string;
  type: FinanceEntryType;
}

const initialEntries: FinanceEntry[] = [
  {
    id: "entry-1",
    title: "Стипендия",
    amount: 12500,
    type: "income",
    createdAt: new Date().toISOString()
  },
  {
    id: "entry-2",
    title: "Книги по React",
    amount: 2100,
    type: "expense",
    createdAt: new Date().toISOString()
  }
];

const initialFormState: FinanceFormState = {
  title: "",
  amount: "",
  type: "income"
};

function FinanceWidget({ theme }: FinanceWidgetProps) {
  const [entries, setEntries] = useLocalStorage<FinanceEntry[]>("sem4-finance", initialEntries);
  const [form, setForm] = useState<FinanceFormState>(initialFormState);
  const [error, setError] = useState("");

  const totals = useMemo(() => {
    const income = entries
      .filter((entry) => entry.type === "income")
      .reduce((sum, entry) => sum + entry.amount, 0);
    const expense = entries
      .filter((entry) => entry.type === "expense")
      .reduce((sum, entry) => sum + entry.amount, 0);

    return {
      income,
      expense,
      balance: income - expense
    };
  }, [entries]);

  const colors =
    theme === "dark"
      ? {
          surface: "#111827",
          panel: "#0f172a",
          text: "#f8fafc",
          muted: "#cbd5e1",
          border: "rgba(148,163,184,0.18)"
        }
      : {
          surface: "rgba(255,255,255,0.95)",
          panel: "#f8fbff",
          text: "#17315f",
          muted: "#60728f",
          border: "rgba(90,111,153,0.14)"
        };

  const styles: Record<string, CSSProperties> = {
    widget: {
      borderRadius: 28,
      padding: 24,
      background: colors.surface,
      border: `1px solid ${colors.border}`,
      boxShadow:
        theme === "dark"
          ? "0 24px 48px rgba(2, 6, 23, 0.35)"
          : "0 20px 42px rgba(42, 62, 102, 0.12)"
    },
    title: {
      margin: "0 0 8px",
      fontSize: "1.6rem",
      color: colors.text
    },
    subtitle: {
      margin: "0 0 18px",
      color: colors.muted
    },
    statGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
      gap: 12,
      marginBottom: 18
    },
    statCard: {
      borderRadius: 18,
      padding: 16,
      background: colors.panel,
      border: `1px solid ${colors.border}`
    },
    form: {
      display: "flex",
      flexWrap: "wrap",
      gap: 12,
      marginBottom: 10
    },
    input: {
      width: "100%",
      borderRadius: 14,
      border: `1px solid ${colors.border}`,
      padding: "13px 14px",
      background: colors.panel,
      color: colors.text
    },
    button: {
      border: "none",
      borderRadius: 14,
      padding: "13px 16px",
      background: "linear-gradient(135deg, #1d4ed8, #4f46e5)",
      color: "#fff",
      fontWeight: 700,
      cursor: "pointer"
    },
    error: {
      minHeight: 24,
      margin: "0 0 14px",
      color: "#dc2626"
    },
    list: {
      display: "grid",
      gap: 12
    },
    row: {
      display: "flex",
      justifyContent: "space-between",
      gap: 12,
      alignItems: "center",
      borderRadius: 18,
      padding: 16,
      background: colors.panel,
      border: `1px solid ${colors.border}`,
      flexWrap: "wrap"
    },
    deleteButton: {
      border: "none",
      borderRadius: 12,
      padding: "10px 12px",
      background: "rgba(254, 205, 211, 0.92)",
      color: "#8c1d2a",
      fontWeight: 700,
      cursor: "pointer"
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const title = form.title.trim();
    const amount = Number(form.amount);

    if (title.length < 3) {
      setError("Название операции должно содержать минимум 3 символа.");
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Сумма должна быть положительным числом.");
      return;
    }

    setEntries((prevEntries) => [
      {
        id: crypto.randomUUID(),
        title,
        amount,
        type: form.type,
        createdAt: new Date().toISOString()
      },
      ...prevEntries
    ]);
    setForm(initialFormState);
    setError("");
  };

  return (
    <section id="finance" style={styles.widget}>
      <h2 style={styles.title}>Финансовый трекер</h2>
      <p style={styles.subtitle}>
        Этот виджет оформлен через inline styles и хранит операции в `localStorage`.
      </p>

      <div style={styles.statGrid}>
        <div style={styles.statCard}>
          <div style={{ color: colors.muted, marginBottom: 6 }}>Доходы</div>
          <strong style={{ color: "#15803d", fontSize: "1.2rem" }}>
            +{totals.income.toLocaleString("ru-RU")} ₽
          </strong>
        </div>
        <div style={styles.statCard}>
          <div style={{ color: colors.muted, marginBottom: 6 }}>Расходы</div>
          <strong style={{ color: "#b91c1c", fontSize: "1.2rem" }}>
            -{totals.expense.toLocaleString("ru-RU")} ₽
          </strong>
        </div>
        <div style={styles.statCard}>
          <div style={{ color: colors.muted, marginBottom: 6 }}>Баланс</div>
          <strong style={{ color: colors.text, fontSize: "1.2rem" }}>
            {totals.balance.toLocaleString("ru-RU")} ₽
          </strong>
        </div>
      </div>

      <form style={styles.form} onSubmit={handleSubmit}>
        <input
          style={{ ...styles.input, flex: "1 1 320px" }}
          placeholder="Например, фриланс или транспорт"
          value={form.title}
          onChange={(event) => {
            setForm((prevState) => ({ ...prevState, title: event.target.value }));
            if (error) {
              setError("");
            }
          }}
        />
        <input
          style={{ ...styles.input, flex: "1 1 140px" }}
          type="number"
          min="0"
          step="0.01"
          placeholder="Сумма"
          value={form.amount}
          onChange={(event) => {
            setForm((prevState) => ({ ...prevState, amount: event.target.value }));
            if (error) {
              setError("");
            }
          }}
        />
        <select
          style={{ ...styles.input, flex: "1 1 160px" }}
          value={form.type}
          onChange={(event) =>
            setForm((prevState) => ({
              ...prevState,
              type: event.target.value as FinanceEntryType
            }))
          }
        >
          <option value="income">Доход</option>
          <option value="expense">Расход</option>
        </select>
        <button style={{ ...styles.button, flex: "0 0 auto" }} type="submit">
          Сохранить
        </button>
      </form>

      <p style={styles.error}>{error}</p>

      <div style={styles.list}>
        {entries.map((entry) => (
          <div key={entry.id} style={styles.row}>
            <div>
              <strong style={{ color: colors.text }}>{entry.title}</strong>
              <div style={{ color: colors.muted, marginTop: 4 }}>
                {entry.type === "income" ? "Доход" : "Расход"} •{" "}
                {new Date(entry.createdAt).toLocaleDateString("ru-RU")}
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <strong
                style={{
                  color: entry.type === "income" ? "#15803d" : "#b91c1c",
                  fontSize: "1.05rem"
                }}
              >
                {entry.type === "income" ? "+" : "-"}
                {entry.amount.toLocaleString("ru-RU")} ₽
              </strong>
              <button
                style={styles.deleteButton}
                type="button"
                onClick={() =>
                  setEntries((prevEntries) => prevEntries.filter((item) => item.id !== entry.id))
                }
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FinanceWidget;
