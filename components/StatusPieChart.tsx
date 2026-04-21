"use client";

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { fattureStatus } from "@/lib/data";
import { formatEuro } from "@/lib/utils";

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div style={{ background: "#1f2937", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "0.5rem", padding: "0.75rem 1rem" }}>
      <p style={{ color: d.color, fontWeight: 700, fontSize: "0.875rem" }}>{d.stato}</p>
      <p style={{ color: "#9ca3af", fontSize: "0.8rem" }}>{d.count} fatture</p>
      <p style={{ color: "#f9fafb", fontSize: "0.875rem", fontWeight: 600 }}>{formatEuro(d.importo)}</p>
    </div>
  );
};

export default function StatusPieChart() {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "0.875rem", padding: "1.5rem" }}>
      <h2 style={{ fontWeight: 700, fontSize: "0.9rem", marginBottom: "1rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.07em" }}>
        Stato Fatture
      </h2>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={fattureStatus} dataKey="count" nameKey="stato" cx="50%" cy="50%" outerRadius={80} label={({ stato, count }) => `${stato}: ${count}`} labelLine={false}>
            {fattureStatus.map((entry) => (
              <Cell key={entry.stato} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
