import { Metadata } from "next";
import ChooseUs from "./sections/chooseus";
import Hero from "./sections/hero";
import IntroAbout from "./sections/intro";
import CTA from "@/components/cta";
import OrganizationSchema from "@/components/schema/OrganizationSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";
import MissionVisionValues from "./sections/main";

export const metadata: Metadata = {
  title: "About APEC | Atlanta's One Stop Shop for Petroleum Equipment",
  description:
    "Meet The APEC Group — Atlanta's trusted one stop shop for petroleum equipment since 1989, with a second office serving the Houston, TX market.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/about-us",
  },
  openGraph: {
    title: "About The APEC Group | Petroleum Equipment Since 1989",
    description:
      "Atlanta's trusted one stop shop for petroleum equipment since 1989, with a second office serving the Houston, TX market.",
    url: "https://www.theapecgroup.com/about-us",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
        width: 1200,
        height: 630,
        alt: "About The APEC Group",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About APEC | Atlanta's One Stop Shop for Petroleum Equipment",
    description:
      "Meet The APEC Group — Atlanta's trusted one stop shop for petroleum equipment since 1989, with a second office serving Houston, TX.",
    images: ["https://www.theapecgroup.com/images/apec-og-image.png"],
  },
};

const About: React.FC = () => {
  return (
    <main className="flex flex-col">
      <OrganizationSchema />
      <BreadcrumbSchema
        id="about-breadcrumb-schema"
        items={[
          { name: "Home", url: "/" },
          { name: "About Us", url: "/about-us" },
        ]}
      />
      {/* Sections */}
      <Hero />
      <IntroAbout />
      <MissionVisionValues />
      <ChooseUs />
      <CTA />
    </main>
  );
};

export default About;
