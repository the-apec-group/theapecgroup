"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

type TeamMember = {
  name: string;
  title: string;
  initials: string;
  description?: string;
};

const teamMembers: TeamMember[] = [
  { 
    name: 'Mehboob "Ali" Husain', 
    title: "President", 
    initials: "MH",
    description: "Guiding APEC with decades of industry expertise and a steadfast commitment to delivering premium petroleum solutions."
  },
  { 
    name: "Mavis Brown", 
    title: "Controller", 
    initials: "MB",
    description: "Overseeing all financial operations and ensuring sustainable growth across our Georgia and Texas divisions."
  },
  { name: "Earl Sego", title: "VP of Construction", initials: "ES" },
  { name: "Ron Brown", title: "Service Manager", initials: "RB" },
  { name: "Dami Ajasa", title: "Operations Manager", initials: "DA" },
  { name: "Jorge Salazar", title: "COO Imaging & Canopies", initials: "JS" },
  { name: "Walid Bayoumi", title: "Sales Executive", initials: "WB" },
  { name: "Rani Sonpari", title: "Customer Care", initials: "RS" },
  { name: "Billy Boulware", title: "Asst. Service Manager", initials: "BB" },
  { name: "Peggy Hulka", title: "POS Manager", initials: "PH" },
  { name: "Michael Henning", title: "Parts Specialist", initials: "MH" },
  { name: "Wade LeComte", title: "Commercial Sales Executive", initials: "WL" },
];

const TeamPage: React.FC = () => {
  const execs = teamMembers.slice(0, 2);
  const others = teamMembers.slice(2);

  return (
    <section className="relative w-full overflow-hidden bg-[#f7f5f2] py-32">
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage: `radial-gradient(circle, #c6293120 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[260px] bg-[#c62931] opacity-[0.06] blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c62931]/40 to-transparent" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div {...fadeUp(0)} className="mb-14">
          <div className="flex items-center gap-2 mb-5">
            <span className="w-2 h-2 rounded-full bg-[#c62931]" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#c62931]/60">
              Our People
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              className="text-5xl lg:text-6xl font-black text-[#111] leading-[1.0] tracking-tight"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Meet a Few of Our <span className="text-[#c62931]">Leaders.</span>
            </h2>
            <p className="text-[#111]/40 text-base max-w-md leading-relaxed lg:text-right">
              100% privately owned and operated — committed to excellence across
              every project.
            </p>
          </div>
          <div className="mt-10 h-px bg-[#111]/[0.08]" />
        </motion.div>

        {/* Top Executives (Typography Focus) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {execs.map((member, i) => (
            <motion.div
              key={member.name}
              {...fadeUp(0.08 + i * 0.08)}
              className="group relative flex flex-col p-10 lg:p-12 border border-[#111]/[0.08] hover:border-[#c62931]/40 bg-white rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl"
            >
              {/* Decorative Background */}
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br from-[#c62931]/5 to-[#c62931]/0 rounded-full blur-3xl group-hover:bg-[#c62931]/10 transition-colors duration-700 pointer-events-none" />
              
              {/* Red left-edge reveal */}
              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#c62931] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-500 ease-out z-10" />

              <div className="flex items-center gap-6 mb-8">
                {/* Monogram Avatar */}
                <div className="flex-shrink-0 flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#c62931] to-[#8b1c22] text-white shadow-xl shadow-[#c62931]/20 group-hover:shadow-[#c62931]/40 transition-shadow duration-500">
                  <span className="text-2xl font-black tracking-wider" style={{ fontFamily: "'Georgia', serif" }}>
                    {member.initials}
                  </span>
                </div>
                
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#c62931] mb-2">
                    {member.title}
                  </span>
                  <h3
                    className="text-3xl font-black text-[#111] tracking-tight"
                    style={{ fontFamily: "'Georgia', serif" }}
                  >
                    {member.name}
                  </h3>
                </div>
              </div>
              
              <p className="text-[#111]/50 leading-relaxed text-sm max-w-sm mt-auto">
                {member.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Team divider */}
        <motion.div {...fadeUp(0.1)} className="flex items-center gap-4 mb-10">
          <div className="flex-1 h-px bg-[#111]/[0.08]" />
          <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#111]/40">
            Operations & Sales Team
          </span>
          <div className="flex-1 h-px bg-[#111]/[0.08]" />
        </motion.div>

        {/* Other Team Members */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {others.map((member, i) => (
            <motion.div
              key={member.name}
              {...fadeUp(0.1 + (i % 4) * 0.05)}
              className="group relative flex items-center gap-5 border border-[#111]/[0.05] hover:border-[#c62931]/30 bg-white/70 hover:bg-white rounded-2xl p-5 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(198,41,49,0.06)] overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#c62931]/0 via-[#c62931]/[0.02] to-[#c62931]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />

              {/* Avatar Monogram */}
              <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-[#f7f5f2] group-hover:bg-[#c62931]/10 text-[#111]/40 group-hover:text-[#c62931] transition-colors duration-300">
                <span className="text-sm font-bold tracking-wider" style={{ fontFamily: "'Georgia', serif" }}>
                  {member.initials}
                </span>
              </span>

              {/* Text */}
              <div className="min-w-0 flex flex-col justify-center">
                <h3
                  className="text-base font-bold text-[#111] group-hover:text-[#c62931] truncate tracking-tight transition-colors duration-300"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  {member.name}
                </h3>
                <p className="text-[10px] font-bold text-[#111]/40 mt-1 tracking-widest uppercase truncate">
                  {member.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#111]/10 to-transparent" />
    </section>
  );
};

export default TeamPage;
