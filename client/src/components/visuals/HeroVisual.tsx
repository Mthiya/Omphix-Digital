import { motion, useReducedMotion } from "framer-motion";
import { Activity, ShieldCheck, Waypoints } from "lucide-react";
import { useId } from "react";

import { LogoMark } from "@/components/brand/Logo";

const NODES = [
  { cx: 408, cy: 70, r: 6.5, fill: "#00B8FF", delay: "0s" },
  { cx: 472, cy: 378, r: 5.5, fill: "#6E2BFF", delay: "1.4s" },
  { cx: 92, cy: 402, r: 6, fill: "#00B8FF", delay: "2.2s" },
  { cx: 146, cy: 152, r: 5, fill: "#6E2BFF", delay: "0.8s" },
];

const CHIPS = [
  {
    icon: Activity,
    title: "All systems monitored",
    detail: "Proactive, around the clock",
    position: "-left-3 top-14 sm:-left-8",
    delay: 0,
  },
  {
    icon: ShieldCheck,
    title: "SLA-backed response",
    detail: "Clear commitments, no guesswork",
    position: "hidden top-[42%] -right-2 sm:block sm:-right-6",
    delay: 1.6,
  },
  {
    icon: Waypoints,
    title: "Secure by design",
    detail: "Identity-first, least privilege",
    position: "bottom-10 -left-2 sm:-left-6",
    delay: 0.9,
  },
];

export function HeroVisual() {
  const prefersReducedMotion = useReducedMotion();
  const gradientId = `hero-ring-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const glowId = `hero-glow-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="relative aspect-square">
        <svg
          viewBox="0 0 560 560"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradientId} x1="120" y1="100" x2="440" y2="460" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6E2BFF" />
              <stop offset="1" stopColor="#00B8FF" />
            </linearGradient>
            <radialGradient id={glowId}>
              <stop stopColor="#5B1BFF" stopOpacity="0.35" />
              <stop offset="1" stopColor="#5B1BFF" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="280" cy="280" r="230" fill={`url(#${glowId})`} />

          <circle cx="280" cy="280" r="252" fill="none" stroke="rgba(255,255,255,0.08)" strokeDasharray="1 9" />
          <circle cx="280" cy="280" r="150" fill="none" stroke="rgba(255,255,255,0.07)" />

          <g className="animate-orbit" style={{ transformOrigin: "280px 280px" }}>
            <circle
              cx="280"
              cy="280"
              r="204"
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeOpacity="0.5"
              strokeWidth="1.5"
              strokeDasharray="5 12"
            />
          </g>

          <g className="animate-orbit-reverse" style={{ transformOrigin: "280px 280px" }}>
            <circle
              cx="280"
              cy="280"
              r="118"
              fill="none"
              stroke="rgba(0,184,255,0.35)"
              strokeWidth="1"
              strokeDasharray="2 8"
            />
          </g>

          {NODES.map(node => (
            <g key={`${node.cx}-${node.cy}`}>
              <line
                x1="280"
                y1="280"
                x2={node.cx}
                y2={node.cy}
                stroke="rgba(255,255,255,0.13)"
                strokeWidth="1"
                className="animate-dash-flow"
              />
              <circle
                cx={node.cx}
                cy={node.cy}
                r={node.r}
                fill={node.fill}
                className="animate-pulse-soft"
                style={{ animationDelay: node.delay }}
              />
              <circle cx={node.cx} cy={node.cy} r={node.r + 7} fill="none" stroke={node.fill} strokeOpacity="0.18" />
            </g>
          ))}

          <circle cx="280" cy="280" r="86" fill="none" stroke="rgba(255,255,255,0.1)" />
        </svg>

        {/* Central core tile */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative flex h-[168px] w-[168px] flex-col items-center justify-center rounded-[2.4rem] border border-white/12 bg-ink shadow-[0_30px_80px_-20px_rgba(5,11,36,0.9)]">
            <div className="absolute inset-0 rounded-[2.4rem] bg-gradient-to-br from-violet/15 via-transparent to-cyan/10" />
            <LogoMark className="relative h-[74px] w-[74px]" animated />
            <div className="relative mt-3 inline-flex items-center gap-1.5 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-white/65">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan" />
              </span>
              Always on
            </div>
          </div>
        </div>

        {CHIPS.map(chip => {
          const Icon = chip.icon;
          return (
            <motion.div
              key={chip.title}
              className={`absolute ${chip.position}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 + chip.delay * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="flex items-center gap-2.5 rounded-2xl border border-white/12 bg-white/[0.06] px-3.5 py-2.5 shadow-[0_20px_50px_-20px_rgba(5,11,36,0.8)] backdrop-blur-md sm:gap-3 sm:px-4 sm:py-3"
                style={
                  prefersReducedMotion
                    ? undefined
                    : { animation: `omphix-float 7s ease-in-out ${chip.delay}s infinite` }
                }
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-white/[0.07] text-cyan sm:h-8 sm:w-8">
                  <Icon className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <span>
                  <span className="block text-[0.72rem] font-medium leading-tight text-white sm:text-[0.8rem]">{chip.title}</span>
                  <span className="hidden text-[0.66rem] leading-tight text-white/60 sm:block">{chip.detail}</span>
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
