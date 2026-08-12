import BlogMain from "./sections/main";
import Hero from "./sections/hero";
import { Metadata } from "next";
import AccordionBlogs from "./sections/accordion";
import CTA from "@/components/cta";
import BlogSchema from "@/components/schema/BlogsSchema";
import BlogsFAQSchema from "@/components/schema/BlogsFAQSchema";
import IntroBlog from "./sections/intro";

export const metadata: Metadata = {
  title: "Oil & Gas Industry Blog | The APEC Group | Atlanta, GA",
  description:
    "Expert insights on compliance, construction, and fuel industry trends from Atlanta's one stop shop for petroleum equipment. New posts weekly.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/blogs",
  },
  openGraph: {
    title: "The APEC Group Blog | Atlanta, GA",
    description: "Timely, practical insights for fuel retailers and energy professionals — from Atlanta's trusted petroleum equipment partner.",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "APEC Group Blog | Atlanta, GA",
    description: "Expert insights on compliance, construction, and fuel industry trends. New posts weekly.",
  },
};

const BlogsPage: React.FC = () => {
  return (
    <div className="flex flex-col">
      <BlogSchema />
      <BlogsFAQSchema />
      <Hero />
      <IntroBlog />
      <BlogMain />
      <CTA />
      <AccordionBlogs />
    </div>
  );
};

export default BlogsPage;
