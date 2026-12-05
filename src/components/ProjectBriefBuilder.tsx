"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  Copy,
  Mail,
  MessageCircle,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import {
  BRIEF_BUDGETS,
  BRIEF_SCOPES,
  BRIEF_TIMELINES,
  PROFILE,
  type ServiceScopeId,
} from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";

interface ProjectBriefBuilderProps {
  scope: ServiceScopeId;
  onScopeChange: (scope: ServiceScopeId) => void;
  note: string;
  onNoteChange: (note: string) => void;
}

export function ProjectBriefBuilder({
  scope,
  onScopeChange,
  note,
  onNoteChange,
}: ProjectBriefBuilderProps) {
  const [timeline, setTimeline] = useState<string>(BRIEF_TIMELINES[0]);
  const [budget, setBudget] = useState<string>(BRIEF_BUDGETS[1]);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const selectedScopeLabel =
    BRIEF_SCOPES.find((s) => s.id === scope)?.label ?? "Project";

  const formattedBrief = useMemo(() => {
    const lines = [
      `Hi ${PROFILE.shortName}, I want to build a project:`,
      `• Type: ${selectedScopeLabel}`,
      `• Timeline: ${timeline}`,
      `• Budget: ${budget}`,
    ];
    if (note.trim()) {
      lines.push(`• Details: ${note.trim()}`);
    }
    return lines.join("\n");
  }, [selectedScopeLabel, timeline, budget, note]);

  const whatsappHref = useMemo(() => {
    const encoded = encodeURIComponent(formattedBrief);
    if (PROFILE.whatsappNumber.trim()) {
      return `https://wa.me/${PROFILE.whatsappNumber.trim()}?text=${encoded}`;
    }
    return `https://wa.me/?text=${encoded}`;
  }, [formattedBrief]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`New Project Inquiry — ${selectedScopeLabel}`);
    const body = encodeURIComponent(formattedBrief);
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }, [selectedScopeLabel, formattedBrief]);

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section id="start" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            Start a Project
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            30-second project brief.
          </h2>
        </div>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="font-mono-tech inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          {copiedEmail ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span className="text-[var(--accent)]">Copied {PROFILE.email}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>{PROFILE.email}</span>
            </>
          )}
        </button>
      </div>

      <SpotlightCard className="p-5 sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Interactive Selector Controls */}
          <div className="space-y-6 lg:col-span-7">
            {/* 1. Scope */}
            <div>
              <label className="font-mono-tech block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                01 · What do you need?
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                {BRIEF_SCOPES.map((item) => {
                  const active = scope === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onScopeChange(item.id)}
                      className={`cursor-pointer rounded-xl border p-3 text-left transition ${
                        active
                          ? "border-[var(--accent-border)] bg-[var(--accent-soft)]"
                          : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                        {item.hint}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Timeline */}
            <div>
              <label className="font-mono-tech block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                02 · Timeline
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {BRIEF_TIMELINES.map((item) => {
                  const active = timeline === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTimeline(item)}
                      className={`cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-medium transition ${
                        active
                          ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                          : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Budget */}
            <div>
              <label className="font-mono-tech block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                03 · Budget range
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {BRIEF_BUDGETS.map((item) => {
                  const active = budget === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setBudget(item)}
                      className={`cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-medium transition ${
                        active
                          ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                          : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Optional 1-line detail */}
            <div>
              <label
                htmlFor="brief-note"
                className="font-mono-tech block text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
              >
                04 · One sentence about your project (optional)
              </label>
              <input
                id="brief-note"
                type="text"
                value={note}
                onChange={(e) => onNoteChange(e.target.value)}
                placeholder="e.g. Online store with Arabic/English & local delivery"
                className="mt-2.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
          </div>

          {/* Right: Live Formatted Message & Send Actions */}
          <div className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--accent)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  LIVE MESSAGE PREVIEW
                </span>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="font-mono-tech inline-flex cursor-pointer items-center gap-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  {copiedBrief ? (
                    <>
                      <Check className="h-3 w-3 text-[var(--accent)]" />
                      <span className="text-[var(--accent)]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="font-mono-tech mt-4 whitespace-pre-wrap rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-xs leading-relaxed text-[var(--text-primary)]">
                {formattedBrief}
              </pre>
            </div>

            <div className="mt-6 space-y-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={mailtoHref}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)]"
              >
                <Mail className="h-4 w-4" />
                <span>Send via Email</span>
              </a>

              <p className="text-center text-[11px] text-[var(--text-muted)]">
                Direct reply from {PROFILE.shortName} · No agencies, no middlemen.
              </p>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}
