import { UploadResult, Insight } from "@/app/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export async function uploadFile(file: File): Promise<UploadResult> {
  const form = new FormData();
  form.append("file", file);

  const res = await fetch(`${BASE_URL}/api/upload`, {
    method: "POST",
    body: form,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: "Upload failed." }));
    throw new Error(err.detail ?? "Upload failed.");
  }

  return res.json();
}

export async function fetchInsights(
  result: UploadResult
): Promise<Insight[]> {
  const body = {
    columns: result.columns,
    column_types: result.column_types,
    numeric_columns: result.numeric_columns,
    stats: result.stats,
    cleaning_report: result.cleaning_report,
    sample_rows: result.data.slice(0, 20),
  };

  const res = await fetch(`${BASE_URL}/api/insights`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: "Insights failed." }));
    throw new Error(err.detail ?? "Failed to generate insights.");
  }

  const json = await res.json();
  return json.insights as Insight[];
}
