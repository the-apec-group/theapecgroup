import Main from "./sections/main";
import { Metadata } from "next";
import BlogPostingSchema from "@/components/schema/BlogPostingSchema";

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
    description:
      "A look at the best gas station financing companies in Atlanta, GA — and how to fund your fueling site project.",
    type: "article",
    url: "https://www.theapecgroup.com/blogs/gas-station-financing-atlanta",
    images: [
      {
        url: "https://www.theapecgroup.com/blogImages/blogThumbnails/blog5.webp",
        width: 1024,
        height: 500,
        alt: "Best Gas Station Financing Companies in Atlanta, GA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Gas Station Financing in Atlanta, GA",
    description: "Comparing top financing options for gas station construction and upgrades in Atlanta.",
    images: ["https://www.theapecgroup.com/blogImages/blogThumbnails/blog5.webp"],
  },
};

const BlogArticlePage: React.FC = () => {
  return (
    <main className="flex flex-col">
      <BlogPostingSchema
        title={metadata.title as string}
        description={metadata.description as string}
        url={metadata.alternates?.canonical as string}
        imageUrl="https://www.theapecgroup.com/blogImages/blogThumbnails/blog5.webp"
        datePublished="2024-05-01T08:00:00Z"
      />
      <Main />
      <div className="w-full">
        <div className="h-4 bg-linear-to-r from-gray-800 to-red-600 -mb-1" />
      </div>
    </main>
  );
};

export default BlogArticlePage;
