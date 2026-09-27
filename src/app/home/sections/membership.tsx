"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, CheckCircle2, MapPin, Phone, Building2, ExternalLink } from "lucide-react";
import { associations } from "../components/associations";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const MembershipGrid = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden bg-[#f7f5f2] py-24"
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage: `radial-gradient(circle, #c6293120 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c62931]/40 to-transparent" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#c62931]" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#c62931]">
              Industry Memberships &amp; Trade Accreditations
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <h2
                className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#111] leading-[1.0] tracking-tight"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Proud Member of Leading <span className="text-[#c62931]">Petroleum Networks.</span>
              </h2>
              <p className="text-[#111]/60 text-base max-w-2xl mt-3 leading-relaxed">
                The APEC Group operates in active, certified standing across major national and regional petroleum associations, convenience store cooperatives, and environmental contractor councils.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#111]/70 bg-white/80 border border-[#111]/10 px-4 py-2.5 rounded-xl shadow-sm">
              <ShieldCheck className="w-4 h-4 text-[#c62931]" />
              <span>Verified Entity Registry</span>
            </div>
          </div>
          <div className="mt-8 h-px bg-[#111]/[0.08]" />
        </motion.div>

        {/* Association Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          {associations.map((assoc) => (
            <motion.div key={assoc.code} variants={itemVariants} className="h-full">
              <Link
                href={assoc.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between h-full p-5 sm:p-6 rounded-2xl bg-white border border-[#111]/[0.08] shadow-sm hover:shadow-md hover:border-[#c62931]/30 transition-all duration-300"
              >
                <div>
                  <div className="h-20 flex items-center justify-center p-2 mb-4 bg-[#f7f5f2]/50 rounded-xl group-hover:bg-[#f7f5f2] transition-colors">
                    <Image
                      src={assoc.src}
                      alt={assoc.alt}
                      width={180}
                      height={70}
                      className="object-contain max-h-16 w-auto"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-bold text-sm text-[#111] group-hover:text-[#c62931] transition-colors">
                      {assoc.code}
                    </span>
                    <span className="text-[10px] font-semibold text-[#111]/50 uppercase tracking-wider">
                      {assoc.region}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#111]/80 leading-snug mb-3">
                    {assoc.name}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#111]/[0.06] flex items-center justify-between text-[11px]">
                  <span className="text-[#c62931] font-semibold">
                    {assoc.standing}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#111]/30 group-hover:text-[#c62931] transition-colors" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Directory Corroboration & NAP Verification Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 rounded-2xl bg-white border border-[#111]/10 p-6 sm:p-8 shadow-sm"
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-[#111]/[0.08]">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#c62931] uppercase tracking-wider mb-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>Entity Corroboration &amp; Authoritative Directories</span>
              </div>
              <h3 className="text-lg sm:text-xl font-black text-[#111]">
                Atlanta Petroleum Equipment Company Inc. <span className="font-normal text-[#111]/60">d/b/a The APEC Group</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#111]/60 mt-1 max-w-3xl">
                The APEC Group maintains verifiable directory listings across PEI, GACS, GHRA, TFFA, ARA, GOA, and GTECA. All regional petroleum installations, UST closures, and dispenser upgrades conform strictly to state EPD and TCEQ licensing standards.
              </p>
            </div>
            <div className="flex-shrink-0 flex items-center gap-2">
              <span className="inline-block px-3 py-1.5 rounded-lg bg-[#c62931]/10 text-[#c62931] font-mono text-xs font-bold border border-[#c62931]/20">
                Founded 1989 &bull; 35+ Years Active
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6 text-xs text-[#111]/70">
            <div className="flex items-start gap-3">
              <Building2 className="w-4 h-4 text-[#c62931] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-[#111] font-bold text-sm mb-0.5">Corporate Headquarters (Georgia)</strong>
                <p>4732-E North Royal Atlanta Drive, Tucker, GA 30084</p>
                <div className="flex items-center gap-1.5 mt-1 font-semibold text-[#111]">
                  <Phone className="w-3.5 h-3.5 text-[#c62931]" />
                  <a href="tel:8554442732" className="hover:text-[#c62931] transition-colors">(855) 444-2732</a>
                  <span className="text-[#111]/30">|</span>
                  <a href="tel:4044729200" className="hover:text-[#c62931] transition-colors">(404) 472-9200</a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#c62931] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-[#111] font-bold text-sm mb-0.5">Texas Regional Service Coverage</strong>
                <p>505 Garden Oaks Blvd, Houston, TX 77018</p>
                <div className="flex items-center gap-1.5 mt-1 font-semibold text-[#111]">
                  <Phone className="w-3.5 h-3.5 text-[#c62931]" />
                  <a href="tel:8554442732" className="hover:text-[#c62931] transition-colors">(855) 444-2732</a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-[#c62931] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-[#111] font-bold text-sm mb-0.5">Licensing &amp; Certified Disciplines</strong>
                <p>Certified UST/AST Installation, Cathodic Protection, Stage I/II Vapor Recovery, and Wayne / Verifone Forecourt Automation.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#111]/10 to-transparent" />
    </section>
  );
};

export default MembershipGrid;

