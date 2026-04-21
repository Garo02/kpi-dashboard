"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { topClienti } from "@/lib/data";
import { formatEuro } from "@/lib/utils";

export default function TopClientiChart() {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "0.875rem", padding: "1.5rem" }}>
      <h2 style={{ fontWeight: 700, fontSize: "0.9rem", marginBottom: "1rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.07em" }}>
        Top 5 Clienti per Fatturato
      </h2>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={topClienti} layout="vertical" margin={{ left: 10, right: 20 }}>
          <XAxis type="number" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `€${(v / 1000).toFixed(0)}k`} />
          <YAxis type="category" dataKey="nome" tick={{ fill: "#d1d5db", fontSize: 12 }} axisLine={false} tickLine={false} width={110} />
          <Tooltip formatter={(v: number) => formatEuro(v)} contentStyle={{ background: "#1f2937", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "0.5rem" }} />
          <Bar dataKey="fatturato" radius={[0, 4, 4, 0]}>
            {topClienti.map((_, i) => (
              <Cell key={i} fill={`hsl(${245 + i * 15}, 70%, ${55 + i * 5}%)`} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
