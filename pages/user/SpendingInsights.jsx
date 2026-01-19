import { useEffect, useState } from "react";
import { API_BASE_URL } from "../../api/api";

export default function SpendingInsights() {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadInsights();
  }, []);

  const loadInsights = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_BASE_URL}/api/insights/monthly`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!response.ok) {
        throw new Error("Failed to load insights");
      }

      const data = await response.json();
      setInsights(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading insights...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>🧠 AI Spending Insights</h2>

      {insights.length === 0 && (
        <p>No insights available yet.</p>
      )}

      {insights.map((text, i) => (
        <div
          key={i}
          style={{
            background: "#f9fafb",
            borderLeft: "5px solid #2563eb",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "6px"
          }}
        >
          {text}
        </div>
      ))}
    </div>
  );
}
