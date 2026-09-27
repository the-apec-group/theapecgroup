"use client";

import React from "react";
import Accordion, { AccordionItem } from "@/components/accordion";

const items: AccordionItem[] = [
  {
    id: "one",
    title: "Do you handle permits and compliance?",
    content:
      "The APEC Group manages comprehensive petroleum construction permitting and regulatory approvals across Georgia and Texas. We secure municipal zoning variances, environmental EPA and state clearances, Fire Marshal permits, SWPPP stormwater approvals, and final certificate of occupancy documentation for turnkey convenience store developments.",
  },
  {
    id: "two",
    title: "Can you design and build the entire station?",
    content:
      "The APEC Group delivers turnkey design-build construction for commercial fueling stations, truck stops, and convenience stores. We coordinate site civil engineering, underground storage tank (UST) installation, piping trenching, reinforced concrete paving, steel canopy erection, and fuel dispenser system commissioning under single-source accountability.",
  },
  {
    id: "three",
    title: "Where do you provide these services?",
    content:
      "The APEC Group provides gas station construction and petroleum contracting throughout the Southeast, anchored by primary operations in Georgia (Atlanta, Tucker, Macon, Savannah) and Texas (Houston, Dallas-Fort Worth, Austin, San Antonio). Our regional crews mobilize with specialized heavy equipment for on-schedule project completion.",
  },
  {
    id: "four",
    title: "Do you build canopies and convenience store structures too?",
    content:
      "The APEC Group constructs complete retail fueling infrastructure, including structural steel canopies, high-output LED fascia lighting, and ground-up convenience store retail facilities. We execute interior commercial build-outs, food service areas, modern restrooms, customer checkout counters, and specialized walk-in cooler installations.",
  },
  {
    id: "five",
    title: "How long does construction take?",
    content:
      "Turnkey gas station construction typically spans three to six months, contingent on municipal permit approval timelines, site civil conditions, and project scope. The APEC Group provides detailed critical-path scheduling, transparent milestone tracking, and proactive vendor coordination to accelerate commissioning and opening dates.",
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
