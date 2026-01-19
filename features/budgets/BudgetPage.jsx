import { useEffect, useState } from "react";

import {BUDGETS_BASE_ENDPOINT,
  BUDGETS_ALERTS_ENDPOINT,securedFetch} from "../../api/api";
export default function BudgetPage() {
  const [budgets, setBudgets] = useState([]);
  const [alert, setAlert] = useState("");

  useEffect(() => {
    loadBudgets();
  }, []);

  const loadBudgets = async () => {
    try {
      const data = await securedFetch(BUDGETS_BASE_ENDPOINT);
      setBudgets(data);
    } catch (err) {
      console.error(err.message);
    }
  };

  const checkAlerts = async () => {
    try {
      const msg = await securedFetch(BUDGETS_ALERTS_ENDPOINT);
      setAlert(msg);
    } catch (err) {
      setAlert(err.message);
    }
  };

  return (
    <div>
      <h2>Budgets</h2>

      <ul>
        {budgets.map((b) => (
          <li key={b.id}>
            <strong>{b.category?.name}</strong> — {b.limit} ({b.period})
          </li>
        ))}
      </ul>

      <button onClick={checkAlerts}>
        Check Budget Alerts
      </button>

      {alert && <p>{alert}</p>}
    </div>
  );
}
