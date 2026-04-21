"use client";

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { revenueData } from "@/lib/data";
import { formatEuro } from "@/lib/utils";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#1f2937", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "0.5rem", padding: "0.75rem 1rem" }}>
      <p style={{ color: "#9ca3af", fontSize: "0.75rem", marginBottom: "0.5rem" }}>{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.color, fontSize: "0.875rem", fontWeight: 600 }}>
          {p.name}: {formatEuro(p.value)}
        </p>
      ))}
    </div>
  );
};

export default function RevenueChart() {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "0.875rem", padding: "1.5rem" }}>
      <h2 style={{ fontWeight: 700, fontSize: "0.9rem", marginBottom: "1.25rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.07em" }}>
        Andamento Fatturato 2024
      </h2>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={revenueData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="mese" tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `€${(v / 1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: "0.75rem" }} />
          <Line type="monotone" dataKey="fatturato" name="Fatturato" stroke="#6366f1" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="incassato" name="Incassato" stroke="#10b981" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="target" name="Target" stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="5 5" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
