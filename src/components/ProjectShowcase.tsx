"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, MessageSquare } from "lucide-react";
import { PROJECTS, type ProjectItem, type ServiceScopeId } from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ToyTalesPreview } from "@/components/previews/ToyTalesPreview";
import { ElafKurayshPreview } from "@/components/previews/ElafKurayshPreview";
import { WaterStationPreview } from "@/components/previews/WaterStationPreview";
import { RoadblockPreview } from "@/components/previews/RoadblockPreview";

interface ProjectShowcaseProps {
  onSelectProjectInquiry: (scope: ServiceScopeId, note: string) => void;
}

function renderPreview(project: ProjectItem) {
  switch (project.id) {
    case "toy-tales":
      return <ToyTalesPreview />;
    case "elaf-kuraysh":
      return <ElafKurayshPreview />;
    case "water-station":
      return <WaterStationPreview />;
    case "fantasy-roadblock":
      return <RoadblockPreview />;
  }
}

export function ProjectShowcase({
  onSelectProjectInquiry,
}: ProjectShowcaseProps) {
  return (
    <section id="work" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            Selected Work
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Four shipped products.
          </h2>
        </div>
        <p className="font-mono-tech text-xs text-[var(--text-muted)]">
          Click inside each preview to test live interactions.
        </p>
      </div>

      <div className="space-y-8">
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.id}
            id={`project-${project.id}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
          >
            <SpotlightCard
              glowColor={`${project.accentHex}24`}
              className="overflow-hidden p-5 sm:p-7"
            >
              <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
                {/* Left Column: Direct Proof (5 cols) */}
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono-tech text-xs font-semibold text-[var(--text-muted)]">
                        {project.index}
                      </span>
                      <span className="h-1 w-1 rounded-full bg-[var(--border-strong)]" />
                      <span className="font-mono-tech text-xs text-[var(--text-secondary)]">
                        {project.category}
                      </span>
                      <span
                        className="font-mono-tech ml-auto rounded-full border px-2.5 py-0.5 text-[10px] font-medium"
                        style={{
                          borderColor: `${project.accentHex}45`,
                          backgroundColor: `${project.accentHex}14`,
                          color: project.accentHex,
                        }}
                      >
                        {project.status}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                      {project.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                      {project.tagline}
                    </p>

                    {/* Tight 4-bullet proof list */}
                    <ul className="mt-5 space-y-2">
                      {project.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: project.accentHex }}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Compact Stack Chips */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Direct CTAs */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-primary-text)] transition hover:bg-[var(--btn-primary-hover)]"
                      >
                        <span>{project.ctaLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onSelectProjectInquiry(
                            project.scopePreset,
                            `I'd like a live demo of ${project.name} / something similar.`
                          )
                        }
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-primary-text)] transition hover:bg-[var(--btn-primary-hover)]"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        <span>{project.ctaLabel}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        onSelectProjectInquiry(
                          project.scopePreset,
                          `I need a project similar to ${project.name}.`
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                    >
                      <span>Build Similar</span>
                    </button>
                  </div>
                </div>

                {/* Right Column: Live Interactive Stage (7 cols) */}
                <div className="lg:col-span-7">{renderPreview(project)}</div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
