export interface KpiMetric {
  id: string;
  label: string;
  value: number;
  unit: string;
  change: number;
  trend: "up" | "down" | "stable";
  icon: string;
  color: string;
}

export interface RevenueData {
  mese: string;
  fatturato: number;
  incassato: number;
  target: number;
}

export interface FatturaStatus {
  stato: string;
  count: number;
  importo: number;
  color: string;
}

export interface ClienteKpi {
  nome: string;
  fatturato: number;
  n_fatture: number;
  pagamento_medio_giorni: number;
}
