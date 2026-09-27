"use client";

import React from "react";
import Accordion, { AccordionItem } from "@/components/accordion";

const items: AccordionItem[] = [
  {
    id: "one",
    title: "Who do you serve?",
    content:
      "The APEC Group serves independent gas station owners, commercial fleet operators, fuel distributors, and convenience store chains across Georgia, Texas, and the Southeast. We deliver end-to-end petroleum equipment solutions, ground-up facility construction, EPA compliance testing, and 24/7 emergency dispatch services.",
  },
  {
    id: "two",
    title:
      "Do you supply petroleum products directly, or just install equipment?",
    content:
      "The APEC Group provides turnkey petroleum solutions by delivering bulk wholesale fuels, lubricants, and DEF alongside full equipment contracting. We manage underground storage tank (UST) installations, fuel dispenser systems, electronic monitoring consoles, and ongoing environmental compliance through a single accountable partner.",
  },
  {
    id: "three",
    title: "Can you help me choose the right products or equipment?",
    content:
      "Yes. Our petroleum engineering and equipment specialists evaluate site throughput, fuel chemistries, fleet profiles, and regulatory mandates to specify optimal equipment. We ensure complete compatibility across Wayne, Gilbarco, and Verifone systems while future-proofing infrastructure for alternative fuels and EV expansion.",
  },
  {
    id: "four",
    title: "Do you handle alternative fuels?",
    content:
      "The APEC Group designs, installs, and certifies fueling infrastructure compatible with high-blend biofuels, E85 ethanol, biodiesel, and renewable diesel. Our certified technicians verify tank liner compatibility, dispenser hydraulics, and leak detection systems to satisfy federal EPA and state environmental standards.",
  },
  {
    id: "five",
    title: "Can you manage compliance?",
    content:
      "The APEC Group manages comprehensive petroleum environmental compliance under federal EPA mandates, Georgia EPD rules, and Texas Commission on Environmental Quality (TCEQ) regulations. We oversee annual compliance testing, hydrostatic containment testing, ATG certifications, and agency documentation to keep stations operating penalty-free.",
  },
  {
    id: "six",
    title: "What if I have an emergency?",
    content:
      "The APEC Group operates a rapid 24/7 emergency response dispatch for fuel leaks, line ruptures, dispenser failures, and critical POS outages. Our certified hazardous-materials technicians quickly contain environmental risks, perform emergency system repairs, and restore operational retail fueling with minimal downtime.",
  },
  {
    id: "seven",
    title: "Do you handle full fueling site projects?",
    content:
      "The APEC Group acts as a licensed general contractor delivering turnkey commercial fueling facilities from raw ground to ribbon cutting. We oversee civil engineering, environmental permitting, underground storage tank burial, canopy steel erection, fuel dispenser commissioning, and final regulatory inspection sign-offs.",
  },
];

const AccordionHome: React.FC = () => (
  <Accordion
    items={items}
    allowMultiple={true}
    defaultOpenIds={["one", "two"]}
    eyebrow="FAQ"
    heading={
      <>
        Frequently Asked <span className="text-[#c62931]">Questions.</span>
      </>
    }
    subtext="Everything you need to know about working with The APEC Group."
  />
);

export default AccordionHome;
