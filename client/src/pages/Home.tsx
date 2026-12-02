import { useState } from "react";

import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { WhatsAppSupport } from "@/components/site/WhatsAppSupport";
import type { AreaOfInterest } from "@shared/inquiry";

export default function Home() {
  const [selection, setSelection] = useState<{ area: AreaOfInterest; nonce: number } | null>(null);

  return (
    <div className="min-h-screen bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-ink focus:shadow-lg"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Approach />
        <Services
          onSelectService={area =>
            setSelection(previous => ({ area, nonce: (previous?.nonce ?? 0) + 1 }))
          }
        />
        <Process />
        <Contact selection={selection} />
      </main>
      <Footer />
      <WhatsAppSupport />
    </div>
  );
}
