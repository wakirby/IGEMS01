/**
 * CSV serialization helpers.
 * No external dependency — RFC 4180 compliant.
 */

/** Escape a single cell value for CSV output. */
function escapeCell(value: unknown): string {
  const str = value == null ? "" : String(value);
  // Wrap in quotes if the value contains a comma, quote, or newline
  if (str.includes('"') || str.includes(",") || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Serialize an array of records to a CSV string.
 * @param headers Column headers in display order.
 * @param rows Each row is a record whose keys match `headers`.
 */
export function toCsv(
  headers: string[],
  rows: Record<string, unknown>[]
): string {
  const headerLine = headers.map(escapeCell).join(",");
  const dataLines = rows.map((row) =>
    headers.map((h) => escapeCell(row[h])).join(",")
  );
  return [headerLine, ...dataLines].join("\r\n");
}

/**
 * Build a Response with CSV content-type and disposition headers.
 */
export function csvResponse(filename: string, content: string): Response {
  return new Response(content, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
