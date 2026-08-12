import Main from "./sections/main";
import { Metadata } from "next";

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
    description: "How IoT, automation, and AI are reshaping safety, efficiency, and sustainability in petroleum equipment.",
    type: "article",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Petroleum Equipment Innovations Changing the Game",
    description: "IoT, automation, and AI are reshaping petroleum equipment — here's how.",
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