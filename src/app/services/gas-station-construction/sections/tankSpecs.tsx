"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowUpRight, Wrench } from "lucide-react";
import Link from "next/link";

interface TankSpec {
  model: string;
  capacity: string;
  standard: string;
  wallType: string;
  application: string;
  source: string;
  sourceLink: string;
}

const TANK_SPECS: TankSpec[] = [
  {
    model: "Fireguard® Protected AST",
    capacity: "250 – 50,000 Gallons",
    standard: "UL 2085, STI F941, NFPA 30A",
    wallType: "Double-Wall (Thermally Insulated)",
    application:
      "Commercial fleet fueling, emergency backup generator power, and fueling sites requiring 2-hour furnace fire test endurance and ballistics impact protection.",
    source: "Fabricated by Metal Products USA",
    sourceLink: "https://www.metalproductsusa.com/",
  },
  {
    model: "Flameshield® Double-Wall AST",
    capacity: "300 – 50,000 Gallons",
    standard: "UL 142, STI F921, NFPA 30",
    wallType: "Double-Wall Welded Carbon Steel",
    application:
      "Bulk petroleum storage, distribution fleet yards, industrial diesel fueling, and agricultural fuel depots requiring interstitial monitoring without ballistics ratings.",
    source: "Fabricated by Metal Products USA",
    sourceLink: "https://www.metalproductsusa.com/",
  },
  {
    model: "Double-Wall Fiberglass UST",
    capacity: "1,000 – 60,000 Gallons",
    standard: "UL 1316, EPA 40 CFR Part 280",
    wallType: "Double-Wall FRP (Fiberglass Reinforced)",
    application:
      "High-throughput commercial gas stations, highway travel plazas, and retail C-stores requiring total corrosion resistance and continuous annular vacuum/liquid leak detection.",
    source: "APEC Turnkey Procurement & Burial",
    sourceLink: "/services/gas-station-construction",
  },
  {
    model: "Jacketed Steel UST (ACT-100®)",
    capacity: "1,000 – 50,000 Gallons",
    standard: "UL 1746, STI F894, EPA Part 280",
    wallType: "Steel Core with 100-mil Urethane Jacket",
    application:
      "High-strength retail gasoline and diesel storage combining the structural rigidity of pressure-vessel steel with dielectric corrosion protection.",
    source: "APEC Turnkey Procurement & Burial",
    sourceLink: "/services/gas-station-construction",
  },
  {
    model: "Single-Wall Standard AST",
    capacity: "250 – 30,000 Gallons",
    standard: "UL 142, NFPA 30",
    wallType: "Single-Wall Welded Carbon Steel",
    application:
      "Secondary containment dyke enclosures, industrial lubricants, non-flammable DEF fluids, and bulk agricultural fuel reserves.",
    source: "Fabricated by Metal Products USA",
    sourceLink: "https://www.metalproductsusa.com/",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function TankSpecs() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-24 sm:py-28 border-t border-[#111]/8">
      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div {...fadeUp(0)} className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#c62931]" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#c62931]">
              Engineering &amp; Tank Specifications
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <h2
                className="text-4xl sm:text-5xl font-black text-[#111] tracking-tight leading-[1.05] mb-3"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Commercial Fuel Storage Tank{" "}
                <span className="text-[#c62931]">Specification Matrix.</span>
              </h2>
              <p className="text-[#111]/60 text-base max-w-2xl leading-relaxed">
                Direct technical specifications for underground (UST) and
                aboveground (AST) storage systems installed by The APEC Group
                across Georgia and Texas, fabricated in partnership with Metal
                Products USA.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="https://www.metalproductsusa.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#f7f5f2] hover:bg-[#c62931]/10 text-xs font-bold text-[#111] hover:text-[#c62931] border border-[#111]/10 transition-colors"
              >
                <span>Visit Metal Products USA</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/glossary"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#c62931] hover:bg-[#a82229] text-xs font-bold text-white shadow-xs transition-colors"
              >
                <span>Technical Glossary</span>
              </Link>
            </div>
          </div>
          <div className="mt-8 h-px bg-[#111]/8" />
        </motion.div>

        {/* Structured Spec Table */}
        <motion.div
          {...fadeUp(0.1)}
          className="rounded-2xl border border-[#111]/10 bg-[#f7f5f2]/40 overflow-hidden shadow-xs"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-225">
              <thead>
                <tr className="border-b border-[#111]/10 bg-[#0a0a0a] text-white text-xs uppercase tracking-wider font-bold">
                  <th className="py-4 px-6">Tank Type / Model</th>
                  <th className="py-4 px-6">Capacity Range</th>
                  <th className="py-4 px-6">UL / STI Standard</th>
                  <th className="py-4 px-6">Wall Construction</th>
                  <th className="py-4 px-6">Commercial Application</th>
                  <th className="py-4 px-6 text-right">
                    Procurement / Install
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#111]/[0.07] text-sm">
                {TANK_SPECS.map((tank) => (
                  <tr
                    key={tank.model}
                    className="hover:bg-white/80 transition-colors duration-150"
                  >
                    <td className="py-5 px-6 font-bold text-[#111]">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#c62931] shrink-0" />
                        <span
                          style={{ fontFamily: "'Georgia', serif" }}
                          className="text-base font-black"
                        >
                          {tank.model}
                        </span>
                      </div>
                    </td>
                    <td className="py-5 px-6 font-semibold text-[#111]/80">
                      {tank.capacity}
                    </td>
                    <td className="py-5 px-6">
                      <span className="inline-block px-2.5 py-1 rounded-sm bg-[#c62931]/10 text-[#c62931] font-mono text-xs font-bold border border-[#c62931]/20">
                        {tank.standard}
                      </span>
                    </td>
                    <td className="py-5 px-6 text-[#111]/70 font-medium">
                      {tank.wallType}
                    </td>
                    <td className="py-5 px-6 text-[#111]/70 text-xs sm:text-sm max-w-xs leading-relaxed">
                      {tank.application}
                    </td>
                    <td className="py-5 px-6 text-right">
                      {tank.sourceLink.startsWith("http") ? (
                        <a
                          href={tank.sourceLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#c62931] hover:underline"
                        >
                          <span>{tank.source}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      ) : (
                        <Link
                          href={tank.sourceLink}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#111] hover:text-[#c62931]"
                        >
                          <span>{tank.source}</span>
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer Callout */}
          <div className="bg-[#f7f5f2] p-5 sm:p-6 border-t border-[#111]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#111]/60">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#c62931] shrink-0" />
              <span>
                All commercial tanks installed by The APEC Group satisfy federal{" "}
                <strong>EPA 40 CFR Part 280</strong>,{" "}
                <strong>Georgia EPD</strong>, and{" "}
                <strong>Texas TCEQ Title 30 TAC 334</strong> engineering
                standards.
              </span>
            </div>
            <div className="flex items-center gap-2 font-semibold text-[#111]">
              <Wrench className="w-3.5 h-3.5 text-[#c62931]" />
              <span>
                Custom capacities &amp; multi-compartment splits available upon
                engineering consultation.
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
