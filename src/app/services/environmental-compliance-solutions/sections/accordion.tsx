"use client";

import React from "react";
import Accordion, { AccordionItem } from "@/components/accordion";

const items: AccordionItem[] = [
  {
    id: "one",
    title: "Who do you serve with your environmental compliance services?",
    content:
      "The APEC Group provides certified environmental compliance services for retail gas stations, commercial fleet yards, municipal fueling depots, and wholesale fuel distribution terminals across Georgia and Texas. We manage routine monthly inspections, annual regulatory certifications, and full site environmental remediation.",
  },
  {
    id: "two",
    title: "Can you handle all compliance paperwork and permitting?",
    content:
      "The APEC Group prepares, manages, and submits all required environmental compliance documentation, operating permits, and inspection records to regulatory authorities. We interface directly with the EPA, Georgia EPD, and Texas Commission on Environmental Quality (TCEQ) to ensure continuous compliance and avoid regulatory fines.",
  },
  {
    id: "three",
    title: "Do you provide spill prevention and response?",
    content:
      "The APEC Group develops site-specific Spill Prevention, Control, and Countermeasure (SPCC) plans and delivers certified emergency spill containment services. Our teams install overfill protection devices, inspect containment sumps, and maintain rapid emergency response units to mitigate hazardous fuel release risks immediately.",
  },
  {
    id: "four",
    title: "Are your services specific to Georgia and Texas regulations?",
    content:
      "The APEC Group maintains certified compliance technicians specialized in Georgia Environmental Protection Division (EPD) Rules 391-3-15 and Texas Commission on Environmental Quality (TCEQ) Title 30 TAC Chapter 334. We ensure full alignment with state-specific underground storage tank (UST) rules, testing intervals, and reporting protocols.",
  },
  {
    id: "five",
    title: "Can you test our tanks and lines for leaks?",
    content:
      "The APEC Group performs certified tightness testing for underground storage tanks (USTs), pressurized fuel product lines, and mechanical line leak detectors (MLLD/PLLD). Using precision hydrostatic testing and digital Automatic Tank Gauge (ATG) certifications, we identify sub-surface vapor and liquid leaks before environmental contamination occurs.",
  },
];

const AccordionCompliance: React.FC = () => (
  <Accordion
    items={items}
    allowMultiple={true}
    defaultOpenIds={["one", "two"]}
    eyebrow="FAQ"
    heading={
      <>
        Environmental Compliance <span className="text-[#c62931]">FAQs.</span>
      </>
    }
    subtext="Common questions about our environmental compliance services — answered clearly."
  />
);

export default AccordionCompliance;
