import Hero from "./sections/hero";
import MainServices from "./sections/main";
import { Metadata } from "next";
import CTA from "@/components/cta";
import IntroServices from "./sections/intro";
import ServicesSchema from "@/components/schema/ServicesSchema";

export const metadata: Metadata = {
  title: "Petroleum Equipment Services | Atlanta, GA",
  description:
    "From tanks to compliance, APEC is Atlanta's one stop shop for petroleum equipment — with additional service coverage out of our Houston, TX office.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/services",
  },
  openGraph: {
    title: "Petroleum Equipment Services | One Stop Shop | Atlanta, GA",
    description: "Gas station construction, financing, electrical, and environmental compliance — all under one roof. Serving Atlanta, GA and Houston, TX.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Petroleum Equipment Services | Atlanta, GA",
    description: "From tanks to compliance, APEC is Atlanta's one stop shop for petroleum equipment — with additional coverage out of Houston, TX.",
  },
};

const Services: React.FC = () => {
  return (
    <div className="flex flex-col">
      <ServicesSchema />
      <Hero />
      <IntroServices />
      <MainServices />
      <CTA />
    </div>
  );
};

export default Services;
