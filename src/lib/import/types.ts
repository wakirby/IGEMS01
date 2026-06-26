export interface RowResult {
  row: number; // 1-based (excluding header)
  status: "ok" | "error" | "skipped";
  data?: Record<string, unknown>; // parsed values on success
  errors?: string[]; // validation errors
}

export interface ImportResult {
  entity: string;
  total: number;
  imported: number;
  skipped: number;
  errors: number;
  rows: RowResult[];
}
