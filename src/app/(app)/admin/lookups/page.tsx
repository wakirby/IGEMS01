import { sql } from "drizzle-orm";
import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { LookupTableEditor } from "@/components/admin/LookupTableEditor";
import { ROLE_IT_ADMIN } from "@/lib/constants";
import { createLookupRow, deleteLookupRow, updateLookupRow } from "./actions";
import { LOOKUP_CONFIGS, type LookupConfig } from "./lookup-registry";

async function getRows(config: LookupConfig) {
  const columns = config.columns.map((column) => `\`${column.key}\``).join(", ");
  const rows = await db.execute(
    sql.raw(
      `SELECT id, ${columns} FROM \`${config.tableName}\` ORDER BY is_active DESC, \`${config.displayColumn}\` ASC`
    )
  );
  return rows as unknown as Record<string, unknown>[];
}

export default async function LookupsPage() {
  await requireRole(ROLE_IT_ADMIN);

  const sections = await Promise.all(
    LOOKUP_CONFIGS.map(async (config) => ({
      config,
      rows: await getRows(config),
    }))
  );

  return (
    <div className="flex flex-col gap-[var(--space-6)]">
      <div>
        <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)]">
          Lookup Tables
        </h1>
        <p className="mt-[var(--space-2)] text-[var(--text-sm)] text-[var(--color-text-muted)]">
          Add, edit, or deactivate reference values used across IGEMS.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[var(--space-4)]">
        {sections.map(({ config, rows }) => (
          <Card key={config.key} padded={false}>
            <CardHeader
              title={config.title}
              description={`${rows.length} row${rows.length === 1 ? "" : "s"}`}
            />
            <CardBody>
              <LookupTableEditor
                tableKey={config.key}
                columns={config.columns}
                rows={rows}
                createAction={createLookupRow.bind(null, config.key)}
                updateAction={updateLookupRow.bind(null, config.key)}
                deleteAction={deleteLookupRow.bind(null, config.key)}
              />
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
