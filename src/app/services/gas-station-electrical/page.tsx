import MainElectrical from "./sections/main";
import Hero from "./sections/hero";
import { Metadata } from "next";
import ServicesBoxLinks from "@/components/servicesLinks";
import AccordionElectrical from "./sections/accordion";
import CTA from "@/components/cta";
import ElectricalSchema from "@/components/schema/ElectricalSchema";

export const metadata: Metadata = {
  title: "Gas Station Electrical Services | Atlanta, GA",
  description:
    "Licensed electrical installation and repair for fueling sites from Atlanta's one stop shop for petroleum equipment. Also serving Houston, TX.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/services/gas-station-electrical",
  },
  openGraph: {
    title: "Gas Station Electrical Services | Atlanta, GA",
    description: "Safe, code-compliant electrical work for fuel retailers — from Atlanta's trusted petroleum equipment partner since 1989.",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Gas Station Electrical | Atlanta, GA",
    description: "Licensed electrical installation and repair for fueling sites from Atlanta's one stop shop for petroleum equipment.",
  },
};

const ServicesElectrical: React.FC = () => {
  return (
    <div className="flex flex-col">
      <ElectricalSchema />
      <Hero />
      <MainElectrical />
      <AccordionElectrical />
      <CTA />
      <ServicesBoxLinks />
    </div>
  );
};

export default ServicesElectrical;
