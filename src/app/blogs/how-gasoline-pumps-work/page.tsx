import Main from "./sections/main";
import { Metadata } from "next";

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
    description: "Submersible pumps, suction pumps, and electronic monitors — how fuel gets from underground tanks to the nozzle.",
    type: "article",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "How Gasoline Pumps Work",
    description: "From tank to nozzle — the parts and types behind every gas station pump.",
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