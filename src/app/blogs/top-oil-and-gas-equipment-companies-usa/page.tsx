import Main from "./sections/main";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Top 10 Oil & Gas Equipment Companies in the USA | APEC",
  description:
    "See the biggest oil and gas equipment and services companies in the USA — and where Atlanta's APEC Group ranks among them.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/blogs/top-oil-and-gas-equipment-companies-usa",
  },
  openGraph: {
    title: "Top Oil & Gas Equipment Companies in the USA",
    description: "A look at the top 10 biggest oil and gas equipment and services companies in the USA.",
    type: "article",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Top 10 Oil & Gas Equipment Companies in the USA",
    description: "Ranking the biggest oil and gas equipment and services companies in the USA.",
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