"use client";

import React from "react";
import Accordion, { AccordionItem } from "@/components/accordion";

const items: AccordionItem[] = [
  {
    id: "one",
    title: "Who do you serve with your electrical services?",
    content:
      "The APEC Group provides specialized commercial petroleum electrical services to retail gas stations, convenience store operators, commercial fleet depots, and wholesale fuel terminals across Georgia and Texas. We support single-store upgrades as well as enterprise multi-site electrical standardization programs.",
  },
  {
    id: "two",
    title: "Do you handle both new builds and existing stations?",
    content:
      "The APEC Group delivers complete electrical contracting for ground-up fueling construction as well as electrical modernization for existing stations. We execute service panel upgrades, generator transfer switches, dispenser rewiring, and LED retrofits with zero unplanned interruptions to active fuel sales.",
  },
  {
    id: "three",
    title: "Are your services code-compliant?",
    content:
      "The APEC Group executes licensed commercial electrical work meeting National Electrical Code (NEC) hazardous-location standards (Class 1, Division 1 and 2), OSHA safety regulations, and local municipal codes for fuel dispensers, emergency shut-offs, canopy lighting, and automatic tank gauge consoles.",
  },
  {
    id: "four",
    title: "Do you install canopy and lot lighting?",
    content:
      "The APEC Group designs and installs high-efficiency, commercial-grade LED canopy fixtures, perimeter lot pole lights, building wall packs, and illuminated signage. Our photometric layouts maximize driver visibility and customer safety while drastically reducing monthly kilowatt-hour consumption for retail station owners.",
  },
  {
    id: "five",
    title: "Do you provide emergency electrical service?",
    content:
      "The APEC Group operates 24/7 on-call emergency electrical support to resolve power outages, tripped dispenser breaker circuits, emergency stop (E-Stop) malfunctions, and tank monitor communication drops. Our master electricians troubleshoot hazardous petroleum wiring rapidly to restore revenue generation safely.",
  },
];

const AccordionElectrical: React.FC = () => (
  <Accordion
    items={items}
    allowMultiple={true}
    defaultOpenIds={["one", "two"]}
    eyebrow="FAQ"
    heading={
      <>
        Gas Station Electrical <span className="text-[#c62931]">FAQs.</span>
      </>
    }
    subtext="Common questions about our electrical services — answered clearly."
  />
);

export default AccordionElectrical;
