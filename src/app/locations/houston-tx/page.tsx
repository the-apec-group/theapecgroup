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
import HoustonLocationSchema from "@/components/schema/HoustonLocationSchema";
import Accordion from "@/components/accordion";
import CTA from "@/components/cta";
import ServicesBoxLinks from "@/components/servicesLinks";

export const metadata: Metadata = {
  title:
    "Gas Station Construction & TCEQ Compliance | Houston, TX | The APEC Group",
  description:
    "Turnkey petroleum contractor in Houston, TX. TCEQ Title 30 TAC Chapter 334 compliance testing, commercial fuel tanks fabricated by Metal Products USA, Wayne dispenser installation, and preferred GHRA partner.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/locations/houston-tx",
  },
  openGraph: {
    title:
      "Gas Station Construction & TCEQ Compliance | Houston, TX | The APEC Group",
    description:
      "Licensed Texas petroleum contractor. Turnkey gas station builds, certified TCEQ UST compliance testing, UL 2085/142 fuel tanks, and 24/7 emergency dispatch.",
    type: "website",
    url: "https://www.theapecgroup.com/locations/houston-tx",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
        width: 1200,
        height: 630,
        alt: "The APEC Group — Houston, TX Petroleum Contractor & TCEQ Compliance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Houston Gas Station Contractor & Equipment | The APEC Group",
    description:
      "Texas branch located on Garden Oaks Blvd, Houston. Turnkey petroleum contracting, TCEQ testing, and commercial tank installations.",
    images: ["https://www.theapecgroup.com/images/apec-og-image.png"],
  },
};

const TEXAS_FAQS = [
  {
    id: "tx-services",
    title: "What petroleum contractor services does APEC provide in Houston and Texas?",
    content: (
      <p>
        The APEC Group provides full-service petroleum contracting across Greater Houston
        and Southeast Texas, including turnkey gas station construction, TCEQ Title 30 TAC
        Chapter 334 compliance testing, underground (UST) and aboveground (AST) storage tank
        installations, Wayne dispenser setup, canopy imaging, and 24/7 emergency field repair.
      </p>
    ),
  },
  {
    id: "tx-tceq-compliance",
    title: "Does APEC handle TCEQ Title 30 TAC Chapter 334 compliance inspections?",
    content: (
      <p>
        Yes. Our licensed Texas technicians conduct annual line tightness and leak detector testing,
        triennial spill bucket and containment sump hydrostatic testing, automatic tank gauge (ATG)
        calibrations, and Stage I/II vapor recovery testing in full accordance with Texas Commission
        on Environmental Quality (TCEQ) regulations.
      </p>
    ),
  },
  {
    id: "tx-ghra-affiliation",
    title: "Is APEC affiliated with Greater Houston Retailers Cooperative Association (GHRA)?",
    content: (
      <p>
        Yes. The APEC Group is an active member and preferred petroleum equipment vendor for
        GHRA members throughout Houston and Southeast Texas, providing co-op members with
        competitive pricing, specialized forecourt equipment packages, and priority dispatch.
      </p>
    ),
  },
  {
    id: "tx-tank-procurement",
    title: "Where can Texas fuel operators procure commercial fuel storage tanks?",
    content: (
      <p>
        Commercial storage tanks installed by APEC — including UL 2085 Fireguard® thermally
        insulated ASTs, UL 142 Flameshield® double-wall tanks, and UL 1316 fiberglass USTs —
        are custom-fabricated in partnership with sister company{" "}
        <a
          href="https://www.metalproductsusa.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#c62931] font-semibold underline underline-offset-2"
        >
          Metal Products USA
        </a>{" "}
        and installed to strict EPA 40 CFR 280 and TCEQ engineering guidelines.
      </p>
    ),
  },
];

const TEXAS_REGIONS = [
  "Harris County (Houston, Pasadena, Baytown, Humble)",
  "Fort Bend County (Sugar Land, Missouri City, Richmond)",
  "Montgomery County (The Woodlands, Conroe, Spring)",
  "Brazoria & Galveston Counties (Pearland, League City, Galveston)",
  "Southeast Texas Corridor (Beaumont, Port Arthur, Orange)",
  "Statewide Texas Dispatch (Austin, San Antonio, Dallas-Fort Worth)",
];

const TEXAS_ASSOCIATIONS = [
  { name: "Greater Houston Retailers Cooperative Association", abbr: "GHRA", logo: "/associations/GHRA.webp" },
  { name: "Texas Food & Fuel Association", abbr: "TFFA", logo: "/associations/TFFA.webp" },
  { name: "Petroleum Equipment Institute", abbr: "PEI", logo: "/associations/PEI.webp" },
];

export default function HoustonLocationPage() {
  return (
    <main className="flex flex-col bg-white text-[#111] overflow-hidden">
      <HoustonLocationSchema />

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
            <span className="text-[#c62931]">Houston, TX</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/6 border border-white/10 text-xs font-bold text-white/80 uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-[#c62931] animate-pulse" />
            Texas Regional Operations • Houston, TX
          </div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-8">
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white tracking-tight leading-[1.05] mb-6"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Houston Gas Station Construction &amp;{" "}
                <span className="text-[#c62931]">TCEQ Compliance.</span>
              </h1>
              <p className="text-white/75 text-base sm:text-lg max-w-2xl leading-relaxed mb-8">
                Operating out of our regional office on Garden Oaks Blvd, The APEC Group provides turnkey petroleum engineering, licensed gas station construction, TCEQ Title 30 TAC Chapter 334 environmental compliance, and fuel storage tanks fabricated with sister enterprise Metal Products USA across Greater Houston and Southeast Texas.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact-us#MainContactForm"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#c62931] hover:bg-[#a82229] text-white font-bold text-sm tracking-wide shadow-lg hover:shadow-[0_0_30px_rgba(198,41,49,0.5)] transition-all"
                >
                  <span>Request Texas Site Consultation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:8554442732"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/8 hover:bg-white/15 border border-white/12 text-white font-semibold text-sm transition-all"
                >
                  <Phone className="w-4 h-4 text-[#c62931]" />
                  <span>Call Texas Branch: (855) 444-2732</span>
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
                    Houston Branch Office
                  </h2>
                  <p className="text-xs text-white/60">Texas Operations Hub</p>
                </div>
              </div>

              <div className="space-y-4 text-xs text-white/75">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#c62931] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">505 Garden Oaks Blvd</p>
                    <p>Houston, TX 77018</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#c62931] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">(855) 444-2732</p>
                    <p className="text-white/60">Toll-Free Dispatch &amp; Support</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#c62931] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Mon–Fri: 8:00 AM – 5:00 PM</p>
                    <p className="text-[#c62931] font-bold">24/7 Emergency Petroleum Response</p>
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
                  href="https://maps.google.com/?q=505+Garden+Oaks+Blvd+Houston+TX+77018"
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
                GHRA Partner
              </div>
              <p className="text-xs text-white/65 mt-1 uppercase tracking-wider">Preferred Equipment Vendor</p>
            </div>
            <div className="p-4 rounded-xl bg-white/2 border border-white/5">
              <div className="text-2xl sm:text-3xl font-black text-[#c62931]" style={{ fontFamily: "'Georgia', serif" }}>
                TCEQ 334
              </div>
              <p className="text-xs text-white/65 mt-1 uppercase tracking-wider">Licensed UST Compliance</p>
            </div>
            <div className="p-4 rounded-xl bg-white/2 border border-white/5">
              <div className="text-2xl sm:text-3xl font-black text-white" style={{ fontFamily: "'Georgia', serif" }}>
                Southeast TX
              </div>
              <p className="text-xs text-white/65 mt-1 uppercase tracking-wider">Full Regional Coverage</p>
            </div>
            <div className="p-4 rounded-xl bg-white/2 border border-white/5">
              <div className="text-2xl sm:text-3xl font-black text-[#c62931]" style={{ fontFamily: "'Georgia', serif" }}>
                24/7 Field
              </div>
              <p className="text-xs text-white/65 mt-1 uppercase tracking-wider">Emergency Tech Dispatch</p>
            </div>
          </div>
        </div>
      </section>

      {/* Texas Regulatory & TCEQ Standards Focus Section */}
      <section className="relative w-full py-24 bg-[#f7f5f2] border-b border-[#111]/8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#c62931]" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#c62931]">
              Texas Regulatory Authority
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111] tracking-tight leading-[1.05] mb-6"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                TCEQ Title 30 TAC Chapter 334 &amp;{" "}
                <span className="text-[#c62931]">Harris County Standards.</span>
              </h2>
              <p className="text-[#111]/75 text-base leading-relaxed mb-6">
                Underground fuel storage systems in Texas are strictly regulated by the <strong>Texas Commission on Environmental Quality (TCEQ)</strong> under <strong>Title 30 Texas Administrative Code (TAC) Chapter 334</strong>. In Greater Houston, fueling facilities must additionally satisfy stringent requirements enforced by the <strong>Harris County Fire Marshal’s Office (HCFMO)</strong> and the City of Houston.
              </p>
              <p className="text-[#111]/75 text-base leading-relaxed mb-8">
                The APEC Group provides licensed on-site oversight and certified testing for all Texas storage tank systems, ensuring that our fuel retail clients prevent catastrophic product loss, avoid civil penalties, and maintain operational compliance year after year.
              </p>

              {/* Verified Checklist */}
              <div className="space-y-3.5">
                {[
                  "Annual line tightness and mechanical leak detector (MLD) certification",
                  "Triennial hydrostatic testing of containment sumps and spill buckets",
                  "TCEQ-compliant Stage I and Stage II vapor recovery testing & certification",
                  "Cathodic protection surveys and sacrificial anode corrosion monitoring",
                  "Harris County Fire Marshal (HCFMO) commercial fuel storage permit coordination",
                  "Electronic tank gauge (ATG) sensor calibration & continuous leak diagnostics",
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
                  Custom fuel storage tanks installed by The APEC Group across Texas are manufactured in partnership with sister company <strong>Metal Products USA</strong>. We supply and install UL 2085 Fireguard® thermally insulated ASTs, UL 142 Flameshield® double-wall tanks, and UL 1316 fiberglass USTs engineered to EPA 40 CFR 280 and TCEQ Chapter 334 specifications.
                </p>

                <div className="p-4 rounded-xl bg-[#f7f5f2] border border-[#111]/6 mb-6">
                  <div className="text-xs font-bold text-[#111] uppercase tracking-wider mb-1">
                    Integrated Supply &amp; Install Chain
                  </div>
                  <p className="text-xs text-[#111]/70 leading-relaxed">
                    Custom fuel storage tanks manufactured by Metal Products USA and installed to EPA / TCEQ standards by The APEC Group.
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

      {/* Houston Services Grid */}
      <section className="relative w-full py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#c62931]" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#c62931]">
              Texas Petroleum Solutions
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <h2
              className="text-4xl sm:text-5xl font-black text-[#111] tracking-tight leading-[1.05]"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Turnkey Petroleum Services in <span className="text-[#c62931]">Texas.</span>
            </h2>
            <p className="text-[#111]/65 text-base max-w-md leading-relaxed lg:text-right">
              From Houston ground-up convenience builds to regional compliance testing across Southeast Texas.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Gas Station Construction",
                desc: "Turnkey civil contracting, fuel island installation, underground pipe runs, and canopy engineering across Harris County and Texas.",
                link: "/services/gas-station-construction",
                tag: "General Contractor",
              },
              {
                title: "Canopy Imaging & High-Wind Engineering",
                desc: "Texas Gulf Coast hurricane-resilient canopy engineering, custom ACM brand panels, and high-output LED forecourt lighting.",
                link: "/services/canopy-imaging-solutions",
                tag: "Imaging & Wind",
              },
              {
                title: "Dispensers & Forecourt Automation",
                desc: "Wayne Ovation® dispenser installation, OPW secondary containment, and Verifone Commander POS outdoor EMV site controllers.",
                link: "/services/gas-station-electrical",
                tag: "Forecourt Tech",
              },
              {
                title: "TCEQ Compliance Solutions",
                desc: "Certified TCEQ Chapter 334 inspections, annual tightness tests, triennial sump testing, and Stage I/II vapor recovery testing.",
                link: "/services/environmental-compliance-solutions",
                tag: "TCEQ Certified",
              },
              {
                title: "Commercial Financing",
                desc: "Convenience store construction loans, SBA 7(a) equipment funding, and forecourt capital packages tailored for GHRA operators.",
                link: "/services/gas-station-financing",
                tag: "Financing",
              },
              {
                title: "24/7 Texas Field Dispatch",
                desc: "Rapid emergency field dispatch from our Houston office for hydraulic leaks, pump shutoffs, ATG alarms, and power outages.",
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

      {/* Texas Service Radius & Regions */}
      <section className="relative w-full py-20 bg-[#f7f5f2] border-t border-b border-[#111]/8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#c62931] block mb-3">
                Texas Coverage Zone
              </span>
              <h2
                className="text-3xl sm:text-4xl font-black text-[#111] mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Serving Greater Houston &amp; Southeast Texas.
              </h2>
              <p className="text-sm text-[#111]/75 leading-relaxed mb-6">
                Our Houston branch is strategically positioned on Garden Oaks Blvd to provide fast response along I-45, I-10, US-290, and Beltway 8, with regular dispatch extending across the Gulf Coast and into Central and North Texas.
              </p>
              <div className="p-4 rounded-xl bg-white border border-[#111]/10 flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#c62931] shrink-0" />
                <div className="text-xs text-[#111]/75">
                  <strong className="text-[#111]">Houston Branch:</strong> 505 Garden Oaks Blvd, Houston, TX 77018
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5">
              {TEXAS_REGIONS.map((region, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white border border-[#111]/8 shadow-xs"
                >
                  <span className="w-2 h-2 rounded-full bg-[#c62931]" />
                  <span className="text-xs sm:text-sm font-semibold text-[#111]/80">{region}</span>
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
            Texas Industry Credentials &amp; Partner Registries
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-14 opacity-80">
            {TEXAS_ASSOCIATIONS.map((assoc) => (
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

      {/* Texas FAQs */}
      <Accordion
        eyebrow="Texas Regulatory & Contractor Knowledge"
        heading={
          <>
            Houston Petroleum <span className="text-[#c62931]">FAQs.</span>
          </>
        }
        subtext="Direct answers on TCEQ Title 30 TAC 334 requirements, GHRA partnership, and Houston contracting."
        items={TEXAS_FAQS}
        defaultOpenIds={["tx-services"]}
      />

      {/* Cross-Link Hub: Atlanta HQ */}
      <section className="py-12 bg-[#0a0a0a] text-white border-t border-white/8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold text-[#c62931] uppercase tracking-wider">
              Looking for Georgia Operations?
            </span>
            <h2 className="text-lg font-bold text-white mt-1">
              Visit our Corporate Headquarters in Atlanta, GA
            </h2>
            <p className="text-xs text-white/65">
              Corporate management, Georgia EPD compliance, and GTECA certified petroleum contracting.
            </p>
          </div>
          <Link
            href="/locations/atlanta-ga"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-[#c62931] text-xs font-bold text-white transition-colors"
          >
            <span>Explore Atlanta Location</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      <CTA />
      <ServicesBoxLinks />
    </main>
  );
}
