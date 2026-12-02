import { useId } from "react";

import { cn } from "@/lib/utils";

type LogoMarkProps = {
  className?: string;
  animated?: boolean;
};

export function LogoMark({ className, animated = false }: LogoMarkProps) {
  const gradientId = `omphix-ring-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-label="Omphix Digital mark"
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient id={gradientId} x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6E2BFF" />
          <stop offset="1" stopColor="#00B8FF" />
        </linearGradient>
      </defs>
      <g className={animated ? "animate-orbit" : undefined} style={{ transformOrigin: "24px 24px" }}>
        <path
          d="M35.3 35.3A16 16 0 1 1 35.3 12.7"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="4.6"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M24 15.2L31 24L24 32.8L17 24Z"
        fill="none"
        stroke="#00B8FF"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <circle cx="40.2" cy="24" r="2.5" fill="#00B8FF" />
    </svg>
  );
}

type LogoProps = {
  className?: string;
  tone?: "light" | "dark";
  href?: string;
  onClick?: () => void;
};

export function Logo({ className, tone = "light", href = "#top", onClick }: LogoProps) {
  const wordColor = tone === "light" ? "text-white" : "text-ink";
  const suffixColor = tone === "light" ? "text-white/55" : "text-slate-soft";

  return (
    <a
      href={href}
      onClick={onClick}
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="Omphix Digital — back to top"
    >
      <span className="relative inline-flex">
        <LogoMark className="h-9 w-9 transition-transform duration-500 group-hover:rotate-[18deg]" />
        <span className="absolute inset-0 -z-10 rounded-full bg-violet/30 blur-lg opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </span>
      <span
        className={cn(
          "font-display text-[1.32rem] font-semibold leading-none tracking-tight",
          wordColor
        )}
      >
        omphix<span className={cn("ml-1 font-normal", suffixColor)}>digital</span>
      </span>
    </a>
  );
}
