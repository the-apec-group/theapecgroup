import MainElectrical from "./sections/main";
import Hero from "./sections/hero";
import { Metadata } from "next";
import ServicesBoxLinks from "@/components/servicesLinks";
import AccordionElectrical from "./sections/accordion";
import CTA from "@/components/cta";
import ElectricalSchema from "@/components/schema/ElectricalSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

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
    description:
      "Safe, code-compliant electrical work for fuel retailers — from Atlanta's trusted petroleum equipment partner since 1989.",
    url: "https://www.theapecgroup.com/services/gas-station-electrical",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
        width: 1200,
        height: 630,
        alt: "Gas Station Electrical Services | The APEC Group",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gas Station Electrical | Atlanta, GA",
    description:
      "Licensed electrical installation and repair for fueling sites from Atlanta's one stop shop for petroleum equipment.",
    images: ["https://www.theapecgroup.com/images/apec-og-image.png"],
  },
};

const ServicesElectrical: React.FC = () => {
  return (
    <main className="flex flex-col">
      <ElectricalSchema />
      <BreadcrumbSchema
        id="electrical-breadcrumb-schema"
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          {
            name: "Gas Station Electrical",
            url: "/services/gas-station-electrical",
          },
        ]}
      />
      <Hero />
      <MainElectrical />
      <AccordionElectrical />
      <CTA />
      <ServicesBoxLinks />
    </main>
  );
};

export default ServicesElectrical;
