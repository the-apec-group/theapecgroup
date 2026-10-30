import React from "react";
import Hero from "./sections/hero";
import { Metadata } from "next";
import MainCareers from "./sections/main";
import CareersSchema from "@/components/schema/CareersSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";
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
    description:
      "Openings in operations, compliance, and delivery at Atlanta's trusted petroleum equipment company since 1989.",
    url: "https://www.theapecgroup.com/petroleum-companies-jobs",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
        width: 1200,
        height: 630,
        alt: "Careers at The APEC Group",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers at APEC | Atlanta, GA",
    description:
      "Join Atlanta's one stop shop for petroleum equipment — openings in operations, compliance, and delivery.",
    images: ["https://www.theapecgroup.com/images/apec-og-image.png"],
  },
};

const CareersPage: React.FC = () => {
  return (
    <main className="flex flex-col">
      <CareersSchema />
      <BreadcrumbSchema
        id="careers-breadcrumb-schema"
        items={[
          { name: "Home", url: "/" },
          { name: "Careers", url: "/petroleum-companies-jobs" },
        ]}
      />
      <Hero />
      <IntroCareers />
      <MainCareers />
      <AccordionCareers />
    </main>
  );
};

export default CareersPage;
