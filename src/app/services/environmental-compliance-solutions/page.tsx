import MainCompliance from "./sections/main";
import Hero from "./sections/hero";
import { Metadata } from "next";
import AccordionCompliance from "./sections/accordion";
import ServicesBoxLinks from "@/components/servicesLinks";
import CTA from "@/components/cta";
import EnvironmentalComplianceSchema from "@/components/schema/EnvironmentalComplianceSchema";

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
    description: "30+ years keeping petroleum businesses compliant with local, state, and federal requirements — from Atlanta's trusted partner.",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Environmental Compliance Solutions | Atlanta, GA",
    description: "Testing, training, and compliance solutions that protect fuel retailers from fines and shutdowns.",
  },
};

const ServicesCompliance: React.FC = () => {
  return (
    <div className="flex flex-col">
      <EnvironmentalComplianceSchema />
      <Hero />
      <MainCompliance />
      <AccordionCompliance />
      <CTA />
      <ServicesBoxLinks />
    </div>
  );
};

export default ServicesCompliance;
