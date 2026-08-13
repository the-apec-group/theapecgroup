import Hero from "./sections/hero";
import TeamPage from "./sections/main";
import { Metadata } from "next";
import IntroTeam from "./sections/intro";

export const metadata: Metadata = {
  title: "Meet Our Team | The APEC Group | Atlanta, GA",
  description:
    "Meet the licensed, safety-trained team behind The APEC Group — Atlanta's one stop shop for petroleum equipment, serving Georgia and Texas since 1989.",
  robots: "index,follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/our-team",
  },
  openGraph: {
    title: "Meet the APEC Team | Atlanta, GA",
    description:
      "Project managers, engineers, and compliance specialists with 30+ years of combined experience in petroleum systems.",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Meet the APEC Team | Atlanta, GA",
    description:
      "The licensed, safety-trained team behind Atlanta's one stop shop for petroleum equipment.",
  },
};

const About: React.FC = () => {
  return (
    <div className="flex flex-col">
      <Hero />
      <IntroTeam />
      <TeamPage />
    </div>
  );
};

export default About;
