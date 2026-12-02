import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { Eyebrow } from "@/components/brand/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";

const STAGES = [
  {
    index: "01",
    title: "Discover & Architect",
    summary:
      "We map your current estate, surface the real constraints and design the target state with you — before anything is touched.",
    outputs: [
      "Current-state assessment",
      "Architecture & security blueprint",
      "Prioritised delivery roadmap",
    ],
  },
  {
    index: "02",
    title: "Build & Secure",
    summary:
      "We implement in small, tested increments, with security review built into every step rather than bolted on at the end.",
    outputs: [
      "Implemented & tested systems",
      "Hardened identity and access",
      "Runbooks and documentation",
    ],
  },
  {
    index: "03",
    title: "Operate & Evolve",
    summary:
      "We monitor, maintain and improve, with clear SLAs, useful reporting and regular reviews that keep the roadmap moving.",
    outputs: [
      "24/7 monitoring & response",
      "Patch and lifecycle management",
      "Quarterly service reviews",
    ],
  },
];

export function Process() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="how-we-work" className="on-dark relative overflow-hidden bg-navy py-24 text-white lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="container relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow index="03" tone="light">
                How we work
              </Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.04] sm:text-5xl">
                A deliberate path from
                <span className="block text-white/50">conversation to steady state.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="max-w-md lg:pb-2">
            <p className="text-base leading-relaxed text-white/65">
              No mystery phases. Every engagement moves through three clear stages, with
              deliverables you can see and decisions you can challenge.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-16">
          <motion.div
            className="pointer-events-none absolute left-[27px] top-7 h-[calc(100%-3.5rem)] w-px origin-top bg-gradient-to-b from-violet via-violet/40 to-cyan/50 lg:hidden"
            initial={prefersReducedMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-96px" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.div
            className="pointer-events-none absolute left-0 top-[27px] hidden h-px w-full origin-left bg-gradient-to-r from-violet via-violet/40 to-cyan/50 lg:block"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-96px" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />

          <div className="grid gap-10 lg:grid-cols-3 lg:gap-8">
            {STAGES.map((stage, index) => (
              <Reveal key={stage.index} delay={0.08 * index}>
                <div className="group relative">
                  <div className="flex items-center gap-5 lg:block">
                    <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/15 bg-navy font-display text-sm text-cyan transition-colors duration-300 group-hover:border-cyan/50">
                      {stage.index}
                    </span>
                    <span className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-white/60 lg:mt-6 lg:block">
                      Stage {stage.index}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold lg:mt-3">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{stage.summary}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {stage.outputs.map(output => (
                      <li key={output} className="flex items-center gap-2.5 text-sm text-white/70">
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-cyan/80" />
                        {output}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-16 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm sm:flex-row sm:items-center sm:p-7">
            <p className="max-w-xl text-sm leading-relaxed text-white/60">
              Every stage ends with something concrete: a document, a working system, or a
              measurable service result. If it cannot be reviewed, it is not done.
            </p>
            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-ink transition hover:bg-white/90"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
