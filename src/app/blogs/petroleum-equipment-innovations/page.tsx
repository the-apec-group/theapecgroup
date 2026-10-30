import Main from "./sections/main";
import { Metadata } from "next";
import BlogPostingSchema from "@/components/schema/BlogPostingSchema";

export const metadata: Metadata = {
  title: "Petroleum Equipment Innovations Changing the Industry | APEC",
  description:
    "IoT sensors, automation, AI analytics, and eco-tech reshaping petroleum equipment safety and efficiency. Insights from The APEC Group.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/blogs/petroleum-equipment-innovations",
  },
  openGraph: {
    title: "Petroleum Equipment Innovations Changing the Game",
    description:
      "How IoT, automation, and AI are reshaping safety, efficiency, and sustainability in petroleum equipment.",
    type: "article",
    url: "https://www.theapecgroup.com/blogs/petroleum-equipment-innovations",
    images: [
      {
        url: "https://www.theapecgroup.com/blogImages/blogThumbnails/blog7.webp",
        width: 1024,
        height: 500,
        alt: "Innovations in Petroleum Equipment: How Leading Companies Are Shaping the Future",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Petroleum Equipment Innovations Changing the Game",
    description: "IoT, automation, and AI are reshaping petroleum equipment — here's how.",
    images: ["https://www.theapecgroup.com/blogImages/blogThumbnails/blog7.webp"],
  },
};

const BlogArticlePage: React.FC = () => {
  return (
    <main className="flex flex-col">
      <BlogPostingSchema
        title={metadata.title as string}
        description={metadata.description as string}
        url={metadata.alternates?.canonical as string}
        imageUrl="https://www.theapecgroup.com/blogImages/blogThumbnails/blog7.webp"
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
