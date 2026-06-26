/**
 * CSV serialization helpers.
 * No external dependency — RFC 4180 compliant.
 */

/** Escape a single cell value for CSV output. */
function escapeCell(value: unknown): string {
  let str = value == null ? "" : String(value);

  // CSV injection defense: prefix cells that begin with a formula trigger so
  // spreadsheet apps treat them as text, not executable formulas.
  if (/^[=+\-@\t\r]/.test(str)) {
    str = "'" + str;
  }

  // Wrap in quotes if the value contains a comma, quote, or newline
  if (str.includes('"') || str.includes(",") || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Serialize a header row plus data rows to a CSV string.
 * @param headers Column headers in display order.
 * @param rows Each row is an array of cell values in the same order as `headers`.
 */
export function toCsv(headers: string[], rows: unknown[][]): string {
  const headerLine = headers.map(escapeCell).join(",");
  const dataLines = rows.map((row) => row.map(escapeCell).join(","));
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
