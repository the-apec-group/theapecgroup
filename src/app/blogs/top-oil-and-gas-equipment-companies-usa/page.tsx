import Main from "./sections/main";
import { Metadata } from "next";
import BlogPostingSchema from "@/components/schema/BlogPostingSchema";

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
    url: "https://www.theapecgroup.com/blogs/top-oil-and-gas-equipment-companies-usa",
    images: [
      {
        url: "https://www.theapecgroup.com/blogImages/blogThumbnails/blog6.webp",
        width: 1024,
        height: 500,
        alt: "Top 10 Biggest Oil and Gas Equipment and Services Companies in the USA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Top 10 Oil & Gas Equipment Companies in the USA",
    description: "Ranking the biggest oil and gas equipment and services companies in the USA.",
    images: ["https://www.theapecgroup.com/blogImages/blogThumbnails/blog6.webp"],
  },
};

const BlogArticlePage: React.FC = () => {
  return (
    <main className="flex flex-col">
      <BlogPostingSchema
        title={metadata.title as string}
        description={metadata.description as string}
        url={metadata.alternates?.canonical as string}
        imageUrl="https://www.theapecgroup.com/blogImages/blogThumbnails/blog6.webp"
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
