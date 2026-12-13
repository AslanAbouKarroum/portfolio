"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  MapPin,
  MessageCircle,
} from "lucide-react";
import {
  DELIVERABLES,
  PROFILE,
  PROJECTS,
  type ServiceScopeId,
} from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Monogram } from "@/components/Monogram";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { ProjectBriefBuilder } from "@/components/ProjectBriefBuilder";
import { CommandPalette } from "@/components/CommandPalette";
import { XIcon } from "@/components/XIcon";

export function PortfolioClient() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [briefScope, setBriefScope] = useState<ServiceScopeId>("ecommerce");
  const [briefNote, setBriefNote] = useState("");
  const [avatarSrc, setAvatarSrc] = useState<string>(PROFILE.avatarLocal);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const jumpToBrief = useCallback((scope: ServiceScopeId, note?: string) => {
    setBriefScope(scope);
    if (typeof note === "string") {
      setBriefNote(note);
    }
    document.getElementById("start")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div id="top" className="relative min-h-screen bg-studio-grid">
      {/* Subtle Top Studio Ambient Light */}
      <div
        className="studio-ambient pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      />

      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* ================= HERO ================= */}
        <section className="pt-14 pb-16 sm:pt-24 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-4xl"
          >
            {/* Identity Strip: GitHub Avatar + Live Availability */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="relative">
                <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-1 shadow-lg">
                  <img
                    src={avatarSrc}
                    alt={PROFILE.name}
                    width={64}
                    height={64}
                    onError={() => {
                      if (avatarSrc !== PROFILE.avatarFallback) {
                        setAvatarSrc(PROFILE.avatarFallback);
                      }
                    }}
                    className="h-14 w-14 rounded-xl object-cover sm:h-16 sm:w-16"
                  />
                </div>
                {PROFILE.availability.active && (
                  <span
                    className="absolute -right-1 -bottom-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--bg)] bg-emerald-500"
                    title={PROFILE.availability.label}
                  >
                    <span className="h-2 w-2 animate-ping rounded-full bg-emerald-300 opacity-75" />
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {PROFILE.name}
                  </span>
                  <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-bright)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    {PROFILE.availability.label}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{PROFILE.location}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={PROFILE.xUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition hover:text-[var(--text-primary)]"
                  >
                    <XIcon className="h-3 w-3" />
                    <span>{PROFILE.xHandle}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Blunt Client-Facing Headline */}
            <h1 className="font-display mt-8 text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-6xl sm:leading-[1.05]">
              {PROFILE.heroHeadline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {PROFILE.heroSubline}
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#start"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--btn-primary-bg)] px-5 py-3 text-sm font-semibold text-[var(--btn-primary-text)] transition hover:bg-[var(--btn-primary-hover)]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)]"
              >
                <span>See Work ({PROJECTS.length})</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="font-mono-tech inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-xs text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span className="text-[var(--accent)]">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Compact Proof Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mt-14 grid grid-cols-1 gap-3 border-t border-[var(--border)] pt-8 sm:grid-cols-3 sm:gap-6"
          >
            {PROFILE.stats.map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-3">
                <span className="font-mono-tech text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {stat.value}
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </section>

        {/* ================= SELECTED WORK (ONLY 3 PROJECTS) ================= */}
        <div className="border-t border-[var(--border)]">
          <ProjectShowcase onSelectProjectInquiry={jumpToBrief} />
        </div>

        {/* ================= WHAT I BUILD (OUTCOMES, NOT RESUME) ================= */}
        <section
          id="services"
          className="scroll-mt-24 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                What I Build
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Built to run your business.
              </h2>
            </div>
            <p className="text-sm text-[var(--text-muted)]">
              Click any deliverable to scope yours.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {DELIVERABLES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpToBrief(item.id)}
                className="group cursor-pointer text-left"
              >
                <SpotlightCard className="flex h-full flex-col justify-between p-6 transition-transform duration-200 group-hover:-translate-y-0.5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-semibold text-[var(--accent)]">
                        {item.number}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]" />
                    </div>
                    <h3 className="font-display mt-4 text-xl font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.line}
                    </p>
                  </div>

                  <p className="font-mono-tech mt-6 border-t border-[var(--border)] pt-3.5 text-[11px] text-[var(--text-muted)]">
                    {item.proof}
                  </p>
                </SpotlightCard>
              </button>
            ))}
          </div>
        </section>

        {/* ================= 30s PROJECT BRIEF ================= */}
        <div className="border-t border-[var(--border)]">
          <ProjectBriefBuilder
            scope={briefScope}
            onScopeChange={setBriefScope}
            note={briefNote}
            onNoteChange={setBriefNote}
          />
        </div>
      </main>

      {/* ================= MINIMAL FOOTER ================= */}
      <footer className="relative z-10 border-t border-[var(--border)] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-3">
            <Monogram className="h-7 w-7" />
            <span className="text-xs text-[var(--text-muted)]">
              © {new Date().getFullYear()} {PROFILE.name}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)]">
            <a
              href={`https://wa.me/${PROFILE.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-500 transition hover:text-emerald-400"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-mono-tech transition hover:text-[var(--text-primary)]"
            >
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[var(--text-primary)]"
            >
              <XIcon className="h-3 w-3" />
              <span>{PROFILE.xHandle}</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[var(--text-primary)]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="font-mono-tech hidden cursor-pointer rounded border border-[var(--border)] px-2 py-0.5 text-[10px] text-[var(--text-muted)] transition hover:text-[var(--text-primary)] sm:inline"
            >
              ⌘K
            </button>
          </div>
        </div>
      </footer>

      {/* ================= COMMAND PALETTE ================= */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onJumpToBrief={jumpToBrief}
      />
    </div>
  );
}
