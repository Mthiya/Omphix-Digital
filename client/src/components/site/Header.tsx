import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#approach", label: "Approach", index: "01" },
  { href: "#services", label: "Services", index: "02" },
  { href: "#how-we-work", label: "How we work", index: "03" },
  { href: "#contact", label: "Contact", index: "04" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const frame = requestAnimationFrame(() => closeButtonRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const focusables = overlayRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!focusables || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "on-dark fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled || menuOpen
            ? "border-b border-white/10 bg-navy/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="container flex h-[72px] items-center justify-between gap-6">
          <Logo />

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {NAV_LINKS.slice(0, 3).map(link => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gradient-to-r from-violet-bright to-cyan transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="group hidden items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-white ring-1 ring-white/12 transition-all duration-300 hover:bg-white/10 sm:inline-flex"
            >
              Contact
            </a>
            <a
              href="#contact"
              className="group hidden items-center gap-2 rounded-full bg-violet px-5 py-2.5 text-sm font-medium text-white shadow-[0_10px_30px_-10px_rgba(91,27,255,0.9)] transition-all duration-300 hover:bg-violet-bright hover:shadow-[0_14px_36px_-10px_rgba(91,27,255,1)] md:inline-flex"
            >
              Request a Consultation
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <button
              type="button"
              ref={menuButtonRef}
              onClick={() => setMenuOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white ring-1 ring-white/15 transition hover:bg-white/10 lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="on-dark fixed inset-0 z-[60] flex max-h-[100dvh] flex-col overflow-y-auto bg-navy text-white lg:hidden"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="container flex h-[72px] items-center justify-between">
              <Logo onClick={() => setMenuOpen(false)} />
              <button
                type="button"
                ref={closeButtonRef}
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-white/15 transition hover:bg-white/10"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="container flex flex-1 flex-col justify-between pb-10 pt-8">
              <nav className="flex flex-col gap-2" aria-label="Mobile">
                {NAV_LINKS.map((link, position) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline gap-4 border-b border-white/10 py-4"
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * position, duration: 0.35 }}
                  >
                    <span className="font-display text-xs text-cyan">{link.index}</span>
                    <span className="font-display text-3xl font-medium tracking-tight text-white/90 transition group-hover:text-white">
                      {link.label}
                    </span>
                    <ArrowUpRight className="ml-auto h-5 w-5 text-white/30 transition group-hover:text-cyan" />
                  </motion.a>
                ))}
              </nav>

              <div className="space-y-6">
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-violet px-5 py-3.5 text-sm font-medium text-white"
                >
                  Request a Consultation
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <div className="text-sm leading-relaxed text-white/65">
                  <a href="mailto:hello@omphixdigital.co.za" className="block hover:text-white">
                    hello@omphixdigital.co.za
                  </a>
                  <a href="tel:+27107450200" className="block hover:text-white">
                    +27 10 745 0200
                  </a>
                  <span className="mt-1 block">Johannesburg, South Africa</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
