"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Clock, ShieldCheck, ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/contactForm";
import CheckmarkBadge from "@/components/checkmarkBadge";
import { fadeUp } from "@/lib/animations";

const badges = [
  "Gas station construction planning and estimates",
  "Environmental compliance support (UST/AST)",
  "Fuel tank repairs, replacement, or transfers",
  "Financing options for petroleum projects",
  "Equipment installation (canopies, pumps, dispensers)",
  "Convenience store remodeling",
];

const directContacts = [
  {
    icon: Phone,
    label: "Direct Phone",
    value: "855-444-2732",
    subtext: "Mon–Fri 8am–5pm · 24/7 Emergency Dispatch",
    href: "tel:8554442732",
  },
  {
    icon: Mail,
    label: "Email Inquiries",
    value: "Sales@TheAPECgroup.com",
    subtext: "Guaranteed response within one business day",
    href: "mailto:Sales@TheAPECgroup.com",
  },
  {
    icon: Clock,
    label: "Office Hours",
    value: "Monday – Friday, 8:00 AM – 5:00 PM EST",
    subtext: "Atlanta, GA (HQ) & Houston, TX Regional Branch",
    href: null,
  },
];

const MainContact: React.FC = () => (
  <section id="MainContactForm" className="relative w-full overflow-hidden bg-[#f7f5f2] py-16 sm:py-20 lg:py-24">
    {/* Dot grid */}
    <div
      className="absolute inset-0 opacity-[0.45]"
      style={{
        backgroundImage: `radial-gradient(circle, #c6293120 1px, transparent 1px)`,
        backgroundSize: "32px 32px",
      }}
    />

    {/* Ambient glow */}
    <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-[#c62931] opacity-[0.06] blur-[120px] pointer-events-none rounded-full" />

    {/* Top border */}
    <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#c62931]/40 to-transparent" />

    <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-12 gap-12 xl:gap-16 items-start">
        {/* Left — Direct Contact Info & Capabilities */}
        <motion.div {...fadeUp(0)} className="lg:col-span-5 flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#c62931]" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#c62931]/80">
              Direct Contact
            </span>
          </div>

          <h2
            className="text-4xl sm:text-5xl font-black text-[#111] leading-[1.1] tracking-tight mb-4"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Speak Directly With <span className="text-[#c62931]">Our Experts.</span>
          </h2>

          <p className="text-[#111]/65 text-sm sm:text-base leading-relaxed mb-8">
            No call centers or runarounds. Connect with experienced petroleum equipment specialists ready to help with equipment sales, construction, financing, or compliance.
          </p>

          {/* Quick contact channels */}
          <div className="flex flex-col gap-3 mb-8">
            {directContacts.map(({ icon: Icon, label, value, subtext, href }) => {
              const content = (
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#111]/8 hover:border-[#c62931]/40 shadow-xs hover:shadow-md transition-all duration-300 group">
                  <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#c62931]/10 text-[#c62931] shrink-0 mt-0.5 group-hover:bg-[#c62931] group-hover:text-white transition-colors duration-300">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#111]/60 mb-0.5">
                      {label}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-[#111] group-hover:text-[#c62931] transition-colors duration-200 truncate">
                      {value}
                    </span>
                    <span className="text-xs text-[#111]/65 mt-0.5">
                      {subtext}
                    </span>
                  </div>
                  {href && (
                    <ArrowUpRight className="w-4 h-4 text-[#111]/40 group-hover:text-[#c62931] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  )}
                </div>
              );

              return href ? (
                <a key={label} href={href}>
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              );
            })}
          </div>

          {/* What We Can Help With Badges */}
          <div className="pt-6 border-t border-[#111]/8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#111]/60 mb-3 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#c62931]" aria-hidden="true" />
              What We Specialize In
            </p>
            <div className="space-y-2.5">
              {badges.map((text, i) => (
                <CheckmarkBadge key={i} text={text} />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right — Contact Form */}
        <motion.div {...fadeUp(0.12)} className="lg:col-span-7">
          <div className="border border-[#111]/8 bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#c62931]" />
              <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#c62931]/80">
                Send a Message
              </span>
            </div>
            <h2
              className="text-3xl sm:text-4xl font-black text-[#111] tracking-tight mb-2"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Request a <span className="text-[#c62931]">Free Consultation.</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#111]/65 mb-6">
              Fill out the form below and an APEC project manager will contact you within one business day.
            </p>
            <ContactForm />
          </div>
        </motion.div>
      </div>
    </div>

    {/* Bottom border */}
    <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#111]/10 to-transparent" />
  </section>
);

export default MainContact;
