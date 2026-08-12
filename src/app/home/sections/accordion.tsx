"use client";

import React from "react";
import Accordion, { AccordionItem } from "@/components/accordion";

const items: AccordionItem[] = [
  {
    id: "one",
    title: "Who do you serve?",
    content:
      "APEC Group serves gas stations, fleet yards, fuel distributors, convenience stores, and commercial fueling sites across Georgia and Texas. Whether you operate a single site or a multi-location network, we work directly with owners, operators, and developers from initial planning through ongoing maintenance.",
  },
  {
    id: "two",
    title:
      "Do you supply petroleum products directly, or just install equipment?",
    content:
      "Both. We supply fuels, lubricants, and alternative fuels, and we handle the complete equipment side too — tank installation and replacement, pump systems, fuel lines, monitoring technology, and environmental compliance. Most of our clients use us for both so they have one point of contact instead of juggling separate vendors.",
  },
  {
    id: "three",
    title: "Can you help me choose the right products or equipment?",
    content:
      "Yes. We assess your site's specific needs, fuel types, and long-term growth plans to recommend safe, efficient, and future-ready solutions. Our goal is to ensure you install the right equipment the first time, saving you money and preventing headaches down the road.",
  },
  {
    id: "four",
    title: "Do you handle alternative fuels?",
    content: "Yes, we design and install systems ready for ethanol blends, biodiesel, and other alternative fuels. As the petroleum landscape shifts, we make sure your infrastructure is flexible enough to handle new consumer demands without requiring constant retrofits.",
  },
  {
    id: "five",
    title: "Can you manage compliance?",
    content:
      "100%. We handle all the permits, inspections, certified testing, and required documentation so you don't have to. We stay on top of the latest EPA and state-level regulations in both Georgia and Texas to ensure your site is never caught off guard.",
  },
  {
    id: "six",
    title: "What if I have an emergency?",
    content:
      "Call us immediately. Our dedicated emergency response team acts fast to limit damage, contain spills, and restore operations as quickly as possible. We prioritize minimizing your downtime and protecting your site's environmental safety.",
  },
  {
    id: "seven",
    title: "Do you handle full fueling site projects?",
    content: "Yes — from the initial blueprints and permitting to construction and final sign-off, we manage the entire process. Our turnkey project management means you have a single, accountable partner delivering a fully operational site on schedule.",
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
