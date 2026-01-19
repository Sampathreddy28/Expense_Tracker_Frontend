import { API_BASE_URL } from "../../api/api";

export default function MonthlyReportDownload() {
  const downloadPdf = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_BASE_URL}/api/reports/monthly/pdf`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!response.ok) {
        throw new Error("Failed to download report");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "Monthly_Expense_Report.pdf";
      document.body.appendChild(a);
      a.click();

      a.remove();
      window.URL.revokeObjectURL(url);

    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <button
      onClick={downloadPdf}
      style={{
        padding: "10px 16px",
        background: "#2563eb",
        color: "white",
        borderRadius: "6px",
        border: "none",
        cursor: "pointer"
      }}
    >
      📊 Download Monthly Report (PDF)
    </button>
  );
}
