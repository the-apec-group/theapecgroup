import Main from "./sections/main";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Petroleum Research: What's Being Studied Now | APEC Group",
  description:
    "From drilling efficiency to environmental impact — see the research shaping the future of the petroleum industry. Insights from The APEC Group.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/blogs/petroleum-research",
  },
  openGraph: {
    title: "Petroleum Research Industry: What Are They Studying?",
    description: "Exploration, extraction, and refining research aimed at safer, more sustainable petroleum production.",
    type: "article",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "What's Being Studied in Petroleum Research",
    description: "A look at the research driving safer, more sustainable oil and gas production.",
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