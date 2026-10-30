import Main from "./sections/main";
import { Metadata } from "next";
import BlogPostingSchema from "@/components/schema/BlogPostingSchema";

export const metadata: Metadata = {
  title: "How Gasoline Pumps Work: Parts & Types Explained | APEC",
  description:
    "From submersible pumps to electronic heads — learn how gas station fuel pumps work and how to keep them running. Guide from The APEC Group.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/blogs/how-gasoline-pumps-work",
  },
  openGraph: {
    title: "How Gasoline Pumps Work: Full Guide Explained",
    description:
      "Submersible pumps, suction pumps, and electronic monitors — how fuel gets from underground tanks to the nozzle.",
    type: "article",
    url: "https://www.theapecgroup.com/blogs/how-gasoline-pumps-work",
    images: [
      {
        url: "https://www.theapecgroup.com/blogImages/blogThumbnails/blog2.webp",
        width: 1024,
        height: 500,
        alt: "How Gasoline Pumps Work: Parts & Types Explained",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How Gasoline Pumps Work",
    description: "From tank to nozzle — the parts and types behind every gas station pump.",
    images: ["https://www.theapecgroup.com/blogImages/blogThumbnails/blog2.webp"],
  },
};

const BlogArticlePage: React.FC = () => {
  return (
    <main className="flex flex-col">
      <BlogPostingSchema
        title={metadata.title as string}
        description={metadata.description as string}
        url={metadata.alternates?.canonical as string}
        imageUrl="https://www.theapecgroup.com/blogImages/blogThumbnails/blog2.webp"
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
