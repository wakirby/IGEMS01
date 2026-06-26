/**
 * RFC 4180 compliant CSV parser.
 * No external dependencies.
 */

/**
 * Parse a CSV string into headers and rows.
 * Handles: quoted fields, escaped quotes (""), CRLF and LF line endings, empty lines (skipped).
 */
export function parseCsv(text: string): { headers: string[]; rows: string[][] } {
  // Normalize line endings to LF
  const normalized = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  const lines = splitCsvLines(normalized);
  const nonEmpty = lines.filter((l) => l.trim().length > 0);

  if (nonEmpty.length === 0) {
    return { headers: [], rows: [] };
  }

  const headers = parseRow(nonEmpty[0]);
  const rows = nonEmpty.slice(1).map(parseRow);

  return { headers, rows };
}

/** Split raw text into logical CSV lines, respecting quoted fields that may span lines. */
function splitCsvLines(text: string): string[] {
  const lines: string[] = [];
  let current = "";
  let inQuotes = false;
  let i = 0;

  while (i < text.length) {
    const ch = text[i];

    if (ch === '"') {
      if (inQuotes && text[i + 1] === '"') {
        // Escaped quote inside quoted field
        current += '"';
        i += 2;
        continue;
      }
      inQuotes = !inQuotes;
      current += ch;
    } else if (ch === "\n" && !inQuotes) {
      lines.push(current);
      current = "";
    } else {
      current += ch;
    }
    i++;
  }

  if (current.length > 0 || lines.length > 0) {
    lines.push(current);
  }

  return lines;
}

/** Parse a single CSV row into an array of field values. */
function parseRow(line: string): string[] {
  const fields: string[] = [];
  let i = 0;

  while (i <= line.length) {
    if (i === line.length) {
      // Trailing comma produces an empty field
      if (line.endsWith(",")) {
        fields.push("");
      }
      break;
    }

    if (line[i] === '"') {
      // Quoted field
      let field = "";
      i++; // skip opening quote

      while (i < line.length) {
        if (line[i] === '"') {
          if (line[i + 1] === '"') {
            // Escaped quote
            field += '"';
            i += 2;
          } else {
            i++; // skip closing quote
            break;
          }
        } else {
          field += line[i];
          i++;
        }
      }

      fields.push(field);

      // Skip optional comma separator
      if (i < line.length && line[i] === ",") {
        i++;
      }
    } else {
      // Unquoted field — read until comma or end of line
      const start = i;
      while (i < line.length && line[i] !== ",") {
        i++;
      }
      fields.push(line.slice(start, i));

      if (i < line.length && line[i] === ",") {
        i++;
        // If comma is the last character, add a trailing empty field on next iteration
      }
    }
  }

  return fields;
}
