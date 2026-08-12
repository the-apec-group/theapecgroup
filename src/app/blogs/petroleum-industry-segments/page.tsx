import Main from "./sections/main";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Upstream, Midstream & Downstream Explained | APEC Group",
  description:
    "A breakdown of the petroleum industry's three core segments — exploration, transport, and refining — from Atlanta's petroleum equipment experts.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/blogs/petroleum-industry-segments",
  },
  openGraph: {
    title: "Main Parts of the Petroleum Industry",
    description: "Upstream exploration, midstream transport, downstream refining — how the petroleum industry's three segments work together.",
    type: "article",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "The 3 Segments of the Petroleum Industry",
    description: "Upstream, midstream, downstream — a plain-language breakdown of how the industry works.",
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