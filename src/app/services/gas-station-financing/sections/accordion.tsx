"use client";

import React from "react";
import Accordion, { AccordionItem } from "@/components/accordion";

const items: AccordionItem[] = [
  {
    id: "one",
    title: "Do you provide financing directly or connect us with lenders?",
    content:
      "We work with a network of trusted lending partners who understand petroleum-industry projects — construction loans, equipment financing, and remodel funding all work differently, and we match you with the lender best suited to your specific project rather than a one-size-fits-all option.",
  },
  {
    id: "two",
    title: "Can you help with both construction and equipment financing?",
    content:
      "Yes — whether you're funding a full new-build, financing pumps and tanks for an existing site, or covering a remodel, we connect you with financing structured for that specific need.",
  },
  {
    id: "three",
    title: "Where do you offer gas station financing services?",
    content:
      "Georgia, Texas, and Atlanta — with local expertise to match regional requirements.",
  },
  {
    id: "four",
    title: "Is financing available for remodels or site upgrades?",
    content:
      "Absolutely — we can help secure funding for improvements, expansions, or compliance upgrades.",
  },
  {
    id: "five",
    title: "How quickly can financing be arranged?",
    content:
      "Timelines vary, but we work to secure fast approvals so you can keep your project moving.",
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
