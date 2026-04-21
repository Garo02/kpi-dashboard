import MetricCard from "@/components/MetricCard";
import RevenueChart from "@/components/RevenueChart";
import StatusPieChart from "@/components/StatusPieChart";
import TopClientiChart from "@/components/TopClientiChart";
import { kpiMetrics, topClienti } from "@/lib/data";
import { formatEuro } from "@/lib/utils";

export default function Dashboard() {
  return (
    <div style={{ padding: "2rem", maxWidth: "1280px" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 900 }}>Dashboard</h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", marginTop: "0.25rem" }}>
          Panoramica KPI operativi — Anno 2024
        </p>
      </div>

      {/* KPI Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
        {kpiMetrics.map((m) => <MetricCard key={m.id} metric={m} />)}
      </div>

      {/* Revenue Chart */}
      <div style={{ marginBottom: "1.5rem" }}>
        <RevenueChart />
      </div>

      {/* Charts row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
        <StatusPieChart />
        <TopClientiChart />
      </div>

      {/* Client table */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "0.875rem", padding: "1.5rem" }}>
        <h2 style={{ fontWeight: 700, fontSize: "0.9rem", marginBottom: "1rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.07em" }}>
          Dettaglio Clienti
        </h2>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              {["Cliente", "Fatturato", "N. Fatture", "Gg Medi Pagamento"].map((h) => (
                <th key={h} style={{ padding: "0.5rem 0.75rem", color: "var(--text-muted)", textAlign: "left", fontWeight: 600, fontSize: "0.75rem", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {topClienti.map((c) => (
              <tr key={c.nome} style={{ borderBottom: "1px solid var(--border)" }}>
                <td style={{ padding: "0.75rem", fontWeight: 600 }}>{c.nome}</td>
                <td style={{ padding: "0.75rem", color: "#10b981", fontWeight: 700, fontFamily: "monospace" }}>{formatEuro(c.fatturato)}</td>
                <td style={{ padding: "0.75rem", color: "var(--text-muted)" }}>{c.n_fatture}</td>
                <td style={{ padding: "0.75rem" }}>
                  <span style={{
                    color: c.pagamento_medio_giorni > 30 ? "#ef4444" : c.pagamento_medio_giorni > 20 ? "#f59e0b" : "#10b981",
                    fontWeight: 600,
                  }}>
                    {c.pagamento_medio_giorni} gg
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
