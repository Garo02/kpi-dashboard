# KPI Dashboard

![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat&logo=typescript&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-2.12-22B5BF?style=flat)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)

Dashboard per la visualizzazione di KPI aziendali per PMI. Grafici interattivi, dark mode professionale e dati mock realistici — pronta da personalizzare con le proprie API o CSV.

## Screenshot

> Dashboard con 6 KPI card, grafico andamento fatturato 2024, stato fatture e top clienti.

## Features

- **6 KPI Cards** — fatturato, fatture emesse, clienti attivi, tasso pagamento, giorni incasso, attività
- **Line Chart** — andamento fatturato vs incassato vs target su 12 mesi
- **Pie Chart** — distribuzione stato fatture (Pagate / In Attesa / Scadute / Bozze)
- **Bar Chart** — top 5 clienti per fatturato
- **Data Table** — dettaglio clienti con giorni medi pagamento colorati per soglia
- **Dark Mode** — palette professionale navy/indigo
- **Responsive** — sidebar + content area adattiva
- **Type-safe** — TypeScript completo con interfacce definite

## Quick Start

```bash
git clone https://github.com/emanuele-garofolo/kpi-dashboard
cd kpi-dashboard
npm install
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000) — reindirizza automaticamente a `/dashboard`.

## Personalizzazione Dati

I dati mock sono in `lib/data.ts`. Per usare dati reali:

```typescript
// Sostituisci i dati statici con una fetch
const kpiMetrics = await fetch('/api/kpi').then(r => r.json())
```

Per connettere al backend `gestionale-pmi`:

```typescript
const stats = await fetch('http://localhost:8000/api/dashboard/stats/', {
  headers: { Authorization: `Bearer ${token}` }
}).then(r => r.json())
```

## Struttura

```
kpi-dashboard/
├── app/
│   ├── layout.tsx          # Layout con sidebar
│   ├── page.tsx            # Redirect a /dashboard
│   └── dashboard/page.tsx  # Dashboard principale
├── components/
│   ├── MetricCard.tsx      # KPI card con trend
│   ├── RevenueChart.tsx    # Line chart fatturato
│   ├── StatusPieChart.tsx  # Pie chart stato fatture
│   ├── TopClientiChart.tsx # Bar chart top clienti
│   └── Sidebar.tsx         # Navigazione laterale
└── lib/
    ├── types.ts            # Interfacce TypeScript
    ├── data.ts             # Dati mock
    └── utils.ts            # Formattatori
```

## Stack

Next.js 15 · React 18 · TypeScript · Recharts · Tailwind CSS

---

Sviluppato da [Emanuele Garofolo](mailto:garofoloemanuele70@gmail.com)
