"use client";

import React, { useState } from "react";
import { ShoppingBag, Sparkles, Truck, Check } from "lucide-react";

type Locale = "en" | "ar" | "fr";

const COPY: Record<
  Locale,
  {
    dir: "ltr" | "rtl";
    banner: string;
    heroTitle: string;
    heroTag: string;
    addLabel: string;
    addedLabel: string;
    items: { id: string; title: string; age: string; price: string; img: string }[];
  }
> = {
  en: {
    dir: "ltr",
    banner: "Fast Delivery Across Lebanon",
    heroTitle: "Curated Books & Educational Toys",
    heroTag: "Shop by Age · 0–13+ yrs",
    addLabel: "Add",
    addedLabel: "Added",
    items: [
      {
        id: "wooden",
        title: "Montessori Wood Set",
        age: "2–5 yrs",
        price: "$24",
        img: "/images/toytales/wooden_toys.jpeg",
      },
      {
        id: "books",
        title: "Interactive Flap Book",
        age: "1–3 yrs",
        price: "$14",
        img: "/images/toytales/interactive_books.jpeg",
      },
      {
        id: "stem",
        title: "Early STEM Builder",
        age: "5–7 yrs",
        price: "$32",
        img: "/images/toytales/educational_toys.jpeg",
      },
    ],
  },
  ar: {
    dir: "rtl",
    banner: "توصيل سريع إلى كافة المناطق اللبنانية",
    heroTitle: "كتب مختارة وألعاب تعليمية للأطفال",
    heroTag: "تسوّق حسب العمر · 0–13 سنة",
    addLabel: "أضف",
    addedLabel: "تم",
    items: [
      {
        id: "wooden",
        title: "مكعبات مونتيسوري خشبية",
        age: "2–5 سنوات",
        price: "$24",
        img: "/images/toytales/wooden_toys.jpeg",
      },
      {
        id: "books",
        title: "كتاب تفاعلي للأطفال",
        age: "1–3 سنوات",
        price: "$14",
        img: "/images/toytales/interactive_books.jpeg",
      },
      {
        id: "stem",
        title: "مجموعة ألعاب تعليمية",
        age: "5–7 سنوات",
        price: "$32",
        img: "/images/toytales/educational_toys.jpeg",
      },
    ],
  },
  fr: {
    dir: "ltr",
    banner: "Livraison Rapide Partout au Liban",
    heroTitle: "Livres & Jouets Éducatifs",
    heroTag: "Par Âge · 0–13+ ans",
    addLabel: "Ajouter",
    addedLabel: "Ajouté",
    items: [
      {
        id: "wooden",
        title: "Blocs en Bois Montessori",
        age: "2–5 ans",
        price: "$24",
        img: "/images/toytales/wooden_toys.jpeg",
      },
      {
        id: "books",
        title: "Livre Interactif à Rabats",
        age: "1–3 ans",
        price: "$14",
        img: "/images/toytales/interactive_books.jpeg",
      },
      {
        id: "stem",
        title: "Kit Éducatif STEM",
        age: "5–7 ans",
        price: "$32",
        img: "/images/toytales/educational_toys.jpeg",
      },
    ],
  },
};

export function ToyTalesPreview() {
  const [locale, setLocale] = useState<Locale>("en");
  const [bag, setBag] = useState<string[]>(["wooden"]);
  const content = COPY[locale];

  const toggleBag = (id: string) => {
    setBag((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
      {/* Browser Top Chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
          <span className="font-mono-tech ml-2 hidden text-[11px] text-[var(--text-muted)] sm:inline">
            toytaleslb.com/{locale}
          </span>
        </div>

        {/* Live Language Switcher */}
        <div
          className="flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] p-0.5"
          role="group"
          aria-label="Switch Toy Tales storefront language"
        >
          {(["en", "ar", "fr"] as Locale[]).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setLocale(lang)}
              className={`font-mono-tech cursor-pointer rounded px-2 py-0.5 text-[10px] font-semibold uppercase transition-colors ${
                locale === lang
                  ? "bg-amber-500 text-zinc-950"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Mini Storefront */}
      <div dir={content.dir} className="p-3.5 sm:p-4">
        {/* Announcement Strip */}
        <div className="mb-3 flex items-center justify-between gap-2 rounded-lg bg-amber-500/12 px-3 py-1.5 text-[11px] font-medium text-amber-500">
          <span className="inline-flex items-center gap-1.5 truncate">
            <Truck className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{content.banner}</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 font-mono-tech text-[10px]">
            <ShoppingBag className="h-3 w-3" />
            {bag.length}
          </span>
        </div>

        {/* Hero Banner */}
        <div className="relative mb-3 overflow-hidden rounded-xl border border-[var(--border)]">
          <img
            src="/images/toytales/homepage_hero.png"
            alt="Toy Tales storefront preview"
            className="h-32 w-full object-cover object-center sm:h-36"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/15" />
          <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <div className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium text-amber-200 backdrop-blur-sm">
                <Sparkles className="h-2.5 w-2.5" />
                {content.heroTag}
              </div>
              <p className="font-display truncate text-sm font-semibold text-white sm:text-base">
                {content.heroTitle}
              </p>
            </div>
            <img
              src="/images/toytales/toytaleslogo.png"
              alt="Toy Tales Logo"
              className="h-9 w-9 shrink-0 rounded-lg bg-white/95 object-contain p-1 shadow-md"
            />
          </div>
        </div>

        {/* Interactive Product Grid */}
        <div className="grid grid-cols-3 gap-2.5">
          {content.items.map((item) => {
            const inBag = bag.includes(item.id);
            return (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]"
              >
                <div className="relative h-16 w-full overflow-hidden bg-[var(--bg-subtle)] sm:h-20">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="font-mono-tech absolute top-1.5 left-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[9px] font-medium text-white backdrop-blur-sm">
                    {item.age}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-2">
                  <p className="line-clamp-1 text-[11px] font-medium text-[var(--text-primary)]">
                    {item.title}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-1">
                    <span className="font-mono-tech text-[11px] font-semibold text-[var(--text-primary)]">
                      {item.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleBag(item.id)}
                      className={`inline-flex cursor-pointer items-center gap-0.5 rounded px-1.5 py-0.5 text-[10px] font-medium transition-colors ${
                        inBag
                          ? "bg-emerald-500/15 text-emerald-500"
                          : "bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:bg-amber-500 hover:text-zinc-950"
                      }`}
                    >
                      {inBag && <Check className="h-2.5 w-2.5" />}
                      {inBag ? content.addedLabel : content.addLabel}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Micro Interactive Hint */}
      <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)]/70 px-3.5 py-1.5 text-[10px] text-[var(--text-muted)]">
        <span className="font-mono-tech">INTERACTIVE DEMO · Switch EN / AR / FR</span>
        <span className="font-mono-tech uppercase">RTL Ready</span>
      </div>
    </div>
  );
}
