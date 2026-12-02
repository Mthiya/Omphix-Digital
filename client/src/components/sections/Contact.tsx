import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { Eyebrow } from "@/components/brand/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/site/ContactForm";
import type { AreaOfInterest } from "@shared/inquiry";

const CONTACT_DETAILS = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@omphixdigital.co.za",
    href: "mailto:hello@omphixdigital.co.za",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+27 10 745 0200",
    href: "tel:+27107450200",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "Johannesburg, South Africa",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri, 08:00–17:00 SAST",
  },
];

type ContactProps = {
  selection: { area: AreaOfInterest; nonce: number } | null;
};

export function Contact({ selection }: ContactProps) {
  return (
    <section id="contact" className="relative overflow-hidden bg-paper py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-light opacity-50 [mask-image:radial-gradient(ellipse_at_bottom,black,transparent_72%)]"
        aria-hidden="true"
      />

      <div className="container relative">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="max-w-xl">
            <Reveal>
              <Eyebrow index="04">Start a conversation</Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.04] text-ink sm:text-5xl">
                Start with a
                <span className="block text-slate-soft">conversation.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-7 text-base leading-relaxed text-slate-soft sm:text-lg">
                Tell us where you&apos;re trying to get to — a migration, a reliability problem,
                a data ambition. We&apos;ll respond within one business day with a clear next
                step. No obligation, no sales theatre.
              </p>
            </Reveal>

            <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {CONTACT_DETAILS.map((detail, index) => {
                const Icon = detail.icon;
                const content = (
                  <>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mist text-violet">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.65rem] font-medium uppercase tracking-[0.14em] text-slate-soft">
                        {detail.label}
                      </span>
                      <span className="mt-0.5 block break-words text-sm font-medium text-ink">{detail.value}</span>
                    </span>
                  </>
                );

                return (
                  <Reveal key={detail.label} delay={0.16 + index * 0.04}>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="flex h-full items-center gap-3 rounded-2xl border border-ink/8 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/25 hover:shadow-[0_16px_36px_-22px_rgba(10,20,56,0.3)]"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex h-full items-center gap-3 rounded-2xl border border-ink/8 bg-white p-4">
                        {content}
                      </div>
                    )}
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.3}>
              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-cyan/20 bg-cyan/[0.06] p-4 text-sm text-ink/75">
                <span className="mt-0.5 flex h-2 w-2 shrink-0 rounded-full bg-cyan shadow-[0_0_12px_rgba(0,184,255,0.9)]" />
                <p>
                  For urgent operational issues on an existing service agreement, please use
                  your dedicated support channel so it reaches the on-call team immediately.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ContactForm defaultArea={selection?.area} selectionKey={selection?.nonce} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
