import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, ArrowUpRight, ShieldCheck, Building2 } from "lucide-react";
import CTA from "@/components/cta";
import OrganizationSchema from "@/components/schema/OrganizationSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Regional Locations | Atlanta, GA & Houston, TX | The APEC Group",
  description:
    "Explore The APEC Group's regional petroleum contracting hubs: Atlanta/Tucker, GA corporate headquarters and Houston, TX branch office. Licensed general contractors across Georgia, Texas, and the Southeast.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/locations",
  },
  openGraph: {
    title: "Regional Locations | Atlanta & Houston | The APEC Group",
    description:
      "Dual operational hubs in Tucker, GA and Houston, TX providing turnkey gas station construction, environmental compliance, and commercial fuel storage tanks.",
    type: "website",
    url: "https://www.theapecgroup.com/locations",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
        width: 1200,
        height: 630,
        alt: "The APEC Group Regional Locations — Atlanta, GA & Houston, TX",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Regional Locations | Atlanta, GA & Houston, TX | The APEC Group",
    description:
      "Dual operational hubs in Tucker, GA and Houston, TX providing turnkey gas station construction, environmental compliance, and commercial fuel storage tanks.",
    images: ["https://www.theapecgroup.com/images/apec-og-image.png"],
  },
};

export default function LocationsHubPage() {
  return (
    <main className="flex flex-col bg-white text-[#111] overflow-hidden">
      <OrganizationSchema />
      <BreadcrumbSchema
        id="locations-breadcrumb-schema"
        items={[
          { name: "Home", url: "/" },
          { name: "Locations", url: "/locations" },
        ]}
      />
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-[#0a0a0a] text-white pt-40 pb-20 lg:pt-48 lg:pb-28">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-[#c62931] opacity-20 blur-[140px] pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#c62931] to-transparent z-20" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/6 border border-white/10 text-xs font-bold text-white/80 uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-[#c62931]" />
            Dual-State Operational Coverage
          </div>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.05] max-w-4xl mx-auto mb-6"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Regional Operational <span className="text-[#c62931]">Hubs.</span>
          </h1>
          <p className="text-white/75 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            The APEC Group anchors its commercial petroleum contracting from two fully equipped regional headquarters in Georgia and Texas, providing prompt technician mobilization, municipal regulatory expertise, and dedicated project management.
          </p>
        </div>
      </section>

      {/* Two Regional Hubs Grid */}
      <section className="py-24 bg-[#f7f5f2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Atlanta / Georgia Card */}
            <div className="group relative flex flex-col justify-between rounded-3xl border border-[#111]/8 hover:border-[#c62931]/60 bg-white p-8 sm:p-12 transition-all duration-500 hover:shadow-2xl overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#c62931] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-300" />
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#c62931]/10 text-[#c62931] border border-[#c62931]/20">
                      <Building2 className="w-6 h-6" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="text-[10px] font-bold tracking-widest uppercase text-[#c62931]">
                        Corporate Headquarters
                      </span>
                      <h2
                        className="text-2xl sm:text-3xl font-black text-[#111] group-hover:text-[#c62931] transition-colors"
                        style={{ fontFamily: "'Georgia', serif" }}
                      >
                        Atlanta, Georgia
                      </h2>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#f7f5f2] border border-[#111]/8 text-[#111]/70">
                    Est. 1989
                  </span>
                </div>

                <p className="text-sm text-[#111]/70 leading-relaxed mb-6">
                  Our corporate headquarters in Tucker, GA oversees turnkey gas station construction, Georgia EPD Rules 391-3-15 compliance, Wayne forecourt automation, and commercial tank installations across Metro Atlanta, North Georgia, and statewide.
                </p>

                <div className="space-y-3 py-6 border-t border-b border-[#111]/6 text-xs text-[#111]/75 mb-8">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#c62931] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>4732-E North Royal Atlanta Drive, Tucker, GA 30084</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#c62931] shrink-0" aria-hidden="true" />
                    <span className="font-semibold text-[#111]">(404) 472-9200 / (855) 444-2732</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#c62931] shrink-0" aria-hidden="true" />
                    <span>Georgia EPD Certified • GTECA, GACS, ARA &amp; GOA Member</span>
                  </div>
                </div>
              </div>

              <div>
                <Link
                  href="/locations/atlanta-ga"
                  className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl bg-[#0a0a0a] group-hover:bg-[#c62931] text-white font-bold text-xs tracking-wider uppercase transition-colors"
                >
                  <span>Explore Atlanta Hub &amp; Services</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Houston / Texas Card */}
            <div className="group relative flex flex-col justify-between rounded-3xl border border-[#111]/8 hover:border-[#c62931]/60 bg-white p-8 sm:p-12 transition-all duration-500 hover:shadow-2xl overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#c62931] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-300" />
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#c62931]/10 text-[#c62931] border border-[#c62931]/20">
                      <Building2 className="w-6 h-6" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="text-[10px] font-bold tracking-widest uppercase text-[#c62931]">
                        Texas Regional Branch
                      </span>
                      <h2
                        className="text-2xl sm:text-3xl font-black text-[#111] group-hover:text-[#c62931] transition-colors"
                        style={{ fontFamily: "'Georgia', serif" }}
                      >
                        Houston, Texas
                      </h2>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#f7f5f2] border border-[#111]/8 text-[#111]/70">
                    GHRA Partner
                  </span>
                </div>

                <p className="text-sm text-[#111]/70 leading-relaxed mb-6">
                  Our Houston branch provides full-spectrum petroleum contracting, TCEQ Title 30 TAC Chapter 334 environmental testing, Wayne dispenser maintenance, and commercial fuel storage tanks across Harris County, Southeast Texas, and the Gulf Coast.
                </p>

                <div className="space-y-3 py-6 border-t border-b border-[#111]/6 text-xs text-[#111]/75 mb-8">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#c62931] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>505 Garden Oaks Blvd, Houston, TX 77018</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#c62931] shrink-0" aria-hidden="true" />
                    <span className="font-semibold text-[#111]">(855) 444-2732</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#c62931] shrink-0" aria-hidden="true" />
                    <span>TCEQ Chapter 334 Certified • GHRA &amp; TFFA Preferred Vendor</span>
                  </div>
                </div>
              </div>

              <div>
                <Link
                  href="/locations/houston-tx"
                  className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl bg-[#0a0a0a] group-hover:bg-[#c62931] text-white font-bold text-xs tracking-wider uppercase transition-colors"
                >
                  <span>Explore Houston Hub &amp; Services</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
