"use client";

const NAV_ITEMS = [
  { icon: "📊", label: "Dashboard", href: "/dashboard", active: true },
  { icon: "👥", label: "Clienti", href: "#" },
  { icon: "📄", label: "Fatture", href: "#" },
  { icon: "✅", label: "Attività", href: "#" },
  { icon: "⚙️", label: "Impostazioni", href: "#" },
];

export default function Sidebar() {
  return (
    <aside style={{
      width: "240px",
      minHeight: "100vh",
      background: "var(--surface)",
      borderRight: "1px solid var(--border)",
      display: "flex",
      flexDirection: "column",
      padding: "1.5rem 1rem",
      flexShrink: 0,
    }}>
      <div style={{ marginBottom: "2rem" }}>
        <div style={{ fontWeight: 900, fontSize: "1.1rem", color: "var(--primary)", fontFamily: "monospace" }}>
          KPI<span style={{ color: "#10b981" }}>.</span>Dashboard
        </div>
        <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>PMI Analytics</div>
      </div>

      <nav style={{ flex: 1 }}>
        {NAV_ITEMS.map((item) => (
          <a key={item.label} href={item.href} style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            padding: "0.6rem 0.75rem",
            borderRadius: "0.5rem",
            marginBottom: "0.25rem",
            textDecoration: "none",
            color: item.active ? "var(--text)" : "var(--text-muted)",
            background: item.active ? "rgba(99,102,241,0.12)" : "transparent",
            fontWeight: item.active ? 600 : 400,
            fontSize: "0.875rem",
            transition: "all 0.15s",
          }}>
            <span>{item.icon}</span>
            {item.label}
          </a>
        ))}
      </nav>

      <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontFamily: "monospace", paddingTop: "1rem", borderTop: "1px solid var(--border)" }}>
        v1.0.0 — KPI Dashboard
      </div>
    </aside>
  );
}
