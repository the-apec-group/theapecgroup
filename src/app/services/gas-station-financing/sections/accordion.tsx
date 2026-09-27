"use client";

import React from "react";
import Accordion, { AccordionItem } from "@/components/accordion";

const items: AccordionItem[] = [
  {
    id: "one",
    title: "Do you provide financing directly or connect us with lenders?",
    content:
      "The APEC Group partners with premier petroleum-focused financial institutions, SBA 7(a) and 504 lenders, and commercial equipment leasing partners. We connect fuel retailers directly with specialized capital providers who understand fuel inventory, tank depreciation schedules, and commercial petroleum asset valuations.",
  },
  {
    id: "two",
    title: "Can you help with both construction and equipment financing?",
    content:
      "Yes. The APEC Group structures financing solutions covering ground-up construction loans, convenience store remodeling capital, and equipment lease-to-own programs. Operators can finance new underground storage tanks (USTs), EMV-compliant fuel dispensers, electronic point-of-sale systems, and canopy re-imaging packages.",
  },
  {
    id: "three",
    title: "Where do you offer gas station financing services?",
    content:
      "The APEC Group assists fuel retailers, fleet operators, and commercial investors throughout Georgia, Texas, and across the Southeastern United States. Our lending network provides competitive regional interest rates, flexible loan terms, and tailored down-payment structures aligned with regional commercial real estate guidelines.",
  },
  {
    id: "four",
    title: "Is financing available for remodels or site upgrades?",
    content:
      "The APEC Group facilitates capital financing for convenience store interior remodels, EMV dispenser compliance retrofits, EV charging station additions, and mandated UST environmental upgrades. Flexible equipment loans allow operators to modernize retail assets without exhausting working capital reserves.",
  },
  {
    id: "five",
    title: "How quickly can financing be arranged?",
    content:
      "Equipment financing approvals often close within 48 to 72 hours, while comprehensive ground-up construction loans and SBA financing typically require 30 to 60 days. The APEC Group accelerates application processing by supplying pre-approved equipment quotes, project specifications, and construction schedules.",
  },
];

const AccordionFinancing: React.FC = () => (
  <Accordion
    items={items}
    allowMultiple={true}
    defaultOpenIds={["one", "two"]}
    eyebrow="FAQ"
    heading={
      <>
        Gas Station Financing <span className="text-[#c62931]">FAQs.</span>
      </>
    }
    subtext="Common questions about our financing solutions — answered clearly."
  />
);

export default AccordionFinancing;
