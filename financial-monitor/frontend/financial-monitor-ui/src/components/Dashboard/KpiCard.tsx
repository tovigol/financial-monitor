import "./Dashboard.css";

interface KpiCardProps {
  title: string;
  value: string | number;
  delta?: string;
  deltaPositive?: boolean;
  accent?: string;
}

export default function KpiCard({
  title,
  value,
  delta,
  deltaPositive,
  accent,
}: KpiCardProps) {
  return (
    <div
      className="kpi-card"
      style={accent ? ({ "--kpi-accent": accent } as React.CSSProperties) : undefined}
    >
      <div className="kpi-title">{title}</div>
      <div className="kpi-value">{value}</div>
      {delta && (
        <div className={`kpi-delta${deltaPositive ? " up" : ""}`}>{delta}</div>
      )}
    </div>
  );
}
