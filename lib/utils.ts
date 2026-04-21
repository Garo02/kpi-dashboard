export function formatEuro(value: number): string {
  return new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
}

export function formatPercent(value: number): string {
  return `${value > 0 ? "+" : ""}${value.toFixed(1)}%`;
}

export function getTrendColor(trend: "up" | "down" | "stable", invertForBad = false): string {
  if (trend === "stable") return "#6b7280";
  if (invertForBad) return trend === "up" ? "#10b981" : "#ef4444";
  return trend === "up" ? "#10b981" : "#ef4444";
}
