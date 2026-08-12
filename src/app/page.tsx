import About from "./home/sections/about";
import FeatureBoxes from "./home/sections/featureboxes";
import type { Metadata } from "next";
import CTA from "@/components/cta";
import Introductory from "./home/sections/introductory";
import MembershipGrid from "./home/sections/membership";
import HomeSchema from "@/components/schema/HomeSchema";
import HomeFAQSchema from "@/components/schema/HomeFAQSchema";
import Hero1 from "./home/sections/hero1";
import Hero2 from "./home/sections/hero2";
import Hero3 from "./home/sections/hero3";
import AccordionHome from "./home/sections/accordion";

export const metadata: Metadata = {
  title: "One Stop Shop Petroleum Equipment | Atlanta, GA",
  description:
    "The APEC Group is Atlanta's one stop shop for petroleum equipment — fuel tanks, pumps, compliance, and gas station construction. Also serving Houston, TX.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/",
  },
  openGraph: {
    title: "One Stop Shop Petroleum Equipment | The APEC Group",
    description: "Atlanta's trusted one stop shop for petroleum equipment since 1989 — fuel tanks, pumps, compliance, and gas station construction. Also serving Houston, TX.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "One Stop Shop Petroleum Equipment | Atlanta, GA",
    description: "The APEC Group is Atlanta's one stop shop for petroleum equipment — fuel tanks, pumps, compliance, and gas station construction. Also serving Houston, TX.",
  },
};

export default function Page() {
  return (
    <>
      <HomeSchema />
      <HomeFAQSchema />
      <main className="flex flex-col overflow-x-hidden">
        <Hero1 />
        <Hero2 />
        <Hero3 />
        <About />
        <MembershipGrid />
        <Introductory />
        <FeatureBoxes />
        <CTA />
        <AccordionHome />
      </main>
    </>
  );
}
