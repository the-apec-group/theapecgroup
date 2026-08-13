"use client";

import React from "react";
import Accordion, { AccordionItem } from "@/components/accordion";

const items: AccordionItem[] = [
  {
    id: "one",
    title: "Do you handle permits and compliance?",
    content:
      "Yes — we manage the full permitting process from application through final inspection, including coordination with local fire marshals, environmental agencies, and zoning authorities. You won't need a separate permitting consultant.",
  },
  {
    id: "two",
    title: "Can you design and build the entire station?",
    content:
      "Absolutely — we handle design, permitting, construction, and final inspection as a single project. That means one point of contact and one team accountable for the whole build, rather than managing separate contractors for each phase.",
  },
  {
    id: "three",
    title: "Where do you provide these services?",
    content: "We provide full fueling site construction services across Georgia and Texas. Whether you are building a new station in the heart of Atlanta or expanding your footprint into Houston, our teams are equipped and licensed to handle your project.",
  },
  {
    id: "four",
    title: "Do you build canopies and convenience store structures too?",
    content:
      "Yes, we handle complete fueling site construction. This includes not just the underground tanks and dispensers, but also the full canopy installation and the complete build-out of the convenience store structure.",
  },
  {
    id: "five",
    title: "How long does construction take?",
    content:
      "Timelines vary depending on the scope of the project, site conditions, and permitting requirements. However, we provide clear, detailed schedules upfront and leverage our turnkey project management to minimize delays and deliver your site on time.",
  },
];

const AccordionConstruction: React.FC = () => (
  <Accordion
    items={items}
    allowMultiple={true}
    defaultOpenIds={["one", "two"]}
    eyebrow="FAQ"
    heading={
      <>
        Gas Station Construction <span className="text-[#c62931]">FAQs.</span>
      </>
    }
    subtext="Common questions about our construction services — answered clearly."
  />
);

export default AccordionConstruction;
