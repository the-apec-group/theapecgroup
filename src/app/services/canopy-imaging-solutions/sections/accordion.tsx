"use client";

import React from "react";
import Accordion, { AccordionItem } from "@/components/accordion";

const items: AccordionItem[] = [
  {
    id: "one",
    title: "Do you handle both design and installation?",
    content:
      "The APEC Group delivers turnkey canopy imaging solutions from custom architectural concept design and 3D brand renderings through structural steel engineering, fabrication, and certified field installation. We act as single-source contractor for independent retailers and major national fuel brands.",
  },
  {
    id: "two",
    title: "Can you update or refresh an existing canopy?",
    content:
      "The APEC Group refurbishes and re-images existing fueling canopies through structural fascia replacements, ACM (aluminum composite material) paneling, modern brand decals, and high-output LED under-canopy lighting. Re-imaging enhances curb appeal and increases daily customer traffic at a fraction of rebuild costs.",
  },
  {
    id: "three",
    title: "Where do you offer canopy imaging services?",
    content:
      "The APEC Group provides canopy fabrication, imaging, and re-branding services across Georgia, Texas, and neighboring Southeastern markets. Our installation crews are equipped with boom trucks, cranes, and certified rigging equipment to execute rapid site branding with minimal forecourt disruption.",
  },
  {
    id: "four",
    title: "Are the materials weather-resistant?",
    content:
      "The APEC Group utilizes industrial-grade, weather-resistant aluminum composite panels, UV-stabilized architectural exterior vinyls, galvanized structural steel, and sealed IP67-rated exterior LED fixtures. Our materials are engineered to withstand high wind loads, intense UV exposure, and severe Southeastern weather conditions.",
  },
  {
    id: "five",
    title: "Can you integrate lighting or digital signage?",
    content:
      "The APEC Group seamlessly integrates dimmable LED under-canopy fixtures, perimeter LED light bands, high-resolution electronic price displays, and digital pump-topper signage. All electrical lighting is installed by licensed commercial electricians to ensure full NEC hazardous location code compliance.",
  },
];

const AccordionImaging: React.FC = () => (
  <Accordion
    items={items}
    allowMultiple={true}
    defaultOpenIds={["one", "two"]}
    eyebrow="FAQ"
    heading={
      <>
        Imaging and Canopy <span className="text-[#c62931]">FAQs.</span>
      </>
    }
    subtext="Common questions about our canopy imaging and installation services."
  />
);

export default AccordionImaging;
