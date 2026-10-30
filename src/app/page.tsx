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
    description:
      "Atlanta's trusted one stop shop for petroleum equipment since 1989 — fuel tanks, pumps, compliance, and gas station construction. Also serving Houston, TX.",
    url: "https://www.theapecgroup.com/",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
        width: 1200,
        height: 630,
        alt: "The APEC Group — One Stop Shop Petroleum Equipment",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "One Stop Shop Petroleum Equipment | Atlanta, GA",
    description:
      "The APEC Group is Atlanta's one stop shop for petroleum equipment — fuel tanks, pumps, compliance, and gas station construction. Also serving Houston, TX.",
    images: ["https://www.theapecgroup.com/images/apec-og-image.png"],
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
