import { API_BASE_URL } from "../../api/api";

export default function DownloadPdfButton() {
  const downloadPdf = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(
      `${API_BASE_URL}/api/reports/transactions/pdf`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      alert("Failed to download PDF");
      return;
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();

    window.URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={downloadPdf}
      style={{
        padding: "10px",
        background: "#2563eb",
        color: "white",
        borderRadius: "6px",
        marginBottom: "15px",
      }}
    >
      📄 Download PDF Report
    </button>
  );
}
