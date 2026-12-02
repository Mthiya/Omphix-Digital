import { ArrowUpRight, Check } from "lucide-react";

import { Eyebrow } from "@/components/brand/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import {
  AiDataIcon,
  CloudServicesIcon,
  ManagedServicesIcon,
} from "@/components/visuals/ServiceIcons";
import { cn } from "@/lib/utils";
import type { AreaOfInterest } from "@shared/inquiry";

type Service = {
  index: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  area: AreaOfInterest;
  icon: (props: { className?: string }) => React.JSX.Element;
  wide?: boolean;
  className?: string;
};

const SERVICES: Service[] = [
  {
    index: "01",
    title: "IT Managed Services",
    tagline: "Reliability as a service",
    description:
      "Always-on support for the systems your team depends on. We keep endpoints healthy, threats contained and issues resolved before they become outages.",
    deliverables: [
      "Proactive monitoring & alerting",
      "Responsive helpdesk & endpoint support",
      "Patch & asset lifecycle management",
      "Security operations & hardening",
      "SLA-backed reliability",
    ],
    area: "it-managed-services",
    icon: ManagedServicesIcon,
    className: "lg:col-span-7",
  },
  {
    index: "02",
    title: "Cloud Services",
    tagline: "Infrastructure with intent",
    description:
      "Cloud that fits your business — not the other way around. We design, migrate and run environments that are secure, resilient and cost-aware.",
    deliverables: [
      "Cloud architecture & landing zones",
      "Workload migration & cutover",
      "Secure hosting & networking",
      "Identity & access controls",
      "Backup & resilience",
      "Ongoing cost optimisation",
    ],
    area: "cloud-services",
    icon: CloudServicesIcon,
    className: "lg:col-span-5",
  },
  {
    index: "03",
    title: "AI & Data",
    tagline: "Intelligence that earns its place",
    description:
      "Practical intelligence, grounded in your data and your rules. We prepare the foundation first, then build AI workflows that are safe to run and easy to measure.",
    deliverables: [
      "Data readiness assessments",
      "Data governance & quality",
      "Analytics foundations",
      "Security & privacy guardrails",
      "Practical AI workflow design",
      "Measurable business impact",
    ],
    area: "ai-data",
    icon: AiDataIcon,
    wide: true,
    className: "lg:col-span-12",
  },
];

type ServicesProps = {
  onSelectService: (area: AreaOfInterest) => void;
};

function ServiceCard({
  service,
  onSelect,
}: {
  service: Service;
  onSelect: (area: AreaOfInterest) => void;
}) {
  const Icon = service.icon;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink/8 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet/30 hover:shadow-[0_28px_70px_-30px_rgba(10,20,56,0.3)] sm:p-9",
        service.className
      )}
    >
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet/0 blur-3xl transition-all duration-500 group-hover:bg-violet/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-cyan/0 blur-3xl transition-all duration-500 group-hover:bg-cyan/10"
        aria-hidden="true"
      />

      <div className={cn("relative flex flex-1 flex-col", service.wide && "lg:grid lg:grid-cols-[0.92fr_1.08fr] lg:gap-12")}>
        <div className="flex flex-col">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-mist/80 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-3">
                <Icon className="h-11 w-11" />
              </span>
              <span className="font-display text-xs tabular-nums text-slate-soft/60">
                {service.index}
              </span>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-slate-soft transition-all duration-300 group-hover:border-violet/30 group-hover:bg-violet group-hover:text-white">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>

          <h3 className="mt-6 font-display text-2xl font-semibold text-ink sm:text-[1.7rem]">
            {service.title}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-violet">{service.tagline}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-soft sm:text-[0.95rem]">
            {service.description}
          </p>
        </div>

        <div className={cn("mt-7 border-t border-ink/8 pt-6", service.wide && "lg:mt-0 lg:border-0 lg:pt-0")}>
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-slate-soft">
            What&apos;s included
          </p>
          <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {service.deliverables.map(deliverable => (
              <li key={deliverable} className="flex items-start gap-2.5 text-sm text-ink/80">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-violet/8 text-violet">
                  <Check className="h-3 w-3" strokeWidth={2.5} />
                </span>
                {deliverable}
              </li>
            ))}
          </ul>

          {service.wide && (
            <div className="mt-7">
              <button
                type="button"
                onClick={() => onSelect(service.area)}
                className="group/link inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-violet"
              >
                Discuss this service
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {!service.wide && (
        <div className="relative mt-7">
          <button
            type="button"
            onClick={() => onSelect(service.area)}
            className="group/link inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-violet"
          >
            Discuss this service
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
          </button>
        </div>
      )}
    </article>
  );
}

export function Services({ onSelectService }: ServicesProps) {
  const handleSelect = (area: AreaOfInterest) => {
    onSelectService(area);
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("contact")?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    window.setTimeout(
      () => document.getElementById("areaOfInterest")?.focus({ preventScroll: true }),
      prefersReducedMotion ? 0 : 550
    );
  };

  return (
    <section id="services" className="relative bg-white py-24 lg:py-32">
      <div className="container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow index="02">Core services</Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.04] text-ink sm:text-5xl">
                Three disciplines.
                <span className="block text-slate-soft">One accountable team.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="max-w-md lg:pb-2">
            <p className="text-base leading-relaxed text-slate-soft">
              Managed services, cloud and data work best when they are designed together.
              Engage one capability or all three — the standard does not change.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={0.06 * index} className={service.className}>
              <ServiceCard service={service} onSelect={handleSelect} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
