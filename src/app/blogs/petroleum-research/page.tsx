import Main from "./sections/main";
import { Metadata } from "next";
import BlogPostingSchema from "@/components/schema/BlogPostingSchema";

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
    description:
      "Exploration, extraction, and refining research aimed at safer, more sustainable petroleum production.",
    type: "article",
    url: "https://www.theapecgroup.com/blogs/petroleum-research",
    images: [
      {
        url: "https://www.theapecgroup.com/blogImages/blogThumbnails/blog4.webp",
        width: 1024,
        height: 500,
        alt: "Petroleum Research Industry: What Are They Studying?",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "What's Being Studied in Petroleum Research",
    description: "A look at the research driving safer, more sustainable oil and gas production.",
    images: ["https://www.theapecgroup.com/blogImages/blogThumbnails/blog4.webp"],
  },
};

const BlogArticlePage: React.FC = () => {
  return (
    <main className="flex flex-col">
      <BlogPostingSchema
        title={metadata.title as string}
        description={metadata.description as string}
        url={metadata.alternates?.canonical as string}
        imageUrl="https://www.theapecgroup.com/blogImages/blogThumbnails/blog4.webp"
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
