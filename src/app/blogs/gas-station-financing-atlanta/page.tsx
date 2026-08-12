import Main from "./sections/main";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Best Gas Station Financing Companies in Atlanta | APEC",
  description:
    "Compare top gas station financing options in Atlanta, GA — and see how APEC helps fuel retailers fund construction and equipment upgrades.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/blogs/gas-station-financing-atlanta",
  },
  openGraph: {
    title: "Top Gas Station Financing Options in Atlanta",
    description: "A look at the best gas station financing companies in Atlanta, GA — and how to fund your fueling site project.",
    type: "article",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Best Gas Station Financing in Atlanta, GA",
    description: "Comparing top financing options for gas station construction and upgrades in Atlanta.",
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