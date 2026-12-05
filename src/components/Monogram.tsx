import React from "react";

interface MonogramProps {
  className?: string;
}

/**
 * Custom architectural AK monogram mark — crisp geometry, scales cleanly to any size.
 */
export function Monogram({ className = "h-8 w-8" }: MonogramProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className="h-5 w-5"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Architectural A */}
        <path
          d="M5.5 23.5L11.2 8.5H13.4L16.8 18.2"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="square"
        />
        <path
          d="M8.1 18.5H14.2"
          stroke="var(--accent)"
          strokeWidth="2.1"
          strokeLinecap="square"
        />
        {/* Architectural K */}
        <path
          d="M19.2 8.5V23.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="square"
        />
        <path
          d="M26.5 8.5L19.8 16L26.8 23.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
    </span>
  );
}
