import Main from "./sections/main";
import { Metadata } from "next";
import FutureGasStationsFAQSchema from "@/components/schema/FutureGasStationsFAQSchema";
import BlogPostingSchema from "@/components/schema/BlogPostingSchema";

export const metadata: Metadata = {
  title: "The Future of Gas Stations: Trends Shaping the Industry | APEC",
  description:
    "Smart pumps, EV charging, AI leak detection, and eco-fueling — see how gas stations are evolving. Insights from Atlanta's petroleum equipment experts.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/blogs/future-of-gas-stations",
  },
  openGraph: {
    title: "The Future of Gas Stations: Tech & Trends to Watch",
    description:
      "Smart fueling tech, EV charging, and AI-driven compliance — how gas stations are transforming, from The APEC Group.",
    type: "article",
    url: "https://www.theapecgroup.com/blogs/future-of-gas-stations",
    images: [
      {
        url: "https://www.theapecgroup.com/blogImages/blogThumbnails/blog1.webp",
        width: 1024,
        height: 484,
        alt: "The Future of Gas Stations: Innovations Shaping the Petroleum Industry",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Future of Gas Stations: Trends to Watch",
    description:
      "Smart pumps, EV charging, and AI leak detection — see what's next for fuel stations.",
    images: ["https://www.theapecgroup.com/blogImages/blogThumbnails/blog1.webp"],
  },
};

const BlogArticlePage: React.FC = () => {
  return (
    <main className="flex flex-col">
      <BlogPostingSchema
        title={metadata.title as string}
        description={metadata.description as string}
        url={metadata.alternates?.canonical as string}
        imageUrl="https://www.theapecgroup.com/blogImages/blogThumbnails/blog1.webp"
        datePublished="2024-05-01T08:00:00Z"
      />
      <FutureGasStationsFAQSchema />
      <Main />
      <div className="w-full">
        <div className="h-4 bg-linear-to-r from-gray-800 to-red-600 -mb-1" />
      </div>
    </main>
  );
};

export default BlogArticlePage;
