import type { KpiMetric } from "@/lib/types";
import { formatEuro, formatPercent, getTrendColor } from "@/lib/utils";

export default function MetricCard({ metric }: { metric: KpiMetric }) {
  const trendColor = getTrendColor(metric.trend);
  const formattedValue = metric.unit === "€"
    ? formatEuro(metric.value)
    : `${metric.value.toLocaleString("it-IT")}${metric.unit ? " " + metric.unit : ""}`;

  return (
    <div style={{
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: "0.875rem",
      padding: "1.25rem",
      borderLeft: `3px solid ${metric.color}`,
      transition: "box-shadow 0.2s",
    }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 0 20px ${metric.color}22`)}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
        <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.07em", fontWeight: 600 }}>
          {metric.label}
        </span>
        <span style={{ fontSize: "1.2rem" }}>{metric.icon}</span>
      </div>
      <div style={{ fontSize: "1.6rem", fontWeight: 900, color: metric.color, lineHeight: 1, marginBottom: "0.5rem", fontFamily: "monospace" }}>
        {formattedValue}
      </div>
      <div style={{ fontSize: "0.75rem", color: trendColor, fontWeight: 600 }}>
        {metric.trend === "up" ? "↑" : metric.trend === "down" ? "↓" : "→"}{" "}
        {formatPercent(Math.abs(metric.change))} vs mese prec.
      </div>
    </div>
  );
}
