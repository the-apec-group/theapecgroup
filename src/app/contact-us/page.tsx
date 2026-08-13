import MainContact from "./sections/main";
import Hero from "./sections/hero";
import { Metadata } from "next";
import GoogleMaps from "./sections/googleMaps";
import OurOffices from "./sections/ourOffices";
import IntroContact from "./sections/intro";
import HowWeWork from "./sections/howWeWork";
import ContactCTA from "./sections/contactcta";
import ContactPageSchema from "@/components/schema/ContactSchema";

export const metadata: Metadata = {
  title: "Contact APEC | Petroleum Equipment Experts in Atlanta, GA",
  description:
    "Reach APEC's Atlanta, GA headquarters or our Houston, TX office for a free petroleum equipment consultation. Call 855-444-2732.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.theapecgroup.com/contact-us",
  },
  openGraph: {
    title: "Contact The APEC Group | Atlanta, GA & Houston, TX",
    description: "Get a free consultation with Atlanta's one stop shop for petroleum equipment. Call 855-444-2732 or request a quote online.",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Contact APEC | Atlanta, GA",
    description: "Reach APEC's Atlanta, GA headquarters or our Houston, TX office for a free petroleum equipment consultation.",
  },
};

const Contact: React.FC = () => {
  return (
    <div className="flex flex-col">
      <ContactPageSchema />
      <Hero />
      <IntroContact />
      <OurOffices />
      <ContactCTA />
      <HowWeWork />
      <MainContact />
      <GoogleMaps />
    </div>
  );
};

export default Contact;
