import { useEffect, useState } from "react";
import { securedFetch } from "../../api/api";
import MonthlyTrendChart from "./MonthlyTrendChart";
import CategoryPieChart from "./CategoryPieChart";

export default function AnalyticsPage() {
  const [trend, setTrend] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    load();
  }, []);

 const load = async () => {
  setTrend(await securedFetch("/api/analytics/user/monthly-trend"));

  setCategories(
    await securedFetch(
      "/api/analytics/user/category-summary?startDate=2024-01-01&endDate=2024-12-31"
    )
  );
};


  return (
    <>
      <MonthlyTrendChart data={trend} />
      <CategoryPieChart data={categories} />
    </>
  );
}
