import Main from "./sections/main";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gas Station Inspection Checklist | Safety Guide | APEC",
  description:
    "A practical gas station inspection checklist covering fire safety, spill prevention, and compliance essentials. Guide from The APEC Group.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/blogs/gas-station-inspection-checklist",
  },
  openGraph: {
    title: "Gas Station Inspection Checklist: Full Safety Guide",
    description: "Fire safety, spill prevention, and warning signage — what every gas station inspection checklist should cover.",
    type: "article",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Gas Station Inspection Checklist",
    description: "A practical safety and compliance checklist for gas station inspections.",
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