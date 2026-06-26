// Server-compatible SLA summary — renders as a visual bar, no charting lib needed
export interface SlaStatusChartProps {
  data: {
    on_track: number;
    at_risk: number;
    breached: number;
  };
}

export function SlaStatusChart({ data }: SlaStatusChartProps) {
  const total = data.on_track + data.at_risk + data.breached;
  if (total === 0) return null;

  const pct = (n: number) => Math.round((n / total) * 100);

  return (
    <div className="flex flex-col gap-[var(--space-2)]">
      <div className="flex h-4 rounded-full overflow-hidden gap-0.5">
        {data.on_track > 0 && (
          <div
            style={{ width: `${pct(data.on_track)}%`, backgroundColor: "var(--color-success)" }}
            title={`On Track: ${data.on_track}`}
          />
        )}
        {data.at_risk > 0 && (
          <div
            style={{ width: `${pct(data.at_risk)}%`, backgroundColor: "var(--color-warning)" }}
            title={`At Risk: ${data.at_risk}`}
          />
        )}
        {data.breached > 0 && (
          <div
            style={{ width: `${pct(data.breached)}%`, backgroundColor: "var(--color-danger)" }}
            title={`Breached: ${data.breached}`}
          />
        )}
      </div>
      <div className="flex gap-[var(--space-4)] text-[var(--text-xs)] text-[var(--color-text-muted)]">
        <span style={{ color: "var(--color-success)" }}>On Track: {data.on_track}</span>
        <span style={{ color: "var(--color-warning)" }}>At Risk: {data.at_risk}</span>
        <span style={{ color: "var(--color-danger)" }}>Breached: {data.breached}</span>
      </div>
    </div>
  );
}
