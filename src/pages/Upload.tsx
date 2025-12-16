import { useState } from "react";
import { uploadCSV } from "@/api/api";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = async () => {
    if (!file) return alert("Select a CSV file first!");
    const res = await uploadCSV(file);
    alert(res.message);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Upload Transactions CSV</h2>
      <input
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
        className="mb-4"
      />
      <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Upload
      </button>
    </div>
  );
}
