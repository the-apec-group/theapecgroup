import type { Metadata } from "next";
import GlossarySchema from "@/components/schema/GlossarySchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";
import GlossaryClient from "./GlossaryClient";
import CTA from "@/components/cta";

export const metadata: Metadata = {
  title: "Petroleum Equipment & Compliance Glossary | The APEC Group",
  description:
    "Authoritative technical terminology index for commercial petroleum equipment, fuel storage tanks (UST vs. AST, UL 142 vs. UL 2085, Fireguard® vs. Flameshield®), and environmental compliance regulations (EPA, Georgia EPD, TCEQ Chapter 334).",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/glossary",
  },
  openGraph: {
    title: "Petroleum Equipment & Environmental Compliance Glossary | The APEC Group",
    description:
      "Authoritative index of technical terminology for fuel retail, underground storage tanks, and environmental regulations across Georgia and Texas.",
    type: "website",
    url: "https://www.theapecgroup.com/glossary",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
        width: 1200,
        height: 630,
        alt: "The APEC Group — Petroleum Equipment & Compliance Glossary",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Petroleum Equipment & Compliance Glossary | The APEC Group",
    description:
      "Direct technical definitions for commercial fuel storage, dispensing infrastructure, and EPA/TCEQ/Georgia EPD regulatory codes.",
    images: ["https://www.theapecgroup.com/images/apec-og-image.png"],
  },
};

export default function GlossaryPage() {
  return (
    <>
      <GlossarySchema />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.theapecgroup.com/" },
          { name: "Glossary", url: "https://www.theapecgroup.com/glossary" },
        ]}
      />
      <main className="w-full bg-[#f7f5f2] min-h-screen">
        {/* Hero Section */}
        <section className="relative bg-[#0a0a0a] text-white pt-36 pb-20 overflow-hidden">
          {/* Subtle grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
                                linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
              backgroundSize: "60px 60px",
            }}
          />

          {/* Ambient red glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[#c62931] opacity-[0.12] blur-[140px] pointer-events-none rounded-full" />

          {/* Bottom border line */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#c62931]/60 to-transparent" />

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              {/* Eyebrow */}
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#c62931]" />
                <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#c62931]">
                  Industry Knowledge & Technical Reference
                </span>
              </div>

              {/* Main Heading */}
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] tracking-tight mb-6"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Petroleum Equipment &amp;{" "}
                <span className="text-[#c62931]">Compliance Glossary.</span>
              </h1>

              {/* Lead Paragraph / Subtext */}
              <p className="text-white/75 text-base sm:text-lg leading-relaxed max-w-2xl">
                The definitive technical index of fuel storage terminology (UST vs. AST, UL 142 vs. UL 2085, Fireguard® vs. Flameshield®), automatic tank gauge monitoring, and environmental compliance frameworks across EPA, Georgia EPD, and Texas TCEQ.
              </p>
            </div>
          </div>
        </section>

        {/* Content Container */}
        <section className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <GlossaryClient />
        </section>

        {/* Bottom CTA */}
        <CTA />
      </main>
    </>
  );
}
