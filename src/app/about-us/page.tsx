import { Metadata } from "next";
import ChooseUs from "./sections/chooseus";
import Hero from "./sections/hero";
import IntroAbout from "./sections/intro";
import CTA from "@/components/cta";
import OrganizationSchema from "@/components/schema/OrganizationSchema";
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
    description: "Atlanta's trusted one stop shop for petroleum equipment since 1989, with a second office serving the Houston, TX market.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "About APEC | Atlanta's One Stop Shop for Petroleum Equipment",
    description: "Meet The APEC Group — Atlanta's trusted one stop shop for petroleum equipment since 1989, with a second office serving Houston, TX.",
  },
};

const About: React.FC = () => {
  return (
    <div className="flex flex-col">
      <OrganizationSchema />
      {/* Sections */}
      <Hero />
      <IntroAbout />
      <MissionVisionValues />
      <ChooseUs />
      <CTA />
    </div>
  );
};

export default About;
