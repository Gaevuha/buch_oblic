// src/shared/export/exportCsv.ts

export function exportToCSV<T extends Record<string, unknown>>(
  data: T[],
  fileName = "report.csv"
) {
  const headers = Object.keys(data[0] || {});

  const csv = [
    headers.join(","),
    ...data.map((row) =>
      headers.map((h) => JSON.stringify(row[h] ?? "")).join(",")
    ),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();

  URL.revokeObjectURL(url);
}
