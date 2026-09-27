"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, CheckCircle2 } from "lucide-react";

interface PartnerBrand {
  name: string;
  role: string;
  logo: string;
  description: string;
  products: string[];
}

const partners: PartnerBrand[] = [
  {
    name: "Wayne Fueling Systems",
    role: "Authorized Distributor & Certified Installer",
    logo: "/logos/Auth_Dis/Auth_Dis_Wayne3.webp",
    description:
      "Authorized distributor and certified installer of Wayne Ovation® and Helix® commercial fuel dispensers, secure forecourt EMV payment terminals, and automated multi-fuel blending systems.",
    products: [
      "Ovation® & Helix® Dispensers",
      "EMV Forecourt Terminals",
      "Fuel Blending Systems",
    ],
  },
  {
    name: "OPW Retail Fueling",
    role: "Certified Equipment Distributor",
    logo: "/logos/Auth_Dis/Auth_Dis_OPW.webp",
    description:
      "Certified distributor for OPW underground containment sumps, watertight entry boots, mechanical emergency shear valves, and automatic shutoff dispensing nozzles.",
    products: [
      "Containment Sumps (UDC & STP)",
      "Emergency Shear Valves",
      "11B® Dispensing Nozzles",
    ],
  },
  {
    name: "Verifone",
    role: "Authorized POS & Forecourt Partner",
    logo: "/logos/Auth_Dis/Auth_Dis_Verifone.webp",
    description:
      "Authorized solutions partner and certified technician for Verifone Commander Site Controller, outdoor EMV-compliant payment systems, and forecourt POS integrations.",
    products: [
      "Commander Site Controller",
      "Outdoor EMV Chip Readers",
      "Forecourt Cloud Integrations",
    ],
  },
  {
    name: "Franklin Fueling Systems",
    role: "Certified Distributor & Piping Installer",
    logo: "/logos/Auth_Dis/Auth_Dis_Franklin.webp",
    description:
      "Certified installer and distributor for FE Petro® submersible turbine pumps (STP), APT™ flexible secondary containment piping, and electronic line leak detection sensors.",
    products: [
      "FE Petro® Submersible Pumps",
      "APT™ Flexible Piping",
      "Line Leak Detection Probes",
    ],
  },
  {
    name: "Dover Fueling Solutions (DFS)",
    role: "Enterprise Technology Partner",
    logo: "/logos/Auth_Dis/Auth_Dis_Dover.webp",
    description:
      "Authorized partner for enterprise retail forecourt automation, ProGauge tank gauge telemetry, and cloud-connected fuel dispenser diagnostics.",
    products: [
      "ProGauge ATG Systems",
      "Forecourt Fleet Telemetry",
      "Automated Tank Monitoring",
    ],
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

const Hero2: React.FC = () => (
  <section className="relative w-full overflow-hidden bg-[#f7f5f2] py-24 sm:py-28">
    {/* Dot grid */}
    <div
      className="absolute inset-0 opacity-[0.45]"
      style={{
        backgroundImage: `radial-gradient(circle, #c6293120 1px, transparent 1px)`,
        backgroundSize: "32px 32px",
      }}
    />

    {/* Ambient glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[260px] bg-[#c62931] opacity-[0.05] blur-[120px] pointer-events-none rounded-full" />

    {/* Top border */}
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c62931]/40 to-transparent" />

    <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div {...fadeUp(0)} className="mb-14">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-[#c62931]" />
          <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#c62931]">
            Authorized Manufacturer Partnerships
          </span>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#111] tracking-tight leading-[1.05]"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Authorized Distributor &amp; <br className="hidden sm:block" />
            <span className="text-[#c62931]">Certified Installer.</span>
          </h2>
          <p className="text-[#111]/60 text-base max-w-xl leading-relaxed">
            The APEC Group is an authorized distributor and certified installer of Wayne fuel dispensers, OPW containment systems, Verifone POS site controllers, and Franklin Fueling submersible pumping infrastructure across Georgia and Texas.
          </p>
        </div>
        <div className="mt-10 h-px bg-[#111]/[0.08]" />
      </motion.div>

      {/* Partner Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {partners.map((partner, index) => (
          <motion.article
            key={partner.name}
            {...fadeUp(0.08 + index * 0.06)}
            className="group relative rounded-2xl bg-white border border-[#111]/[0.08] hover:border-[#c62931]/50 p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-xl"
          >
            <div>
              {/* Card Top: Logo & Role Badge */}
              <div className="flex items-center justify-between gap-4 mb-6 pb-6 border-b border-[#111]/[0.06]">
                <div className="h-14 w-40 relative flex items-center">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width={180}
                    height={60}
                    className="max-h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#c62931]/10 text-[#c62931] text-[11px] font-bold tracking-wide uppercase">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Certified
                </span>
              </div>

              {/* Partner Name & Role */}
              <h3
                className="text-xl font-black text-[#111] group-hover:text-[#c62931] transition-colors duration-200 mb-1"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                {partner.name}
              </h3>
              <p className="text-xs font-bold uppercase tracking-wider text-[#111]/45 mb-4">
                {partner.role}
              </p>

              {/* Contextual Description */}
              <p className="text-sm text-[#111]/70 leading-relaxed mb-6">
                {partner.description}
              </p>
            </div>

            {/* Key Product Tags */}
            <div className="pt-4 border-t border-[#111]/[0.06]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#111]/40 mb-2.5">
                Key Certified Equipment:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {partner.products.map((prod) => (
                  <span
                    key={prod}
                    className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-[#f7f5f2] text-[#111]/75 font-medium border border-[#111]/[0.05]"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#c62931]" />
                    {prod}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}

        {/* 6th Card: Turnkey Integration Summary */}
        <motion.div
          {...fadeUp(0.4)}
          className="relative rounded-2xl bg-[#0a0a0a] text-white p-7 flex flex-col justify-between border border-white/10 shadow-xl overflow-hidden"
        >
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
                                linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
              backgroundSize: "32px 32px",
            }}
          />
          <div className="relative z-10">
            <span className="inline-flex items-center px-3 py-1 rounded-lg bg-[#c62931]/20 text-[#c62931] text-[11px] font-bold tracking-wide uppercase mb-6 border border-[#c62931]/30">
              One-Stop-Shop Execution
            </span>
            <h3
              className="text-2xl font-black text-white mb-3"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Single-Source Manufacturer Integration
            </h3>
            <p className="text-sm text-white/60 leading-relaxed mb-6">
              Instead of coordinating multiple independent sales reps and service mechanics, The APEC Group delivers factory-backed warranties, rapid warranty parts replacement, and factory-certified commissioning directly under our general contracting umbrella.
            </p>
          </div>

          <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/40">
            <span>Georgia &amp; Texas Regional Service</span>
            <span className="font-bold text-[#c62931]">35+ Years Certified</span>
          </div>
        </motion.div>
      </div>

      {/* Divider */}
      <div className="mt-16 h-px bg-[#111]/[0.08]" />
    </div>

    {/* Bottom border */}
    <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#111]/10 to-transparent" />
  </section>
);

export default Hero2;
