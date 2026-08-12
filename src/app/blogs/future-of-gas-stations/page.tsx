import Main from "./sections/main";
import { Metadata } from "next";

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
    description: "Smart fueling tech, EV charging, and AI-driven compliance — how gas stations are transforming, from The APEC Group.",
    type: "article",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "The Future of Gas Stations: Trends to Watch",
    description: "Smart pumps, EV charging, and AI leak detection — see what's next for fuel stations.",
  },
};

const BlogArticlePage: React.FC = () => {
  return (
    <div className='flex flex-col'>
      <Main />
      <div className="w-full">
        <div className="h-4 bg-gradient-to-r from-gray-800 to-red-600 -mb-1" />
      </div>
    </div>
  );
};

export default BlogArticlePage;