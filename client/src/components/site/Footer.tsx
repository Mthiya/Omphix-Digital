import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";

import { Logo } from "@/components/brand/Logo";

const SERVICE_LINKS = [
  { href: "#services", label: "IT Managed Services" },
  { href: "#services", label: "Cloud Services" },
  { href: "#services", label: "AI & Data" },
];

const COMPANY_LINKS = [
  { href: "#approach", label: "Purpose & approach" },
  { href: "#how-we-work", label: "How we work" },
  { href: "#contact", label: "Start a conversation" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/60 to-transparent" />
      <div className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-violet/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[360px] w-[360px] rounded-full bg-cyan/10 blur-[110px]" />

      <div className="container relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/65">
              Resilient IT, secure cloud and practical AI for organisations that intend to be
              here for the long run.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs text-white/70">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan" />
              </span>
              Johannesburg · South Africa
            </div>
          </div>

          <div>
            <h3 className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-white/60">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {SERVICE_LINKS.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-white/60">
              Company
            </h3>
            <ul className="mt-5 space-y-3">
              {COMPANY_LINKS.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-white/60">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a href="mailto:hello@omphixdigital.co.za" className="group flex items-start gap-3 text-white/70 transition-colors hover:text-white">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                  hello@omphixdigital.co.za
                </a>
              </li>
              <li>
                <a href="tel:+27107450200" className="group flex items-start gap-3 text-white/70 transition-colors hover:text-white">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                  +27 10 745 0200
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                Johannesburg, Gauteng
                <br />
                South Africa
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                Mon–Fri, 08:00–17:00 SAST
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Omphix Digital. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span>POPIA-conscious handling of personal information</span>
            <span className="hidden h-1 w-1 rounded-full bg-white/25 sm:block" />
            <span className="hidden sm:block">Built in South Africa</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
