"use client";

import React from "react";
import { Command, Moon, Sun, ArrowUpRight } from "lucide-react";
import { Monogram } from "@/components/Monogram";
import { useTheme } from "@/components/ThemeProvider";
import { PROFILE } from "@/data/portfolio";

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg-glass)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[var(--text-primary)]"
        >
          <Monogram className="h-8 w-8 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-tight">
              {PROFILE.shortName}
            </span>
            <span className="font-mono-tech mt-0.5 text-[10px] text-[var(--text-muted)]">
              Freelance Dev
            </span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm text-[var(--text-secondary)] md:flex"
        >
          <a
            href="#work"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            Work
          </a>
          <a
            href="#services"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            What I Build
          </a>
          <a
            href="#start"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            Start a Project
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command menu"
            className="font-mono-tech hidden cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:inline-flex"
          >
            <Command className="h-3 w-3" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <a
            href="#start"
            className="inline-flex items-center gap-1 rounded-lg bg-[var(--btn-primary-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--btn-primary-text)] transition hover:bg-[var(--btn-primary-hover)]"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
