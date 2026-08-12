import React from "react";
import Hero from "./sections/hero";
import { Metadata } from "next";
import MainCareers from "./sections/main";
import CareersSchema from "@/components/schema/CareersSchema";
import IntroCareers from "./sections/intro";
import AccordionCareers from "./sections/accordion";

export const metadata: Metadata = {
  title: "Careers at APEC | Petroleum Jobs in Atlanta, GA",
  description:
    "Join The APEC Group — careers in fuel systems, construction, and compliance at Atlanta's one stop shop for petroleum equipment since 1989.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/petroleum-companies-jobs",
  },
  openGraph: {
    title: "Careers at The APEC Group | Atlanta, GA",
    description: "Openings in operations, compliance, and delivery at Atlanta's trusted petroleum equipment company since 1989.",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Careers at APEC | Atlanta, GA",
    description: "Join Atlanta's one stop shop for petroleum equipment — openings in operations, compliance, and delivery.",
  },
};

const CareersPage: React.FC = () => {
  return (
    <div className="flex flex-col">
      <CareersSchema />
      <Hero />
      <IntroCareers />
      <MainCareers />
      <AccordionCareers />
    </div>
  );
};

export default CareersPage;
