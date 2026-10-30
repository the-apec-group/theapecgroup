import MainFinancing from "./sections/main";
import Hero from "./sections/hero";
import { Metadata } from "next";
import AccordionFinancing from "./sections/accordion";
import ServicesBoxLinks from "@/components/servicesLinks";
import CTA from "@/components/cta";
import FinancingSchema from "@/components/schema/FinancingSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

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
    description:
      "Financing solutions for fuel retailers and gas station owners — from Atlanta's trusted petroleum equipment partner since 1989.",
    url: "https://www.theapecgroup.com/services/gas-station-financing",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
        width: 1200,
        height: 630,
        alt: "Gas Station Financing Services | The APEC Group",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gas Station Financing | Atlanta, GA",
    description:
      "Flexible financing for gas station construction and equipment from Atlanta's one stop shop for petroleum equipment.",
    images: ["https://www.theapecgroup.com/images/apec-og-image.png"],
  },
};

const ServicesFinancing: React.FC = () => {
  return (
    <main className="flex flex-col">
      <FinancingSchema />
      <BreadcrumbSchema
        id="financing-breadcrumb-schema"
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          {
            name: "Gas Station Financing",
            url: "/services/gas-station-financing",
          },
        ]}
      />
      <Hero />
      <MainFinancing />
      <AccordionFinancing />
      <CTA />
      <ServicesBoxLinks />
    </main>
  );
};

export default ServicesFinancing;
