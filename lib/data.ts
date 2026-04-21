import type { KpiMetric, RevenueData, FatturaStatus, ClienteKpi } from "./types";

export const kpiMetrics: KpiMetric[] = [
  { id: "fatturato", label: "Fatturato Mensile", value: 18500, unit: "€", change: 12.4, trend: "up", icon: "💰", color: "#10b981" },
  { id: "fatture_emesse", label: "Fatture Emesse", value: 24, unit: "", change: 4.2, trend: "up", icon: "📄", color: "#6366f1" },
  { id: "clienti_attivi", label: "Clienti Attivi", value: 18, unit: "", change: 5.9, trend: "up", icon: "👥", color: "#a855f7" },
  { id: "tasso_pagamento", label: "Tasso Pagamento", value: 87.5, unit: "%", change: -2.1, trend: "down", icon: "✅", color: "#f59e0b" },
  { id: "giorni_incasso", label: "Giorni Medi Incasso", value: 28, unit: "gg", change: -3.5, trend: "up", icon: "📅", color: "#06b6d4" },
  { id: "attivita", label: "Attività Completate", value: 42, unit: "", change: 8.7, trend: "up", icon: "⚡", color: "#10b981" },
];

export const revenueData: RevenueData[] = [
  { mese: "Gen", fatturato: 12500, incassato: 11000, target: 15000 },
  { mese: "Feb", fatturato: 14200, incassato: 13500, target: 15000 },
  { mese: "Mar", fatturato: 16800, incassato: 14200, target: 16000 },
  { mese: "Apr", fatturato: 13400, incassato: 12800, target: 16000 },
  { mese: "Mag", fatturato: 17600, incassato: 16900, target: 17000 },
  { mese: "Giu", fatturato: 19200, incassato: 18100, target: 17000 },
  { mese: "Lug", fatturato: 15800, incassato: 14300, target: 18000 },
  { mese: "Ago", fatturato: 11200, incassato: 10800, target: 18000 },
  { mese: "Set", fatturato: 20100, incassato: 19400, target: 19000 },
  { mese: "Ott", fatturato: 22400, incassato: 21000, target: 20000 },
  { mese: "Nov", fatturato: 21800, incassato: 20200, target: 20000 },
  { mese: "Dic", fatturato: 18500, incassato: 16100, target: 20000 },
];

export const fattureStatus: FatturaStatus[] = [
  { stato: "Pagate", count: 68, importo: 124500, color: "#10b981" },
  { stato: "In Attesa", count: 18, importo: 38200, color: "#f59e0b" },
  { stato: "Scadute", count: 7, importo: 12800, color: "#ef4444" },
  { stato: "Bozze", count: 5, importo: 9400, color: "#6b7280" },
];

export const topClienti: ClienteKpi[] = [
  { nome: "Rossi Srl", fatturato: 42000, n_fatture: 14, pagamento_medio_giorni: 22 },
  { nome: "Tech Solutions", fatturato: 35800, n_fatture: 11, pagamento_medio_giorni: 18 },
  { nome: "Bianchi & C.", fatturato: 28400, n_fatture: 9, pagamento_medio_giorni: 35 },
  { nome: "Innovagroup", fatturato: 22100, n_fatture: 7, pagamento_medio_giorni: 28 },
  { nome: "Verdi Industries", fatturato: 18600, n_fatture: 6, pagamento_medio_giorni: 15 },
];
