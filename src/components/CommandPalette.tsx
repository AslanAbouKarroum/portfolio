"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  Github,
  MessageCircle,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS, type ServiceScopeId } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";
import { XIcon } from "@/components/XIcon";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onJumpToBrief: (scope: ServiceScopeId, note?: string) => void;
}

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onJumpToBrief,
}: CommandPaletteProps) {
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const actions = useMemo<CommandAction[]>(() => {
    const projectActions: CommandAction[] = PROJECTS.map((p) => ({
      id: `jump-${p.id}`,
      group: "Projects",
      label: p.name,
      hint: p.category,
      icon: <ArrowRight className="h-4 w-4 text-[var(--accent)]" />,
      run: () => {
        onClose();
        document
          .getElementById(`project-${p.id}`)
          ?.scrollIntoView({ behavior: "smooth" });
      },
    }));

    return [
      ...projectActions,
      {
        id: "start-store",
        group: "Start a Project",
        label: "Build an Online Store",
        hint: "Pre-fill brief",
        icon: <Sparkles className="h-4 w-4 text-amber-400" />,
        run: () => {
          onClose();
          onJumpToBrief("ecommerce");
        },
      },
      {
        id: "start-business",
        group: "Start a Project",
        label: "Build a Business / POS System",
        hint: "Pre-fill brief",
        icon: <Sparkles className="h-4 w-4 text-emerald-400" />,
        run: () => {
          onClose();
          onJumpToBrief("business-system");
        },
      },
      {
        id: "start-app",
        group: "Start a Project",
        label: "Build a Custom Web App",
        hint: "Pre-fill brief",
        icon: <Sparkles className="h-4 w-4 text-sky-400" />,
        run: () => {
          onClose();
          onJumpToBrief("custom-web-app");
        },
      },
      {
        id: "open-whatsapp",
        group: "Quick Actions",
        label: `Message on WhatsApp (${PROFILE.whatsappDisplay})`,
        hint: "WhatsApp",
        icon: <MessageCircle className="h-4 w-4 text-emerald-500" />,
        run: () => {
          window.open(
            `https://wa.me/${PROFILE.whatsappNumber}`,
            "_blank",
            "noopener,noreferrer"
          );
          onClose();
        },
      },
      {
        id: "copy-email",
        group: "Quick Actions",
        label: copied ? "Email Copied!" : `Copy ${PROFILE.email}`,
        hint: "Clipboard",
        icon: copied ? (
          <Check className="h-4 w-4 text-[var(--accent)]" />
        ) : (
          <Copy className="h-4 w-4 text-[var(--text-secondary)]" />
        ),
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            onClose();
          }, 700);
        },
      },
      {
        id: "toggle-theme",
        group: "Quick Actions",
        label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Theme`,
        hint: "Appearance",
        icon:
          theme === "dark" ? (
            <Sun className="h-4 w-4 text-[var(--text-secondary)]" />
          ) : (
            <Moon className="h-4 w-4 text-[var(--text-secondary)]" />
          ),
        run: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: "open-x",
        group: "Quick Actions",
        label: `Open X (${PROFILE.xHandle})`,
        hint: "External",
        icon: <XIcon className="h-3.5 w-3.5 text-[var(--text-secondary)]" />,
        run: () => {
          window.open(PROFILE.xUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "open-github",
        group: "Quick Actions",
        label: `Open GitHub (@${PROFILE.githubUsername})`,
        hint: "External",
        icon: <Github className="h-4 w-4 text-[var(--text-secondary)]" />,
        run: () => {
          window.open(PROFILE.githubUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];
  }, [copied, onClose, onJumpToBrief, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-24 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--text-muted)]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a project, start a brief, copy email..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command menu"
                className="cursor-pointer rounded-md p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Action List */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-xs text-[var(--text-muted)]">
                  No matching commands.
                </p>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={item.run}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                      idx === activeIndex
                        ? "bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {item.icon}
                      <span className="text-sm font-medium">{item.label}</span>
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {item.hint}
                    </span>
                  </button>
                ))
              )}
            </div>

            {/* Footer Key Hints */}
            <div className="font-mono-tech flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)]/70 px-4 py-2 text-[10px] text-[var(--text-muted)]">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
