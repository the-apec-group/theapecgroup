import BlogMain from "./sections/main";
import Hero from "./sections/hero";
import { Metadata } from "next";
import AccordionBlogs from "./sections/accordion";
import CTA from "@/components/cta";
import BlogSchema from "@/components/schema/BlogsSchema";
import BlogsFAQSchema from "@/components/schema/BlogsFAQSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";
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
    description:
      "Timely, practical insights for fuel retailers and energy professionals — from Atlanta's trusted petroleum equipment partner.",
    url: "https://www.theapecgroup.com/blogs",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
        width: 1200,
        height: 630,
        alt: "The APEC Group Oil & Gas Industry Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "APEC Group Blog | Atlanta, GA",
    description:
      "Expert insights on compliance, construction, and fuel industry trends. New posts weekly.",
    images: ["https://www.theapecgroup.com/images/apec-og-image.png"],
  },
};

const BlogsPage: React.FC = () => {
  return (
    <main className="flex flex-col">
      <BlogSchema />
      <BlogsFAQSchema />
      <BreadcrumbSchema
        id="blogs-breadcrumb-schema"
        items={[
          { name: "Home", url: "/" },
          { name: "Blog", url: "/blogs" },
        ]}
      />
      <Hero />
      <IntroBlog />
      <BlogMain />
      <CTA />
      <AccordionBlogs />
    </main>
  );
};

export default BlogsPage;
