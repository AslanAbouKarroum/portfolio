"use client";

import React, { useState } from "react";
import { ShieldCheck, Printer, RotateCcw, Plus, Minus, Database } from "lucide-react";

interface StockItem {
  id: string;
  sku: string;
  name: string;
  unitPrice: number;
  initialStock: number;
}

const INITIAL_ITEMS: StockItem[] = [
  { id: "oil", sku: "EK-104", name: "Olive Oil 5L Tin", unitPrice: 34.0, initialStock: 18 },
  { id: "rice", sku: "EK-209", name: "Basmati Rice 10kg", unitPrice: 16.5, initialStock: 42 },
  { id: "tea", sku: "EK-317", name: "Ceylon Tea Box", unitPrice: 6.25, initialStock: 65 },
];

export function ElafKurayshPreview() {
  const [cart, setCart] = useState<Record<string, number>>({ oil: 1, rice: 2 });
  const [discountPct, setDiscountPct] = useState<0 | 10>(0);
  const [showReceipt, setShowReceipt] = useState(false);

  const adjust = (id: string, delta: number) => {
    const item = INITIAL_ITEMS.find((i) => i.id === id);
    if (!item) return;
    setCart((prev) => {
      const next = Math.max(0, Math.min(item.initialStock, (prev[id] ?? 0) + delta));
      return { ...prev, [id]: next };
    });
  };

  const reset = () => {
    setCart({ oil: 1, rice: 2 });
    setDiscountPct(0);
    setShowReceipt(false);
  };

  const subtotal = INITIAL_ITEMS.reduce(
    (sum, item) => sum + (cart[item.id] ?? 0) * item.unitPrice,
    0
  );
  const discountAmt = subtotal * (discountPct / 100);
  const total = subtotal - discountAmt;

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
      {/* Desktop App Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="font-mono-tech rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-500">
            .EXE v1.9.3
          </span>
          <span className="text-xs font-medium text-[var(--text-primary)]">
            Elaf Kuraysh POS
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono-tech inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-500">
            <ShieldCheck className="h-3 w-3" />
            LICENSE ACTIVE
          </span>
        </div>
      </div>

      {/* Interactive POS Workspace */}
      <div className="p-3.5 sm:p-4">
        {/* Top Toolbar */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
            <Database className="h-3.5 w-3.5 text-emerald-500" />
            Embedded SQLite · Live Stock Deduction
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowReceipt((v) => !v)}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2 py-1 text-[10px] font-medium transition-colors ${
                showReceipt
                  ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-500"
                  : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Printer className="h-3 w-3" />
              {showReceipt ? "POS View" : "QR Receipt"}
            </button>
            <button
              type="button"
              onClick={reset}
              title="Reset demo"
              className="inline-flex cursor-pointer items-center rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          </div>
        </div>

        {!showReceipt ? (
          <>
            {/* Interactive Line Items */}
            <div className="space-y-2">
              {INITIAL_ITEMS.map((item) => {
                const qty = cart[item.id] ?? 0;
                const remaining = item.initialStock - qty;
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                          {item.sku}
                        </span>
                        <p className="truncate text-xs font-medium text-[var(--text-primary)]">
                          {item.name}
                        </p>
                      </div>
                      <p className="font-mono-tech mt-0.5 text-[10px] text-[var(--text-muted)]">
                        ${item.unitPrice.toFixed(2)} · Stock left:{" "}
                        <span className="text-emerald-500 font-semibold">
                          {remaining}
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => adjust(item.id, -1)}
                        disabled={qty === 0}
                        aria-label={`Remove ${item.name}`}
                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition hover:border-[var(--border-strong)] disabled:opacity-35"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="font-mono-tech w-5 text-center text-xs font-semibold text-[var(--text-primary)]">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjust(item.id, 1)}
                        aria-label={`Add ${item.name}`}
                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition hover:border-emerald-500/50 hover:text-emerald-500"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Totals & Discount Bar */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-[var(--text-secondary)]">
                  Discount:
                </span>
                <button
                  type="button"
                  onClick={() => setDiscountPct(discountPct === 0 ? 10 : 0)}
                  className={`font-mono-tech cursor-pointer rounded px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                    discountPct === 10
                      ? "bg-emerald-500 text-zinc-950"
                      : "border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                  }`}
                >
                  {discountPct === 10 ? "10% VIP ON" : "Apply 10%"}
                </button>
              </div>
              <div className="text-right">
                <span className="block text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Invoice Total
                </span>
                <span className="font-mono-tech text-base font-semibold text-[var(--text-primary)]">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>
          </>
        ) : (
          /* Thermal QR Receipt Preview */
          <div className="flex items-center justify-between gap-4 rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3.5">
            <div className="min-w-0 flex-1 space-y-1.5 font-mono-tech text-[11px]">
              <div className="flex items-center justify-between border-b border-dashed border-[var(--border)] pb-1">
                <span className="font-semibold text-[var(--text-primary)]">
                  ELAF KURAYSH #INV-4092
                </span>
                <span className="text-[10px] text-emerald-500">PAID</span>
              </div>
              {INITIAL_ITEMS.filter((i) => (cart[i.id] ?? 0) > 0).map((i) => (
                <div
                  key={i.id}
                  className="flex items-center justify-between text-[var(--text-secondary)]"
                >
                  <span className="truncate">
                    {cart[i.id]}× {i.name}
                  </span>
                  <span>${((cart[i.id] ?? 0) * i.unitPrice).toFixed(2)}</span>
                </div>
              ))}
              {discountPct > 0 && (
                <div className="flex items-center justify-between text-emerald-500">
                  <span>VIP Discount (10%)</span>
                  <span>-${discountAmt.toFixed(2)}</span>
                </div>
              )}
              <div className="flex items-center justify-between border-t border-dashed border-[var(--border)] pt-1.5 text-xs font-semibold text-[var(--text-primary)]">
                <span>TOTAL DUE</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Crisp Geometric Verification QR SVG */}
            <div className="flex shrink-0 flex-col items-center gap-1 rounded-lg bg-white p-2 text-zinc-950">
              <svg
                viewBox="0 0 21 21"
                className="h-16 w-16"
                fill="currentColor"
                aria-label="Receipt verification QR code"
              >
                <path d="M0 0h7v7H0V0zm1 1v5h5V1H1zm1 1h3v3H2V2zm12-2h7v7h-7V0zm1 1v5h5V1h-5zm1 1h3v3h-3V2zM0 14h7v7H0v-7zm1 1v5h5v-5H1zm1 1h3v3H2v-3zm7-14h2v2H9V2zm3 0h1v3h-1V2zM9 5h2v2H9V5zm0 3h3v1H9V8zm4 0h2v2h-2V8zm3 1h2v2h-2V9zm-7 2h2v2H9v-2zm3 1h3v2h-3v-2zm4 1h2v3h-2v-3zm3 0h2v2h-2v-2zM9 15h2v2H9v-2zm3 1h2v3h-2v-3zm3 2h3v2h-3v-2zm-6 1h2v2H9v-2zm9-3h3v1h-3v-1zm1 2h2v3h-2v-3z" />
              </svg>
              <span className="font-mono-tech text-[8px] font-semibold tracking-wider">
                VERIFIED
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Micro Interactive Hint */}
      <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)]/70 px-3.5 py-1.5 text-[10px] text-[var(--text-muted)]">
        <span className="font-mono-tech">INTERACTIVE DEMO · Adjust qty or inspect QR receipt</span>
        <span className="font-mono-tech uppercase">Offline-First</span>
      </div>
    </div>
  );
}
