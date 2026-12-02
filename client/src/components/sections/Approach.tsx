import { Compass, Layers, Sprout } from "lucide-react";

import { Eyebrow } from "@/components/brand/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";

const PRINCIPLES = [
  {
    icon: Compass,
    title: "Intentional by design",
    body: "Every architecture decision starts with a business outcome and is documented well enough to revisit with confidence.",
    accent: "text-violet",
    chip: "bg-violet/8",
  },
  {
    icon: Layers,
    title: "Adaptable by default",
    body: "Modular systems, open standards and clean interfaces keep you free to change direction without a rebuild.",
    accent: "text-cyan",
    chip: "bg-cyan/10",
  },
  {
    icon: Sprout,
    title: "Built to last",
    body: "Handover, runbooks and lifecycle thinking mean the value stays long after go-live.",
    accent: "text-violet-bright",
    chip: "bg-violet-bright/8",
  },
];

export function Approach() {
  return (
    <section id="approach" className="relative overflow-hidden bg-paper py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-light opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
        aria-hidden="true"
      />

      <div className="container relative">
        <div className="grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <div className="max-w-xl">
            <Reveal>
              <Eyebrow index="01">Purpose & approach</Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.04] text-ink sm:text-5xl">
                Built with intent.
                <span className="block text-slate-soft">Designed to endure.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-7 text-base leading-relaxed text-slate-soft sm:text-lg">
                Technology should compound, not complicate. We start with the outcome you need,
                then design the smallest set of systems that can deliver it reliably —
                documented, secure and easy to operate.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-5 text-base leading-relaxed text-slate-soft">
                From there we stay close. Environments are monitored, reviewed and improved on a
                rhythm that matches your business, so change never means starting over.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4 border-t border-ink/10 pt-6 text-sm">
                <div>
                  <p className="font-display text-lg font-semibold text-ink">Direct delivery</p>
                  <p className="mt-1 text-xs text-slate-soft">No layers, direct access</p>
                </div>
                <div>
                  <p className="font-display text-lg font-semibold text-ink">Documented</p>
                  <p className="mt-1 text-xs text-slate-soft">Decisions and runbooks</p>
                </div>
                <div>
                  <p className="font-display text-lg font-semibold text-ink">Senior-led</p>
                  <p className="mt-1 text-xs text-slate-soft">Accountable from day one</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {PRINCIPLES.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <Reveal key={principle.title} delay={0.08 * index}>
                  <div className="group h-full rounded-2xl border border-ink/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet/25 hover:shadow-[0_22px_50px_-24px_rgba(10,20,56,0.28)] sm:p-7">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${principle.chip} ${principle.accent} transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                      {principle.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-soft">
                      {principle.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}

            <Reveal delay={0.24}>
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-ink p-6 text-white sm:p-7">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet/40 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-cyan/20 blur-3xl" />
                <span className="relative text-[0.65rem] font-medium uppercase tracking-[0.2em] text-white/60">
                  The Omphix standard
                </span>
                <p className="relative mt-6 font-display text-[1.45rem] font-medium leading-snug">
                  Boring where it matters.
                  <span className="block text-cyan">Brilliant where it counts.</span>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
