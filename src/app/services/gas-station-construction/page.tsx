import MainConstruction from "./sections/main";
import Hero from "./sections/hero";
import { Metadata } from "next";
import TankSpecs from "./sections/tankSpecs";
import AccordionConstruction from "./sections/accordion";
import ServicesBoxLinks from "@/components/servicesLinks";
import CTA from "@/components/cta";
import ConstructionSchema from "@/components/schema/ConstructionSchema";
import ConstructionFAQSchema from "@/components/schema/ConstructionFAQSchema";

export const metadata: Metadata = {
  title: {
    absolute: "Gas Station Construction Atlanta & Houston | The APEC Group",
  },
  description:
    "Turnkey gas station construction from The APEC Group—site design, UL fuel tanks, canopies, dispensers, and environmental compliance under one roof.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/services/gas-station-construction",
  },
  openGraph: {
    title: "Gas Station Construction Services | Atlanta, GA",
    description:
      "Full-service gas station construction — design, build, and compliance — from Atlanta's trusted petroleum equipment partner since 1989.",
    url: "https://www.theapecgroup.com/services/gas-station-construction",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
        width: 1200,
        height: 630,
        alt: "Gas Station Construction Services | The APEC Group",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gas Station Construction | Atlanta, GA",
    description:
      "Full-service gas station construction from Atlanta's one stop shop for petroleum equipment — design, build, and compliance in one place.",
    images: ["https://www.theapecgroup.com/images/apec-og-image.png"],
  },
};

const ServicesConstruction: React.FC = () => {
  return (
    <main className="flex flex-col">
      <ConstructionSchema />
      <ConstructionFAQSchema />
      <Hero />
      <MainConstruction />
      <TankSpecs />
      <AccordionConstruction />
      <CTA />
      <ServicesBoxLinks />
    </main>
  );
};

export default ServicesConstruction;
