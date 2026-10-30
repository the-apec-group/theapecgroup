import Hero from "./sections/hero";
import MainServices from "./sections/main";
import { Metadata } from "next";
import CTA from "@/components/cta";
import IntroServices from "./sections/intro";
import ServicesSchema from "@/components/schema/ServicesSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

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
    description:
      "Gas station construction, financing, electrical, and environmental compliance — all under one roof. Serving Atlanta, GA and Houston, TX.",
    url: "https://www.theapecgroup.com/services",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
        width: 1200,
        height: 630,
        alt: "The APEC Group Petroleum Equipment Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Petroleum Equipment Services | Atlanta, GA",
    description:
      "From tanks to compliance, APEC is Atlanta's one stop shop for petroleum equipment — with additional coverage out of Houston, TX.",
    images: ["https://www.theapecgroup.com/images/apec-og-image.png"],
  },
};

const Services: React.FC = () => {
  return (
    <main className="flex flex-col">
      <ServicesSchema />
      <BreadcrumbSchema
        id="services-breadcrumb-schema"
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
        ]}
      />
      <Hero />
      <IntroServices />
      <MainServices />
      <CTA />
    </main>
  );
};

export default Services;
