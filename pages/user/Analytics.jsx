import React, { useEffect, useState } from "react";
import { securedFetch } from "../../api/api";

/* Charts */
import CategoryPieChart from "../../components/charts/CategoryPieChart";
import MonthlyBarChart from "../../components/charts/MonthlyBarChart";

const Analytics = () => {
  const [categoryData, setCategoryData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const categoryRes = await securedFetch(
          "/api/transactions/summary/category"
        );

        const monthlyRes = await securedFetch(
          "/api/transactions/summary/monthly"
        );

        setCategoryData(categoryRes);
        setMonthlyData(monthlyRes);
      } catch (err) {
        console.error(err);
        setError("Failed to load analytics data");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) return <p>Loading analytics...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Analytics</h2>

      <div style={{ marginBottom: "40px" }}>
        <h3>Expenses by Category</h3>
        <CategoryPieChart data={categoryData} />
      </div>

      <div>
        <h3>Monthly Expenses</h3>
        <MonthlyBarChart data={monthlyData} />
      </div>
    </div>
  );
};

export default Analytics;
