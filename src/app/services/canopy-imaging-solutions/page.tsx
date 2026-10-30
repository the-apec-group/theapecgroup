import MainImaging from "./sections/main";
import Hero from "./sections/hero";
import { Metadata } from "next";
import AccordionImaging from "./sections/accordion";
import ServicesBoxLinks from "@/components/servicesLinks";
import CTA from "@/components/cta";
import CanopyImagingSchema from "@/components/schema/CanopyImagingSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Canopy Imaging Solutions | APEC",
  description:
    "Canopy imaging solutions from APEC deliver custom visual designs and installations that transform gas station branding and customer appeal across Georgia and Texas.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/services/canopy-imaging-solutions",
  },
  openGraph: {
    title: "Canopy Imaging Solutions | The APEC Group",
    description:
      "Canopy imaging solutions from APEC deliver custom visual designs and installations that transform gas station branding and customer appeal.",
    url: "https://www.theapecgroup.com/services/canopy-imaging-solutions",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
        width: 1200,
        height: 630,
        alt: "Canopy Imaging Solutions | The APEC Group",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Canopy Imaging Solutions | APEC",
    description:
      "Canopy imaging solutions from APEC deliver custom visual designs and installations that transform gas station branding and customer appeal.",
    images: ["https://www.theapecgroup.com/images/apec-og-image.png"],
  },
};

const ServicesImaging: React.FC = () => {
  return (
    <main className="flex flex-col">
      <CanopyImagingSchema />
      <BreadcrumbSchema
        id="canopy-imaging-breadcrumb-schema"
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          {
            name: "Canopy Imaging Solutions",
            url: "/services/canopy-imaging-solutions",
          },
        ]}
      />
      <Hero />
      <MainImaging />
      <AccordionImaging />
      <CTA />
      <ServicesBoxLinks />
    </main>
  );
};

export default ServicesImaging;
