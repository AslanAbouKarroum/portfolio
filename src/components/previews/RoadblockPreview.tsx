"use client";

import React, { useState } from "react";
import { Bot, Check, Flame, RotateCcw, Trophy, X } from "lucide-react";

type Locale = "en" | "ar";

interface RoadOption {
  id: string;
  nameEn: string;
  nameAr: string;
  regionEn: string;
  regionAr: string;
  multiplier: number;
  actuallyClosed: boolean;
}

const ROADS: RoadOption[] = [
  {
    id: "ring",
    nameEn: "Ring Bridge",
    nameAr: "جسر الرينغ",
    regionEn: "Beirut",
    regionAr: "بيروت",
    multiplier: 1.5,
    actuallyClosed: true,
  },
  {
    id: "jal",
    nameEn: "Jal el Dib Highway",
    nameAr: "أوتوستراد جل الديب",
    regionEn: "Mount Lebanon",
    regionAr: "جبل لبنان",
    multiplier: 1,
    actuallyClosed: true,
  },
  {
    id: "khaldeh",
    nameEn: "Khaldeh Highway",
    nameAr: "أوتوستراد خلدة",
    regionEn: "Mount Lebanon",
    regionAr: "جبل لبنان",
    multiplier: 2,
    actuallyClosed: false,
  },
  {
    id: "chekka",
    nameEn: "Chekka Tunnel",
    nameAr: "نفق شكا",
    regionEn: "North",
    regionAr: "الشمال",
    multiplier: 3,
    actuallyClosed: true,
  },
];

export function RoadblockPreview() {
  const [locale, setLocale] = useState<Locale>("en");
  const [picks, setPicks] = useState<string[]>(["ring", "jal"]);
  const [settled, setSettled] = useState(false);

  const isAr = locale === "ar";

  const togglePick = (id: string) => {
    if (settled) setSettled(false);
    setPicks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const reset = () => {
    setPicks(["ring", "jal"]);
    setSettled(false);
  };

  // Authentic Option C scoring from Fantasy Roadblock
  const hits = ROADS.filter((r) => picks.includes(r.id) && r.actuallyClosed);
  const misses = ROADS.filter((r) => picks.includes(r.id) && !r.actuallyClosed);
  const hitPoints = hits.reduce((sum, r) => sum + Math.round(50 * r.multiplier), 0);
  const missPenalty = misses.length * 25;
  const cleanSheetBonus = hits.length >= 2 && misses.length === 0 ? 40 : 0;
  const hatTrickBonus = hits.length >= 3 ? 50 : 0;
  const totalScore = hitPoints - missPenalty + cleanSheetBonus + hatTrickBonus;

  const potentialPoints = ROADS.filter((r) => picks.includes(r.id)).reduce(
    (sum, r) => sum + Math.round(50 * r.multiplier),
    0
  );

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="font-mono-tech inline-flex items-center gap-1 rounded-full border border-rose-500/35 bg-rose-500/12 px-2 py-0.5 text-[10px] font-semibold text-rose-400">
            <Bot className="h-3 w-3" />
            AI BOT LIVE
          </span>
          <span className="font-mono-tech hidden text-[11px] text-[var(--text-muted)] sm:inline">
            fantasyroadblock.vercel.app
          </span>
        </div>

        {/* Live EN / AR Switcher */}
        <div
          className="flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] p-0.5"
          role="group"
          aria-label="Switch Fantasy Roadblock language"
        >
          {(["en", "ar"] as Locale[]).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setLocale(lang)}
              className={`font-mono-tech cursor-pointer rounded px-2 py-0.5 text-[10px] font-semibold uppercase transition-colors ${
                locale === lang
                  ? "bg-rose-500 text-white"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Prediction Board */}
      <div dir={isAr ? "rtl" : "ltr"} className="p-3.5 sm:p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-[var(--text-primary)]">
            {isAr ? "توقّع الطرقات المقطوعة غداً" : "Predict Tomorrow's Road Closures"}
          </p>
          <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
            {picks.length} {isAr ? "اختيارات" : "picks"} ·{" "}
            {isAr ? "تغلق 11:59 م" : "Locks 11:59 PM"}
          </span>
        </div>

        {/* Road Cards */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {ROADS.map((road) => {
            const picked = picks.includes(road.id);
            const isHit = settled && picked && road.actuallyClosed;
            const isMiss = settled && picked && !road.actuallyClosed;

            return (
              <button
                key={road.id}
                type="button"
                onClick={() => togglePick(road.id)}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-start transition ${
                  isHit
                    ? "border-emerald-500/50 bg-emerald-500/12"
                    : isMiss
                      ? "border-rose-500/50 bg-rose-500/12"
                      : picked
                        ? "border-rose-500/45 bg-rose-500/10"
                        : "border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                    {isAr ? road.nameAr : road.nameEn}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">
                    {isAr ? road.regionAr : road.regionEn}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <span
                    className={`font-mono-tech rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                      road.multiplier >= 2
                        ? "bg-amber-500/15 text-amber-400"
                        : "bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {road.multiplier}×
                  </span>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${
                      isHit
                        ? "border-emerald-500 bg-emerald-500 text-zinc-950"
                        : isMiss
                          ? "border-rose-500 bg-rose-500 text-white"
                          : picked
                            ? "border-rose-500 bg-rose-500 text-white"
                            : "border-[var(--border-strong)] text-transparent"
                    }`}
                  >
                    {isMiss ? (
                      <X className="h-3 w-3" />
                    ) : (
                      <Check className="h-3 w-3" />
                    )}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Settlement & Score Strip */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2.5">
          <div className="flex items-center gap-2">
            {settled ? (
              <Trophy className="h-4 w-4 text-emerald-500" />
            ) : (
              <Flame className="h-4 w-4 text-rose-400" />
            )}
            <div>
              <span className="block text-[10px] text-[var(--text-muted)]">
                {settled
                  ? isAr
                    ? `نتيجة الجولة${cleanSheetBonus > 0 ? " (+40 نظيفة)" : ""}`
                    : `Settled Score${cleanSheetBonus > 0 ? " (+40 Clean Sheet)" : ""}`
                  : isAr
                    ? "النقاط المحتملة (خيار C)"
                    : "Potential Base Score"}
              </span>
              <span
                className={`font-mono-tech text-sm font-semibold ${
                  settled
                    ? totalScore >= 0
                      ? "text-emerald-500"
                      : "text-rose-400"
                    : "text-[var(--text-primary)]"
                }`}
              >
                {settled
                  ? `${totalScore >= 0 ? "+" : ""}${totalScore} pts`
                  : `+${potentialPoints} pts`}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSettled((s) => !s)}
              disabled={picks.length === 0}
              className="font-mono-tech cursor-pointer rounded-md bg-rose-500 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-rose-400 disabled:opacity-40"
            >
              {settled
                ? isAr
                  ? "تعديل التوقع"
                  : "Edit Picks"
                : isAr
                  ? "احسب النتيجة"
                  : "Settle Day"}
            </button>
            <button
              type="button"
              onClick={reset}
              title="Reset picks"
              className="inline-flex cursor-pointer items-center rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Micro Interactive Hint */}
      <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)]/70 px-3.5 py-1.5 text-[10px] text-[var(--text-muted)]">
        <span className="font-mono-tech">
          INTERACTIVE DEMO · Pick roads, switch EN/AR, or settle score
        </span>
        <span className="font-mono-tech uppercase">Asia/Beirut</span>
      </div>
    </div>
  );
}
