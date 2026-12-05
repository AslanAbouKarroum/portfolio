"use client";

import React, { useState } from "react";
import { ArrowRightLeft, Droplets, RotateCcw, HardDriveDownload } from "lucide-react";

const EXCHANGE_RATE = 89500;
const SELL_PRICE_USD = 1.6;
const BATCH_1_INIT = 14;
const BATCH_1_COST = 0.85;
const BATCH_2_INIT = 40;
const BATCH_2_COST = 0.92;

export function WaterStationPreview() {
  const [currency, setCurrency] = useState<"USD" | "LBP">("USD");
  const [soldUnits, setSoldUnits] = useState<number>(8);

  const b1Used = Math.min(soldUnits, BATCH_1_INIT);
  const b2Used = Math.max(0, Math.min(soldUnits - BATCH_1_INIT, BATCH_2_INIT));
  const b1Left = BATCH_1_INIT - b1Used;
  const b2Left = BATCH_2_INIT - b2Used;

  // Exact integer-cents precision (mirroring decimal.js zero-drift logic)
  const revenueUsd = Number((soldUnits * SELL_PRICE_USD).toFixed(2));
  const cogsUsd = Number(
    (b1Used * BATCH_1_COST + b2Used * BATCH_2_COST).toFixed(2)
  );
  const netProfitUsd = Number((revenueUsd - cogsUsd).toFixed(2));

  const formatMoney = (usd: number) => {
    if (currency === "USD") {
      return `$${usd.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    }
    const lbp = Math.round(usd * EXCHANGE_RATE);
    return `${lbp.toLocaleString("en-US")} LBP`;
  };

  const simulateSale = () => {
    setSoldUnits((prev) => Math.min(BATCH_1_INIT + BATCH_2_INIT, prev + 10));
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
      {/* Header Bar with Live Currency Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <Droplets className="h-3.5 w-3.5 text-sky-400" />
          <span className="text-xs font-medium text-[var(--text-primary)]">
            FIFO & Dual-Currency Ledger
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono-tech hidden text-[10px] text-[var(--text-muted)] sm:inline">
            1 USD = {EXCHANGE_RATE.toLocaleString()} LBP
          </span>
          <div className="flex items-center rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] p-0.5">
            {(["USD", "LBP"] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setCurrency(curr)}
                className={`font-mono-tech cursor-pointer rounded px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                  currency === curr
                    ? "bg-sky-500 text-zinc-950"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive FIFO Engine Body */}
      <div className="p-3.5 sm:p-4">
        {/* FIFO Batches */}
        <div className="mb-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] font-semibold text-sky-400">
                BATCH #01 (OLDEST)
              </span>
              <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                {formatMoney(BATCH_1_COST)}/u
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
              <div
                className="h-full rounded-full bg-sky-400 transition-all duration-300"
                style={{ width: `${(b1Left / BATCH_1_INIT) * 100}%` }}
              />
            </div>
            <div className="font-mono-tech mt-1.5 flex items-center justify-between text-[10px] text-[var(--text-secondary)]">
              <span>{b1Left === 0 ? "Depleted → Rolled over" : `${b1Left} / ${BATCH_1_INIT} left`}</span>
              <span>Used: {b1Used}</span>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] font-semibold text-[var(--text-secondary)]">
                BATCH #02 (NEXT)
              </span>
              <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                {formatMoney(BATCH_2_COST)}/u
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${(b2Left / BATCH_2_INIT) * 100}%` }}
              />
            </div>
            <div className="font-mono-tech mt-1.5 flex items-center justify-between text-[10px] text-[var(--text-secondary)]">
              <span>{b2Left} / {BATCH_2_INIT} left</span>
              <span>Used: {b2Used}</span>
            </div>
          </div>
        </div>

        {/* Exact Financial Telemetry */}
        <div className="grid grid-cols-3 gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-2.5">
          <div>
            <span className="block text-[10px] text-[var(--text-muted)]">
              Revenue ({soldUnits}u)
            </span>
            <span className="font-mono-tech text-xs font-semibold text-[var(--text-primary)]">
              {formatMoney(revenueUsd)}
            </span>
          </div>
          <div>
            <span className="block text-[10px] text-[var(--text-muted)]">
              FIFO COGS
            </span>
            <span className="font-mono-tech text-xs font-semibold text-[var(--text-secondary)]">
              {formatMoney(cogsUsd)}
            </span>
          </div>
          <div>
            <span className="block text-[10px] text-[var(--text-muted)]">
              Exact Profit
            </span>
            <span className="font-mono-tech text-xs font-semibold text-emerald-500">
              {formatMoney(netProfitUsd)}
            </span>
          </div>
        </div>

        {/* Action Strip */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={simulateSale}
              disabled={soldUnits >= BATCH_1_INIT + BATCH_2_INIT}
              className="font-mono-tech inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-sky-500 px-2.5 py-1 text-[11px] font-semibold text-zinc-950 transition hover:bg-sky-400 disabled:opacity-40"
            >
              <ArrowRightLeft className="h-3 w-3" />
              Sell +10 × 20L
            </button>
            <button
              type="button"
              onClick={() => setSoldUnits(8)}
              title="Reset FIFO batches"
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-1 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
          <span className="font-mono-tech inline-flex items-center gap-1 text-[10px] text-[var(--text-muted)]">
            <HardDriveDownload className="h-3 w-3 text-sky-400" />
            VACUUM Backup Ready
          </span>
        </div>
      </div>

      {/* Micro Interactive Hint */}
      <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)]/70 px-3.5 py-1.5 text-[10px] text-[var(--text-muted)]">
        <span className="font-mono-tech">INTERACTIVE DEMO · Toggle USD/LBP or sell bottles</span>
        <span className="font-mono-tech uppercase">decimal.js</span>
      </div>
    </div>
  );
}
