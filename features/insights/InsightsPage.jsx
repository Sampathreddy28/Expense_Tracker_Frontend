import { useEffect, useState } from "react";
import { securedFetch } from "../../api/api";

export default function InsightsPage() {
  const [insights, setInsights] = useState([]);

  useEffect(() => {
    loadInsights();
  }, []);

  const loadInsights = async () => {
    try {
      const data = await securedFetch("/api/insights/monthly");
      setInsights(data);
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <div>
      <h2>Spending Insights</h2>

      <ul>
        {insights.map((i, idx) => (
          <li key={idx}>{i}</li>
        ))}
      </ul>
    </div>
  );
}
