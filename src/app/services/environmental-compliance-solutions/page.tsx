import MainCompliance from "./sections/main";
import Hero from "./sections/hero";
import { Metadata } from "next";
import AccordionCompliance from "./sections/accordion";
import ServicesBoxLinks from "@/components/servicesLinks";
import CTA from "@/components/cta";
import EnvironmentalComplianceSchema from "@/components/schema/EnvironmentalComplianceSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Environmental Compliance Solutions | Atlanta, GA",
  description:
    "Testing, training, and compliance solutions that protect fuel retailers from fines and shutdowns. Atlanta's one stop shop for petroleum equipment.",
  robots: "index, follow",
  alternates: {
    canonical:
      "https://www.theapecgroup.com/services/environmental-compliance-solutions",
  },
  openGraph: {
    title: "Environmental Compliance Solutions | Atlanta, GA",
    description:
      "35+ years keeping petroleum businesses compliant with local, state, and federal requirements — from Atlanta's trusted partner.",
    url: "https://www.theapecgroup.com/services/environmental-compliance-solutions",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
        width: 1200,
        height: 630,
        alt: "Environmental Compliance Solutions | The APEC Group",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Environmental Compliance Solutions | Atlanta, GA",
    description:
      "Testing, training, and compliance solutions that protect fuel retailers from fines and shutdowns.",
    images: ["https://www.theapecgroup.com/images/apec-og-image.png"],
  },
};

const ServicesCompliance: React.FC = () => {
  return (
    <main className="flex flex-col">
      <EnvironmentalComplianceSchema />
      <BreadcrumbSchema
        id="compliance-breadcrumb-schema"
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          {
            name: "Environmental Compliance Solutions",
            url: "/services/environmental-compliance-solutions",
          },
        ]}
      />
      <Hero />
      <MainCompliance />
      <AccordionCompliance />
      <CTA />
      <ServicesBoxLinks />
    </main>
  );
};

export default ServicesCompliance;
