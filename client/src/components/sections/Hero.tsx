import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, ShieldCheck } from "lucide-react";

import { HeroVisual } from "@/components/visuals/HeroVisual";

const TRUST_POINTS = [
  "24/7 monitoring & response",
  "SLA-backed service commitments",
  "Security operations built in",
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="top" className="on-dark relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
        aria-hidden="true"
      />

      <div className="container relative grid items-center gap-16 pb-16 pt-32 sm:pt-36 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10 lg:pb-24 lg:pt-44">
        <div className="max-w-2xl">
          <motion.div {...fadeUp(0)}>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-white/65 backdrop-blur-sm">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan" />
              </span>
              IT consultancy · Johannesburg, South Africa
            </div>
          </motion.div>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-7 font-display text-[2.55rem] font-semibold leading-[1] tracking-[-0.035em] sm:text-[3.35rem] lg:text-[3.05rem] xl:text-[3.8rem]"
          >
            Built to hold.
            <span className="block text-gradient">Engineered to move.</span>
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="mt-7 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
            Omphix Digital designs, secures and operates the IT, cloud and data systems modern
            organisations run on — resilient managed services, secure infrastructure and
            practical AI that earns its place.
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-violet px-6 text-sm font-medium text-white shadow-[0_16px_40px_-12px_rgba(91,27,255,0.9)] transition-all duration-300 hover:bg-violet-bright hover:shadow-[0_20px_50px_-12px_rgba(91,27,255,1)]"
            >
              Request a Consultation
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#services"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.03] px-6 text-sm font-medium text-white/85 backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/[0.07] hover:text-white"
            >
              Explore Capabilities
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.32)} className="mt-10 flex items-center gap-3 text-xs text-white/60">
            <ShieldCheck className="h-4 w-4 text-cyan" />
            <span>Enterprise discipline. Product-team pace. No hand-offs.</span>
          </motion.div>
        </div>

        <motion.div
          {...(prefersReducedMotion
            ? {}
            : {
                initial: { opacity: 0, scale: 0.96 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] as const },
              })}
          className="relative"
        >
          <HeroVisual />
        </motion.div>
      </div>

      <div className="container relative pb-14">
        <div className="grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
          {TRUST_POINTS.map((point, index) => (
            <motion.div
              key={point}
              {...fadeUp(0.36 + index * 0.06)}
              className="flex items-center gap-3 text-sm text-white/60"
            >
              <span className="font-display text-xs text-cyan/80">0{index + 1}</span>
              <span>{point}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
