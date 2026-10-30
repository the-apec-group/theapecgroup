import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Building2,
  ExternalLink,
} from "lucide-react";
import AtlantaLocationSchema from "@/components/schema/AtlantaLocationSchema";
import Accordion from "@/components/accordion";
import CTA from "@/components/cta";
import ServicesBoxLinks from "@/components/servicesLinks";

export const metadata: Metadata = {
  title:
    "Gas Station Construction & Petroleum Equipment | Atlanta & Tucker, GA | The APEC Group",
  description:
    "Atlanta's licensed petroleum contractor headquartered in Tucker, GA. Turnkey gas station construction, Georgia EPD Rules 391-3-15 compliance, commercial fuel tanks fabricated by Metal Products USA, and 24/7 forecourt service.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/locations/atlanta-ga",
  },
  openGraph: {
    title:
      "Gas Station Construction & Petroleum Equipment | Atlanta, GA | The APEC Group",
    description:
      "Licensed Georgia petroleum contractor. Turnkey fueling station builds, Georgia EPD UST compliance testing, UL 2085/142 fuel tanks, and 24/7 emergency forecourt repairs.",
    type: "website",
    url: "https://www.theapecgroup.com/locations/atlanta-ga",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
        width: 1200,
        height: 630,
        alt: "The APEC Group — Atlanta & Tucker, GA Petroleum Contractor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlanta Gas Station Contractor & Equipment | The APEC Group",
    description:
      "Corporate headquarters in Tucker, GA. Turnkey petroleum contracting, Georgia EPD testing, and commercial tank installations.",
    images: ["https://www.theapecgroup.com/images/apec-og-image.png"],
  },
};

const GEORGIA_FAQS = [
  {
    id: "ga-services",
    title: "What petroleum contractor services does APEC provide in Atlanta and Georgia?",
    content: (
      <p>
        The APEC Group provides single-source commercial petroleum contracting throughout
        Georgia, including turnkey gas station construction, underground storage tank (UST)
        and aboveground (AST) installation, Georgia EPD Rules 391-3-15 compliance inspections,
        Wayne dispenser setup, canopy imaging, and 24/7 emergency dispatch from our Tucker, GA headquarters.
      </p>
    ),
  },
  {
    id: "ga-epd-compliance",
    title: "How does APEC ensure compliance with Georgia EPD UST regulations?",
    content: (
      <p>
        APEC’s certified technicians conduct annual line tightness and leak detector testing,
        triennial spill bucket and containment sump hydrostatic testing (PEI RP1200),
        automatic tank gauge (ATG) calibrations, and Stage I vapor recovery testing in full
        conformance with Georgia EPD Rules 391-3-15 and EPA 40 CFR Part 280 standards.
      </p>
    ),
  },
  {
    id: "ga-tank-procurement",
    title: "Where are APEC’s commercial fuel storage tanks manufactured?",
    content: (
      <p>
        Commercial atmospheric steel tanks — including UL 2085 Fireguard® thermally insulated ASTs,
        UL 142 Flameshield® double-wall tanks, and custom split-compartment models — are fabricated
        in partnership with sister manufacturing company{" "}
        <a
          href="https://www.metalproductsusa.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#c62931] font-semibold underline underline-offset-2"
        >
          Metal Products USA
        </a>{" "}
        and installed to strict engineering specifications by The APEC Group.
      </p>
    ),
  },
  {
    id: "ga-service-radius",
    title: "What areas of Georgia does the Tucker headquarters service?",
    content: (
      <p>
        From our Tucker corporate office, APEC crews mobilize across Metro Atlanta (Fulton,
        DeKalb, Gwinnett, Cobb, Clayton, Cherokee counties) as well as North Georgia, Macon,
        Augusta, Columbus, and Savannah with dedicated heavy civil equipment and certified technicians.
      </p>
    ),
  },
];

const GEORGIA_COUNTIES = [
  "Fulton County (Atlanta, Sandy Springs, Alpharetta)",
  "DeKalb County (Tucker, Decatur, Brookhaven)",
  "Gwinnett County (Duluth, Norcross, Lawrenceville)",
  "Cobb County (Marietta, Smyrna, Kennesaw)",
  "Clayton & Henry Counties (Jonesboro, McDonough)",
  "Central & Coastal GA (Macon, Columbus, Augusta, Savannah)",
];

const GEORGIA_ASSOCIATIONS = [
  { name: "Georgia Tank & Environmental Contractors Association", abbr: "GTECA", logo: "/associations/GTEC.webp" },
  { name: "Georgia Association of Convenience Stores", abbr: "GACS", logo: "/associations/GACS.webp" },
  { name: "Atlanta Retailers Association", abbr: "ARA", logo: "/associations/ARA.webp" },
  { name: "Georgia Oilmen's Association", abbr: "GOA", logo: "/associations/GOA.webp" },
  { name: "Petroleum Equipment Institute", abbr: "PEI", logo: "/associations/PEI.webp" },
];

export default function AtlantaLocationPage() {
  return (
    <main className="flex flex-col bg-white text-[#111] overflow-hidden">
      <AtlantaLocationSchema />

      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#0a0a0a] text-white pt-40 pb-24 lg:pt-48 lg:pb-32">
        {/* Ambient background glow */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-[#c62931] opacity-20 blur-[140px] pointer-events-none" />
        <div className="absolute top-1/2 right-0 w-[450px] h-[450px] rounded-full bg-[#c62931] opacity-10 blur-[120px] pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#c62931] to-transparent z-20" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb & Eyebrow */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/60 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/locations" className="hover:text-white transition-colors">
              Locations
            </Link>
            <span>/</span>
            <span className="text-[#c62931]">Atlanta, GA</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/6 border border-white/10 text-xs font-bold text-white/80 uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-[#c62931] animate-pulse" />
            Georgia Corporate Headquarters • Tucker, GA
          </div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-8">
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white tracking-tight leading-[1.05] mb-6"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Atlanta Gas Station Construction &amp;{" "}
                <span className="text-[#c62931]">Petroleum Equipment.</span>
              </h1>
              <p className="text-white/75 text-base sm:text-lg max-w-2xl leading-relaxed mb-8">
                Based in Tucker, GA, The APEC Group has served Georgia’s fuel retailers, commercial fleets, and convenience operators since 1989. We deliver turnkey forecourt construction, Georgia EPD Rules 391-3-15 compliance, fuel storage tanks fabricated in partnership with sister company Metal Products USA, and 24/7 emergency dispatch.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact-us#MainContactForm"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#c62931] hover:bg-[#a82229] text-white font-bold text-sm tracking-wide shadow-lg hover:shadow-[0_0_30px_rgba(198,41,49,0.5)] transition-all"
                >
                  <span>Request Georgia Site Consultation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:4044729200"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/8 hover:bg-white/15 border border-white/12 text-white font-semibold text-sm transition-all"
                >
                  <Phone className="w-4 h-4 text-[#c62931]" />
                  <span>Call Tucker HQ: (404) 472-9200</span>
                </a>
              </div>
            </div>

            {/* Quick NAP Hub Card */}
            <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-[#111]/80 backdrop-blur-md p-6 sm:p-7 text-white">
              <div className="flex items-center gap-3 pb-4 mb-4 border-b border-white/8">
                <div className="w-10 h-10 rounded-xl bg-[#c62931]/15 border border-[#c62931]/30 flex items-center justify-center text-[#c62931]">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                    Tucker Corporate Office
                  </h2>
                  <p className="text-xs text-white/60">Primary Hub • Georgia Operations</p>
                </div>
              </div>

              <div className="space-y-4 text-xs text-white/75">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#c62931] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">4732-E North Royal Atlanta Drive</p>
                    <p>Tucker, GA 30084</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#c62931] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">(404) 472-9200 / (855) 444-2732</p>
                    <p className="text-white/60">Direct Corporate &amp; Dispatch Line</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#c62931] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Mon–Fri: 8:00 AM – 5:00 PM</p>
                    <p className="text-[#c62931] font-bold">24/7 Emergency Spill &amp; Pump Dispatch</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#c62931] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">sales@theapecgroup.com</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/8">
                <a
                  href="https://maps.google.com/?q=4732+N+Royal+Atlanta+Drive+Tucker+GA+30084"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/6 hover:bg-[#c62931] text-xs font-bold text-white transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-12 border-t border-white/8">
            <div className="p-4 rounded-xl bg-white/2 border border-white/5">
              <div className="text-2xl sm:text-3xl font-black text-white" style={{ fontFamily: "'Georgia', serif" }}>
                35+ Years
              </div>
              <p className="text-xs text-white/65 mt-1 uppercase tracking-wider">Serving Georgia (1989)</p>
            </div>
            <div className="p-4 rounded-xl bg-white/2 border border-white/5">
              <div className="text-2xl sm:text-3xl font-black text-[#c62931]" style={{ fontFamily: "'Georgia', serif" }}>
                500+ Sites
              </div>
              <p className="text-xs text-white/65 mt-1 uppercase tracking-wider">Forecourts Built &amp; Upgraded</p>
            </div>
            <div className="p-4 rounded-xl bg-white/2 border border-white/5">
              <div className="text-2xl sm:text-3xl font-black text-white" style={{ fontFamily: "'Georgia', serif" }}>
                GA EPD &amp; GTECA
              </div>
              <p className="text-xs text-white/65 mt-1 uppercase tracking-wider">Certified Compliance Experts</p>
            </div>
            <div className="p-4 rounded-xl bg-white/2 border border-white/5">
              <div className="text-2xl sm:text-3xl font-black text-[#c62931]" style={{ fontFamily: "'Georgia', serif" }}>
                24/7 Response
              </div>
              <p className="text-xs text-white/65 mt-1 uppercase tracking-wider">Regional Tech Mobilization</p>
            </div>
          </div>
        </div>
      </section>

      {/* Georgia Regulatory & EPD Standards Focus Section */}
      <section className="relative w-full py-24 bg-[#f7f5f2] border-b border-[#111]/8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#c62931]" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#c62931]">
              Georgia Regulatory Framework
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111] tracking-tight leading-[1.05] mb-6"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Georgia EPD Rules 391-3-15 &amp;{" "}
                <span className="text-[#c62931]">GTECA Standards.</span>
              </h2>
              <p className="text-[#111]/75 text-base leading-relaxed mb-6">
                Underground fuel storage systems in Georgia are governed by the <strong>Georgia Environmental Protection Division (EPD)</strong> under <strong>Rules for Environmental Protection (Chapter 391-3-15)</strong> and federal EPA 40 CFR Part 280 standards.
              </p>
              <p className="text-[#111]/75 text-base leading-relaxed mb-8">
                The APEC Group is an active member of the <strong>Georgia Tank &amp; Environmental Contractors Association (GTECA)</strong>. We provide end-to-end regulatory oversight, taking operators from initial municipal permitting through annual testing, continuous leak detection, and official state record retention.
              </p>

              {/* Verified Checklist */}
              <div className="space-y-3.5">
                {[
                  "Annual line tightness & mechanical leak detector (MLD/ELLD) verification",
                  "Triennial spill bucket and containment sump hydrostatic testing (PEI RP1200)",
                  "Automatic Tank Gauge (ATG) probes, sensors, and console annual certification",
                  "Stage I vapor recovery compliance testing & pressure decay diagnostics",
                  "UST closure assessments, soil testing, and Georgia EPD regulatory filings",
                  "Municipal fire marshal permitting across City of Atlanta, Fulton, and DeKalb",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#c62931] shrink-0 mt-1" />
                    <span className="text-sm font-semibold text-[#111]/85">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ecosystem Callout: Metal Products USA Tanks */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#111]/10 bg-white p-8 sm:p-10 shadow-xs relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#c62931]/5 rounded-bl-full pointer-events-none" />
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-5 h-5 text-[#c62931]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#c62931]">
                    Ecosystem Partnership
                  </span>
                </div>
                <h3
                  className="text-2xl sm:text-3xl font-black text-[#111] mb-4"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  Commercial Fuel Storage Tanks Fabricated by Metal Products USA
                </h3>
                <p className="text-sm text-[#111]/75 leading-relaxed mb-6">
                  Custom fuel storage tanks installed by The APEC Group are manufactured in partnership with sister company <strong>Metal Products USA</strong>. We supply and install UL 2085 Fireguard® thermally insulated ASTs, UL 142 Flameshield® double-wall tanks, and UL 1316 fiberglass USTs engineered to withstand corrosive environments while satisfying all Georgia EPD and EPA specifications.
                </p>

                <div className="p-4 rounded-xl bg-[#f7f5f2] border border-[#111]/6 mb-6">
                  <div className="text-xs font-bold text-[#111] uppercase tracking-wider mb-1">
                    Integrated Supply &amp; Install Chain
                  </div>
                  <p className="text-xs text-[#111]/70 leading-relaxed">
                    Custom fuel storage tanks manufactured by Metal Products USA and installed to EPA / Georgia EPD standards by The APEC Group.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/services/gas-station-construction"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#c62931] hover:underline"
                  >
                    <span>View Commercial Tank Matrix</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href="https://www.metalproductsusa.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#111]/70 hover:text-[#111]"
                  >
                    <span>Visit Metal Products USA</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Georgia Services Grid */}
      <section className="relative w-full py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#c62931]" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#c62931]">
              Full-Spectrum Forecourt Capabilities
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <h2
              className="text-4xl sm:text-5xl font-black text-[#111] tracking-tight leading-[1.05]"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Turnkey Petroleum Services in <span className="text-[#c62931]">Georgia.</span>
            </h2>
            <p className="text-[#111]/65 text-base max-w-md leading-relaxed lg:text-right">
              Every phase of commercial fueling infrastructure managed by our certified Atlanta-based teams.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Gas Station Construction",
                desc: "Turnkey civil excavation, underground tank burial, secondary containment piping, and forecourt island layout across Metro Atlanta.",
                link: "/services/gas-station-construction",
                tag: "Turnkey Civil",
              },
              {
                title: "Canopy Imaging & Fascia",
                desc: "Custom architectural ACM cladding, high-efficiency canopy LED retrofits, and brand imaging for major fuel retail franchises.",
                link: "/services/canopy-imaging-solutions",
                tag: "Branding",
              },
              {
                title: "Forecourt Electrical",
                desc: "Class 1 Division 1 hazardous location wiring, emergency shutdown (ESD) systems, and Verifone Commander POS site controller integration.",
                link: "/services/gas-station-electrical",
                tag: "C1D1 Certified",
              },
              {
                title: "Environmental Compliance",
                desc: "Certified Georgia EPD testing, annual MLD/ELLD tests, spill bucket hydrostatic testing, and complete compliance documentation.",
                link: "/services/environmental-compliance-solutions",
                tag: "EPD Certified",
              },
              {
                title: "Gas Station Financing",
                desc: "Tailored equipment leasing, SBA 7(a) loan packaging, and forecourt capital upgrade financing for Georgia retail operators.",
                link: "/services/gas-station-financing",
                tag: "Capital",
              },
              {
                title: "24/7 Emergency Dispatch",
                desc: "Rapid emergency field dispatch from our Tucker office for hydraulic leaks, dispenser faults, ATG alarms, and fuel outages.",
                link: "/contact-us",
                tag: "Emergency",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col justify-between p-8 rounded-2xl border border-[#111]/8 hover:border-[#c62931]/60 bg-[#f7f5f2]/50 hover:bg-white transition-all duration-300 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-white border border-[#111]/10 text-[#111]/70">
                      {service.tag}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#111]/40 group-hover:text-[#c62931] transition-colors" />
                  </div>
                  <h3
                    className="text-xl font-bold text-[#111] group-hover:text-[#c62931] mb-2 transition-colors"
                    style={{ fontFamily: "'Georgia', serif" }}
                  >
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#111]/70 leading-relaxed mb-6">{service.desc}</p>
                </div>
                <Link
                  href={service.link}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c62931] hover:underline"
                >
                  <span>Learn more</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Georgia Service Radius & Counties */}
      <section className="relative w-full py-20 bg-[#f7f5f2] border-t border-b border-[#111]/8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#c62931] block mb-3">
                Service Radius
              </span>
              <h2
                className="text-3xl sm:text-4xl font-black text-[#111] mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Serving Metro Atlanta &amp; Statewide Georgia.
              </h2>
              <p className="text-sm text-[#111]/75 leading-relaxed mb-6">
                Our Tucker equipment dispatch hub provides prompt mobilization for planned forecourt construction and same-day emergency repairs across all major Georgia transit corridors (I-85, I-75, I-20, and I-285).
              </p>
              <div className="p-4 rounded-xl bg-white border border-[#111]/10 flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#c62931] shrink-0" />
                <div className="text-xs text-[#111]/75">
                  <strong className="text-[#111]">Corporate HQ:</strong> 4732-E North Royal Atlanta Dr, Tucker, GA 30084
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5">
              {GEORGIA_COUNTIES.map((county, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white border border-[#111]/8 shadow-xs"
                >
                  <span className="w-2 h-2 rounded-full bg-[#c62931]" />
                  <span className="text-xs sm:text-sm font-semibold text-[#111]/80">{county}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trade Associations */}
      <section className="py-16 bg-white border-b border-[#111]/8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#111]/60 mb-8">
            Georgia Industry Credentials &amp; Trade Associations
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-14 opacity-80">
            {GEORGIA_ASSOCIATIONS.map((assoc) => (
              <div key={assoc.abbr} className="flex flex-col items-center gap-2 group">
                <div className="relative w-24 h-14 flex items-center justify-center p-2 rounded-lg bg-[#f7f5f2] border border-[#111]/6">
                  <Image
                    src={assoc.logo}
                    alt={`${assoc.name} (${assoc.abbr})`}
                    width={80}
                    height={48}
                    className="max-h-10 w-auto object-contain transition-transform group-hover:scale-105"
                  />
                </div>
                <span className="text-[11px] font-bold text-[#111]/75">{assoc.abbr}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Georgia FAQs */}
      <Accordion
        eyebrow="Georgia Knowledge Base"
        heading={
          <>
            Atlanta Petroleum <span className="text-[#c62931]">FAQs.</span>
          </>
        }
        subtext="Direct answers on Georgia EPD regulations, commercial tank procurement, and forecourt contracting."
        items={GEORGIA_FAQS}
        defaultOpenIds={["ga-services"]}
      />

      {/* Cross-Link Hub: Texas Office */}
      <section className="py-12 bg-[#0a0a0a] text-white border-t border-white/8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold text-[#c62931] uppercase tracking-wider">
              Expanding Outside Georgia?
            </span>
            <h2 className="text-lg font-bold text-white mt-1">
              Visit our Texas Regional Hub in Houston, TX
            </h2>
            <p className="text-xs text-white/65">
              Turnkey petroleum contracting, TCEQ Title 30 TAC 334 testing, and GHRA cooperative support.
            </p>
          </div>
          <Link
            href="/locations/houston-tx"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-[#c62931] text-xs font-bold text-white transition-colors"
          >
            <span>Explore Houston Location</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      <CTA />
      <ServicesBoxLinks />
    </main>
  );
}
