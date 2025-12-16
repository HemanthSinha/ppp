const API_BASE = "http://127.0.0.1:8000"; // your backend base URL

export async function uploadCSV(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_BASE}/upload-transactions`, {
    method: "POST",
    body: formData,
  });

  return await res.json();
}

export async function getTransactions() {
  const res = await fetch(`${API_BASE}/transactions`);
  return await res.json();
}
