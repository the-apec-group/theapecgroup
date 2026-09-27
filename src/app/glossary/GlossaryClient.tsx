"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  BookOpen,
  ShieldCheck,
  Check,
  Copy,
  Layers,
  ArrowRight,
  Filter,
} from "lucide-react";
import Link from "next/link";
import { GLOSSARY_TERMS, GlossaryTerm } from "@/components/schema/GlossarySchema";

const CATEGORIES = [
  "All",
  "Storage Tanks & Piping",
  "Environmental Regulations",
  "Monitoring & Testing",
  "Electrical & Construction",
] as const;

type Category = (typeof CATEGORIES)[number];

export default function GlossaryClient() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const filteredTerms = useMemo(() => {
    return GLOSSARY_TERMS.filter((term) => {
      const matchesCategory =
        selectedCategory === "All" || term.category === selectedCategory;
      const q = search.toLowerCase().trim();
      const matchesSearch =
        !q ||
        term.acronym.toLowerCase().includes(q) ||
        term.term.toLowerCase().includes(q) ||
        term.definition.toLowerCase().includes(q) ||
        term.standards.some((s) => s.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  const handleCopy = (slug: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  const getServiceLink = (category: string) => {
    switch (category) {
      case "Storage Tanks & Piping":
        return {
          href: "/services/gas-station-construction",
          label: "Explore Tank Construction",
        };
      case "Environmental Regulations":
        return {
          href: "/services/environmental-compliance-solutions",
          label: "View Compliance Solutions",
        };
      case "Monitoring & Testing":
        return {
          href: "/services/environmental-compliance-solutions",
          label: "Schedule Sump & Tank Testing",
        };
      case "Electrical & Construction":
        return {
          href: "/services/gas-station-electrical",
          label: "View Electrical Services",
        };
      default:
        return {
          href: "/services",
          label: "View All Petroleum Services",
        };
    }
  };

  return (
    <div className="w-full">
      {/* Control Bar: Search & Category Pills */}
      <div className="bg-white border border-[#111]/[0.08] rounded-2xl p-6 sm:p-8 shadow-sm mb-12">
        <div className="flex flex-col lg:flex-row gap-6 items-stretch lg:items-center justify-between">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#111]/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by acronym (UST, AST, SPCC), term, or regulatory code..."
              aria-label="Search technical terms"
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-[#111]/15 bg-[#f7f5f2]/40 text-[#111] placeholder-[#111]/45 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#c62931]/30 focus:border-[#c62931] transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#111]/40 hover:text-[#c62931] transition-colors"
              >
                Clear
              </button>
            )}
          </div>

          {/* Result counter */}
          <div className="text-xs sm:text-sm font-semibold text-[#111]/50 flex items-center gap-2 whitespace-nowrap px-1">
            <Filter className="w-4 h-4 text-[#c62931]" />
            Showing{" "}
            <span className="font-bold text-[#111]">
              {filteredTerms.length}
            </span>{" "}
            of {GLOSSARY_TERMS.length} terms
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 pt-6 mt-6 border-t border-[#111]/[0.08]">
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            const count =
              category === "All"
                ? GLOSSARY_TERMS.length
                : GLOSSARY_TERMS.filter((t) => t.category === category).length;

            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`text-xs sm:text-sm font-medium px-4 py-2 rounded-xl transition-all duration-200 flex items-center gap-2 ${
                  isSelected
                    ? "bg-[#c62931] text-white shadow-md shadow-[#c62931]/20 font-semibold"
                    : "bg-[#f7f5f2] text-[#111]/70 hover:bg-[#111]/[0.06] hover:text-[#111]"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-md ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-[#111]/10 text-[#111]/60"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Terms Grid */}
      <AnimatePresence mode="popLayout">
        {filteredTerms.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center py-20 px-6 bg-white rounded-2xl border border-dashed border-[#111]/15"
          >
            <BookOpen className="w-12 h-12 text-[#c62931]/40 mx-auto mb-4" />
            <h3
              className="text-2xl font-black text-[#111] mb-2"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              No matching technical terms found
            </h3>
            <p className="text-sm text-[#111]/50 max-w-md mx-auto mb-6">
              No definitions matched &ldquo;{search}&rdquo; within{" "}
              {selectedCategory === "All"
                ? "all categories"
                : selectedCategory}
              . Try searching for related acronyms like UST, AST, ATG, or TCEQ.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="px-6 py-2.5 bg-[#c62931] text-white text-sm font-semibold rounded-xl hover:bg-[#a82229] transition-colors"
            >
              Reset Filters
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredTerms.map((item) => {
              const service = getServiceLink(item.category);
              const isCopied = copiedSlug === item.slug;

              return (
                <motion.article
                  layout
                  key={item.slug}
                  id={item.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="relative rounded-2xl bg-white border border-[#111]/[0.08] hover:border-[#c62931]/40 hover:shadow-lg transition-all duration-300 p-7 flex flex-col justify-between group"
                >
                  {/* Top: Header & Badges */}
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex flex-wrap items-center gap-2">
                        {/* Acronym Badge */}
                        <span className="inline-flex items-center px-3 py-1 rounded-lg bg-[#c62931]/10 text-[#c62931] text-xs font-black tracking-wide uppercase border border-[#c62931]/20">
                          {item.acronym}
                        </span>
                        {/* Category Tag */}
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#111]/[0.04] text-[#111]/60 text-xs font-medium">
                          <Layers className="w-3 h-3 text-[#111]/40" />
                          {item.category}
                        </span>
                      </div>

                      {/* Copy Definition Button */}
                      <button
                        onClick={() =>
                          handleCopy(
                            item.slug,
                            `${item.term} (${item.acronym}): ${item.definition}`
                          )
                        }
                        title="Copy exact definition for citation"
                        aria-label={`Copy definition for ${item.term}`}
                        className="flex items-center gap-1 text-[11px] font-semibold text-[#111]/40 hover:text-[#c62931] p-1.5 rounded-lg border border-transparent hover:border-[#c62931]/20 hover:bg-[#c62931]/5 transition-all"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-600 font-bold">
                              Copied!
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Cite</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Term Title */}
                    <h2
                      className="text-2xl font-black text-[#111] group-hover:text-[#c62931] transition-colors duration-200 leading-tight mb-3"
                      style={{ fontFamily: "'Georgia', serif" }}
                    >
                      {item.term}
                    </h2>

                    {/* Direct Answer Definition */}
                    <div className="relative mb-5 p-4 rounded-xl bg-[#f7f5f2]/80 border-l-[3px] border-[#c62931]">
                      <p className="text-xs uppercase tracking-wider font-bold text-[#c62931]/75 mb-1.5 flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Authoritative Direct Definition
                      </p>
                      <p className="text-[#111]/80 text-sm sm:text-base leading-relaxed">
                        {item.definition}
                      </p>
                    </div>

                    {/* Standards & Referenced Codes */}
                    <div className="mb-6">
                      <p className="text-[11px] font-bold tracking-wider uppercase text-[#111]/40 mb-2">
                        Referenced Standards & Codes:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {item.standards.map((std) => (
                          <span
                            key={std}
                            className="text-[11px] font-mono px-2 py-1 rounded bg-[#111]/[0.04] text-[#111]/70 border border-[#111]/[0.06]"
                          >
                            {std}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom: Related Service Link */}
                  <div className="pt-4 border-t border-[#111]/[0.08] flex items-center justify-between">
                    <span className="text-xs text-[#111]/40 font-medium">
                      APEC Professional Implementation
                    </span>
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#c62931] hover:text-[#a82229] transition-colors group/link"
                    >
                      <span>{service.label}</span>
                      <ArrowRight className="w-3 h-3 transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
