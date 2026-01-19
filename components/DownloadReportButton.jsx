import {
  API_BASE_URL,
  REPORTS_PDF_ENDPOINT,
  REFRESH_ENDPOINT
} from "../api/api";

async function refreshTokenIfNeeded() {
  const refreshToken = localStorage.getItem("refreshToken");
  if (!refreshToken) return null;

  const res = await fetch(`${API_BASE_URL}${REFRESH_ENDPOINT}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken })
  });

  if (!res.ok) return null;

  const data = await res.json();
  localStorage.setItem("token", data.accessToken);
  return data.accessToken;
}

export default function DownloadReportButton() {
  const downloadPdf = async () => {
    let token = localStorage.getItem("token");

    let res = await fetch(
      `${API_BASE_URL}${REPORTS_PDF_ENDPOINT}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    // 🔁 Retry once if expired
    if (res.status === 401) {
      token = await refreshTokenIfNeeded();
      if (!token) return alert("Session expired");

      res = await fetch(
        `${API_BASE_URL}${REPORTS_PDF_ENDPOINT}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
    }

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions-report.pdf";
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <button className="btn-primary" onClick={downloadPdf}>
      📄 Download PDF Report
    </button>
  );
}
