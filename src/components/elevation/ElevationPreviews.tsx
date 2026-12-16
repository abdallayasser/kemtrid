import type { ReactNode } from "react";

export interface ElevationCase {
  id: string;
  code: string;
  client: string;
  sector: string;
  modelApplied: string;
  legacyMetric: {
    label: string;
    value: string;
    detail: string;
  };
  elevatedMetric: {
    label: string;
    value: string;
    detail: string;
  };
  renderBefore: () => ReactNode;
  renderAfter: () => ReactNode;
}

export const ELEVATION_CASES: ElevationCase[] = [
  {
    id: "meridian-cargo",
    code: "CASE_01",
    client: "Meridian Freight OS",
    sector: "B2B Logistics SaaS",
    modelApplied: "Model 01 — Web Elevation",
    legacyMetric: {
      label: "LEGACY AUDIT",
      value: "4.7s LCP · 51/100",
      detail: "6-nav links, render-blocking scripts, 1.1% demo conversion",
    },
    elevatedMetric: {
      label: "KEMTRID BUILD",
      value: "0.7s LCP · 99/100",
      detail: "Single conversion path, edge-cached App Router, 3.1% demo rate",
    },
    renderBefore: () => (
      <div className="h-full w-full bg-[#E8EEF5] text-[#1E293B] p-3 sm:p-6 flex flex-col justify-between select-none overflow-hidden font-sans">
        {/* Crowded legacy header */}
        <div className="flex items-center justify-between bg-white border border-slate-300 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 sm:h-5 sm:w-5 rounded bg-blue-600 shrink-0" />
            <span className="text-[11px] sm:text-xs font-bold tracking-tight text-slate-800">
              MeridianFreight™
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2.5 text-[10px] text-slate-500">
            <span>Home</span>
            <span>Products</span>
            <span>Solutions</span>
            <span>Pricing</span>
            <span>Blog</span>
            <span>Resources</span>
            <span>About</span>
          </div>
          <span className="rounded bg-blue-600 px-2 py-1 text-[9px] sm:text-[10px] font-semibold text-white shrink-0">
            Contact Us!
          </span>
        </div>

        {/* Generic noisy hero */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-3 my-2 sm:my-3">
          <div className="md:col-span-7 bg-white border border-slate-300 rounded p-3 sm:p-4 flex flex-col gap-1.5 sm:gap-2">
            <span className="inline-block w-fit rounded-full bg-blue-100 px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold text-blue-700">
              #1 Innovative Supply Chain Solution
            </span>
            <h4 className="text-sm sm:text-lg font-bold leading-snug text-slate-900">
              Empowering Seamless Synergy Across Global Freight Networks
            </h4>
            <p className="text-[10px] sm:text-[11px] leading-relaxed text-slate-600">
              Our cutting-edge platform helps businesses streamline workflows,
              optimize KPIs, and boost productivity with end-to-end cloud tools.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              <span className="rounded bg-blue-600 px-2.5 py-1 text-[9px] sm:text-[10px] font-semibold text-white">
                Request Free Trial
              </span>
              <span className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1 text-[9px] sm:text-[10px] text-slate-700">
                Download PDF
              </span>
            </div>
          </div>

          <div className="md:col-span-5 bg-slate-200 border border-slate-300 rounded p-2.5 sm:p-3 flex flex-col justify-between">
            <div className="text-[9px] sm:text-[10px] font-semibold text-slate-500 uppercase">
              Trusted By 500+ Companies
            </div>
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2 my-1.5 sm:my-2">
              <div className="h-7 sm:h-10 rounded bg-white/80 border border-slate-300 flex items-center justify-center text-[9px] sm:text-[10px] text-slate-500">
                Placeholder_01
              </div>
              <div className="h-7 sm:h-10 rounded bg-white/80 border border-slate-300 flex items-center justify-center text-[9px] sm:text-[10px] text-slate-500">
                Placeholder_02
              </div>
              <div className="h-7 sm:h-10 rounded bg-white/80 border border-slate-300 flex items-center justify-center text-[9px] sm:text-[10px] text-slate-500">
                Placeholder_03
              </div>
              <div className="h-7 sm:h-10 rounded bg-white/80 border border-slate-300 flex items-center justify-center text-[9px] sm:text-[10px] text-slate-500">
                Placeholder_04
              </div>
            </div>
            <div className="rounded bg-amber-100 border border-amber-300 px-2 py-1 text-[9px] sm:text-[10px] text-amber-900">
              ⚠ Cookie Notice: 14 tracking scripts (4.7s)
            </div>
          </div>
        </div>

        {/* Cluttered 4-card dump */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2">
          {["Fast Setup", "24/7 Support", "AI Ready", "Cloud Scale"].map(
            (item) => (
              <div
                key={item}
                className="rounded border border-slate-300 bg-white p-1.5 sm:p-2 text-[9px] sm:text-[10px]"
              >
                <div className="font-bold text-slate-800">{item}</div>
                <div className="text-slate-500 truncate">
                  Lorem ipsum dolor sit...
                </div>
              </div>
            )
          )}
        </div>
      </div>
    ),
    renderAfter: () => (
      <div className="h-full w-full bg-[#08080A] text-[#F3F0E8] p-3 sm:p-6 flex flex-col justify-between select-none overflow-hidden border border-[#232429]">
        {/* Architectural header */}
        <div className="flex items-center justify-between border-b border-[#232429] pb-2.5 sm:pb-3">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="h-2 w-2 bg-[#C8A464] shrink-0" />
            <span className="font-display text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-[#F3F0E8]">
              MERIDIAN // FREIGHT OS
            </span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[#8E8D8A]">
            <span className="hidden sm:inline">Telemetry</span>
            <span className="hidden sm:inline">Routing</span>
            <span className="border border-[#C8A464]/60 px-2 sm:px-2.5 py-1 text-[#C8A464] whitespace-nowrap">
              Book Audit
            </span>
          </div>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-5 my-2.5 sm:my-4 items-end">
          <div className="md:col-span-8 flex flex-col gap-2 sm:gap-3">
            <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#C8A464]">
              DETERMINISTIC CONTAINER ROUTING · EU / MENA
            </span>
            <h4 className="font-display text-lg sm:text-2xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#F3F0E8]">
              Cut port-to-warehouse dwell time by{" "}
              <span className="font-serif italic font-normal text-[#C8A464]">
                34%
              </span>{" "}
              in one deployment cycle.
            </h4>
            <p className="text-[11px] sm:text-xs leading-relaxed text-[#8E8D8A] max-w-md">
              Real-time customs clearance telemetry, automated carrier SLA
              scoring, and API-native ERP reconciliation.
            </p>
          </div>

          <div className="md:col-span-4 border border-[#232429] bg-[#111215] p-3 sm:p-3.5 flex flex-col gap-1.5 sm:gap-2">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#8E8D8A]">
              <span>LIVE ROUTE HEALTH</span>
              <span className="text-[#6B9E78]">99.94%</span>
            </div>
            <div className="h-px bg-[#232429]" />
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-base sm:text-lg font-semibold text-[#F3F0E8] tabular-nums-strict">
                0.7s
              </span>
              <span className="font-mono text-[10px] uppercase text-[#C8A464]">
                LCP VERIFIED
              </span>
            </div>
          </div>
        </div>

        {/* Bottom 3-column hairline proof rail */}
        <div className="grid grid-cols-3 border-t border-[#232429] pt-2.5 sm:pt-3 gap-2 sm:gap-3">
          <div>
            <div className="font-mono text-[9px] sm:text-[10px] text-[#8E8D8A]">
              CORRIDORS
            </div>
            <div className="font-mono text-xs sm:text-sm font-medium text-[#F3F0E8]">
              142 ACTIVE
            </div>
          </div>
          <div className="border-l border-[#232429] pl-2 sm:pl-3">
            <div className="font-mono text-[9px] sm:text-[10px] text-[#8E8D8A]">
              DEMO RATE
            </div>
            <div className="font-mono text-xs sm:text-sm font-medium text-[#C8A464]">
              +182% DELTA
            </div>
          </div>
          <div className="border-l border-[#232429] pl-2 sm:pl-3">
            <div className="font-mono text-[9px] sm:text-[10px] text-[#8E8D8A]">
              LIGHTHOUSE
            </div>
            <div className="font-mono text-xs sm:text-sm font-medium text-[#6B9E78]">
              99 / 100
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "kestrel-advisory",
    code: "CASE_02",
    client: "Kestrel Capital Partners",
    sector: "Industrial M&A Advisory",
    modelApplied: "Model 02 — Brand + Flagship",
    legacyMetric: {
      label: "LEGACY AUDIT",
      value: "3.9s LCP · 58/100",
      detail: "Low-contrast grey-on-white brochureware, no mandate qualifier",
    },
    elevatedMetric: {
      label: "KEMTRID BUILD",
      value: "0.8s LCP · 100/100",
      detail: "Monolithic authority system, structured deal mandate intake",
    },
    renderBefore: () => (
      <div className="h-full w-full bg-[#F4F4F4] text-[#444] p-4 sm:p-6 flex flex-col justify-between select-none overflow-hidden font-serif">
        <div className="border-b-2 border-[#CCCCCC] pb-2 flex items-center justify-between">
          <span className="text-sm font-bold text-[#555]">
            Kestrel Partners LLP
          </span>
          <span className="text-[10px] text-[#777]">
            Home | Firm | Practice Areas | Team | News | Contact
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 my-3">
          <div className="md:col-span-8 bg-white border border-[#DDD] p-4">
            <div className="text-[11px] uppercase tracking-wider text-[#888] mb-1">
              Welcome to our firm
            </div>
            <h4 className="text-base font-bold text-[#333] mb-2">
              Providing Dedicated Advisory Services Since 2011
            </h4>
            <p className="text-[11px] leading-relaxed text-[#666] mb-3">
              We pride ourselves on delivering bespoke strategic insights across
              diverse verticals with integrity and excellence for stakeholders.
            </p>
            <div className="text-[10px] text-blue-700 underline">
              Click here to email our general inbox →
            </div>
          </div>
          <div className="md:col-span-4 bg-[#EAEAEA] border border-[#D5D5D5] p-3 text-[10px] text-[#666] flex flex-col gap-1.5">
            <div className="font-bold text-[#444]">Recent Press Releases</div>
            <div className="border-b border-[#D5D5D5] pb-1">
              Q2 Newsletter PDF (4.2 MB)
            </div>
            <div className="border-b border-[#D5D5D5] pb-1">
              Partner Appointed to Board
            </div>
            <div>Office Holiday Hours 2024</div>
          </div>
        </div>

        <div className="bg-[#DFDFDF] p-2 text-[10px] text-[#666] flex justify-between">
          <span>© Kestrel Partners LLP</span>
          <span>Best viewed at 1280×720</span>
        </div>
      </div>
    ),
    renderAfter: () => (
      <div className="h-full w-full bg-[#08080A] text-[#F3F0E8] p-4 sm:p-6 flex flex-col justify-between select-none overflow-hidden border border-[#232429]">
        <div className="flex items-center justify-between border-b border-[#232429] pb-3">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] tracking-[0.26em] text-[#F3F0E8]">
              KESTREL
            </span>
            <span className="font-mono text-[10px] text-[#8E8D8A]">
              / ZURICH · FRANKFURT
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C8A464]">
            MANDATE INTAKE ↗
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 my-4 items-center">
          <div className="md:col-span-7 flex flex-col gap-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E8D8A]">
              INDUSTRIAL BUY-SIDE &amp; CARVE-OUTS · €25M–€250M EV
            </span>
            <h4 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.03em] leading-[1.06]">
              Precision M&amp;A execution for{" "}
              <span className="font-serif italic font-normal text-[#C8A464]">
                DACH manufacturing
              </span>{" "}
              principals.
            </h4>
          </div>
          <div className="md:col-span-5 border border-[#232429] bg-[#111215] p-3.5 flex flex-col gap-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8E8D8A]">
              CLOSED MANDATES (24M)
            </div>
            <div className="font-display text-2xl font-semibold text-[#F3F0E8] tabular-nums-strict">
              €1.48B
            </div>
            <div className="text-[11px] text-[#8E8D8A]">
              14 completed cross-border transactions
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 border-t border-[#232429] pt-3 gap-3 font-mono text-[10px]">
          <div className="text-[#8E8D8A]">
            QUALIFIED LEADS{" "}
            <span className="block text-xs text-[#F3F0E8] mt-0.5">+215%</span>
          </div>
          <div className="border-l border-[#232429] pl-3 text-[#8E8D8A]">
            ACCESSIBILITY{" "}
            <span className="block text-xs text-[#6B9E78] mt-0.5">100 / 100</span>
          </div>
          <div className="border-l border-[#232429] pl-3 text-[#8E8D8A]">
            SPRINT DELIVERY{" "}
            <span className="block text-xs text-[#C8A464] mt-0.5">18 DAYS</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "vektor-ops-mvp",
    code: "CASE_03",
    client: "Vektor Field Ops MVP",
    sector: "Internal Telemetry & Dispatch App",
    modelApplied: "Model 03 — Modular App / MVP",
    legacyMetric: {
      label: "LEGACY AUDIT",
      value: "4.3s TTI · Manual CSV",
      detail: "Disconnected Airtable sheets, 9-minute dispatcher reconciliation",
    },
    elevatedMetric: {
      label: "KEMTRID BUILD",
      value: "0.6s TTI · Supabase RLS",
      detail: "Role-gated Next.js + Postgres command deck, Stripe invoicing",
    },
    renderBefore: () => (
      <div className="h-full w-full bg-[#ECEEF2] text-[#222] p-4 sm:p-6 flex flex-col justify-between select-none overflow-hidden font-mono text-[10px]">
        <div className="bg-white border border-gray-300 px-3 py-2 flex justify-between items-center">
          <span className="font-bold">Ops_Master_Final_v9.csv</span>
          <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded">
            Sync Error (Row 418)
          </span>
        </div>

        <div className="bg-white border border-gray-300 overflow-hidden my-3">
          <div className="grid grid-cols-4 bg-gray-100 border-b border-gray-300 p-2 font-bold">
            <span>Unit_ID</span>
            <span>Region</span>
            <span>Status</span>
            <span>Invoice</span>
          </div>
          {[
            ["#4012", "Berlin-N", "Pending??", "Missing"],
            ["#4013", "Munich-S", "DELAY", "Manual PDF"],
            ["#4014", "Hamburg", "OK?", "Unpaid"],
          ].map((row) => (
            <div
              key={row[0]}
              className="grid grid-cols-4 border-b border-gray-200 p-2 text-gray-600"
            >
              <span>{row[0]}</span>
              <span>{row[1]}</span>
              <span>{row[2]}</span>
              <span>{row[3]}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-gray-500">
          <span>3 manual exports required before billing</span>
          <span className="bg-gray-300 px-2 py-1 rounded text-gray-800">
            Reload Sheet
          </span>
        </div>
      </div>
    ),
    renderAfter: () => (
      <div className="h-full w-full bg-[#08080A] text-[#F3F0E8] p-4 sm:p-6 flex flex-col justify-between select-none overflow-hidden border border-[#232429]">
        <div className="flex items-center justify-between border-b border-[#232429] pb-3 font-mono text-[10px]">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#6B9E78]" />
            <span className="tracking-[0.2em] text-[#F3F0E8]">
              VEKTOR // DISPATCH WORKSPACE
            </span>
          </div>
          <span className="border border-[#232429] bg-[#111215] px-2 py-0.5 text-[#8E8D8A]">
            ROLE: OPS_ADMIN
          </span>
        </div>

        <div className="my-3 border border-[#232429] bg-[#111215]">
          <div className="grid grid-cols-4 border-b border-[#232429] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E8D8A]">
            <span>UNIT</span>
            <span>CORRIDOR</span>
            <span>STATE</span>
            <span className="text-right">SETTLEMENT</span>
          </div>
          {[
            {
              id: "VK-4012",
              corridor: "BER-01",
              state: "DISPATCHED",
              amount: "€4,280",
              ok: true,
            },
            {
              id: "VK-4013",
              corridor: "MUC-04",
              state: "CLEARED",
              amount: "€6,910",
              ok: true,
            },
            {
              id: "VK-4014",
              corridor: "HAM-02",
              state: "SLA CHECK",
              amount: "€3,150",
              ok: false,
            },
          ].map((row) => (
            <div
              key={row.id}
              className="grid grid-cols-4 items-center border-b last:border-b-0 border-[#232429] px-3 py-2 font-mono text-[11px]"
            >
              <span className="text-[#F3F0E8]">{row.id}</span>
              <span className="text-[#8E8D8A]">{row.corridor}</span>
              <span
                className={
                  row.ok ? "text-[#6B9E78]" : "text-[#C8A464]"
                }
              >
                {row.state}
              </span>
              <span className="text-right text-[#F3F0E8] tabular-nums-strict">
                {row.amount}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-[#8E8D8A]">
          <span>POSTGRES RLS + STRIPE WEBHOOKS LIVE</span>
          <span className="text-[#C8A464]">24-DAY MVP SHIP</span>
        </div>
      </div>
    ),
  },
];
