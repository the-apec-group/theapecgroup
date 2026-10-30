import Hero from "./sections/hero";
import TeamPage from "./sections/main";
import { Metadata } from "next";
import IntroTeam from "./sections/intro";
import OrganizationSchema from "@/components/schema/OrganizationSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Meet Our Team | The APEC Group | Atlanta, GA",
  description:
    "Meet the licensed, safety-trained team behind The APEC Group — Atlanta's one stop shop for petroleum equipment, serving Georgia and Texas since 1989.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/our-team",
  },
  openGraph: {
    title: "Meet the APEC Team | Atlanta, GA",
    description:
      "Project managers, engineers, and compliance specialists with 35+ years of combined experience in petroleum systems.",
    url: "https://www.theapecgroup.com/our-team",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
        width: 1200,
        height: 630,
        alt: "Meet The APEC Group Team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Meet the APEC Team | Atlanta, GA",
    description:
      "The licensed, safety-trained team behind Atlanta's one stop shop for petroleum equipment.",
    images: ["https://www.theapecgroup.com/images/apec-og-image.png"],
  },
};

const About: React.FC = () => {
  return (
    <main className="flex flex-col">
      <OrganizationSchema />
      <BreadcrumbSchema
        id="team-breadcrumb-schema"
        items={[
          { name: "Home", url: "/" },
          { name: "Our Team", url: "/our-team" },
        ]}
      />
      <Hero />
      <IntroTeam />
      <TeamPage />
    </main>
  );
};

export default About;
