import { saveAs } from 'file-saver';
import api from '../api/axios'; // ✅ IMPORTANT

import {REPORTS_PDF_ENDPOINT} from '../api/api';
export default function ReportsPage() {

  const download = async (type) => {
    try {
      const res = await api.get(REPORTS_PDF_ENDPOINT, {
        responseType: 'blob' // ✅ REQUIRED
      });

      saveAs(res.data, `transactions.${type}`);
    } catch (err) {
      console.error("Download failed", err);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Reports</h2>

      <button
        onClick={() => download('pdf')}
        className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
      >
        Download PDF
      </button>

      <button
        onClick={() => download('csv')}
        className="bg-green-500 text-white px-4 py-2 rounded mr-2"
      >
        Download CSV
      </button>

      <button
        onClick={() => download('excel')}
        className="bg-yellow-500 text-white px-4 py-2 rounded"
      >
        Download Excel
      </button>
    </div>
  );
}
