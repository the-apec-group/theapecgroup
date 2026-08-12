import MainFinancing from "./sections/main";
import Hero from "./sections/hero";
import { Metadata } from "next";
import AccordionFinancing from "./sections/accordion";
import ServicesBoxLinks from "@/components/servicesLinks";
import CTA from "@/components/cta";
import FinancingSchema from "@/components/schema/FinancingSchema";

export const metadata: Metadata = {
  title: "Gas Station Financing | One Stop Shop Petroleum Equipment | Atlanta, GA",
  description:
    "Flexible financing for gas station construction and equipment upgrades from Atlanta's one stop shop for petroleum equipment. Also serving Houston, TX.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/services/gas-station-financing",
  },
  openGraph: {
    title: "Gas Station Financing Services | Atlanta, GA",
    description: "Financing solutions for fuel retailers and gas station owners — from Atlanta's trusted petroleum equipment partner since 1989.",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Gas Station Financing | Atlanta, GA",
    description: "Flexible financing for gas station construction and equipment from Atlanta's one stop shop for petroleum equipment.",
  },
};

const ServicesFinancing: React.FC = () => {
  return (
    <div className="flex flex-col">
      <FinancingSchema />
      <Hero />
      <MainFinancing />
      <AccordionFinancing />
      <CTA />
      <ServicesBoxLinks />
    </div>
  );
};

export default ServicesFinancing;
