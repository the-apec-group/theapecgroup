import MainContact from "./sections/main";
import Hero from "./sections/hero";
import { Metadata } from "next";
import GoogleMaps from "./sections/googleMaps";
import OurOffices from "./sections/ourOffices";
import HowWeWork from "./sections/howWeWork";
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
    description:
      "Get a free consultation with Atlanta's one stop shop for petroleum equipment. Call 855-444-2732 or request a quote online.",
    url: "https://www.theapecgroup.com/contact-us",
    type: "website",
    images: [
      {
        url: "https://www.theapecgroup.com/images/apec-og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact The APEC Group",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact APEC | Atlanta, GA",
    description:
      "Reach APEC's Atlanta, GA headquarters or our Houston, TX office for a free petroleum equipment consultation.",
    images: ["https://www.theapecgroup.com/images/apec-og-image.png"],
  },
};

const Contact: React.FC = () => {
  return (
    <main className="flex flex-col">
      <ContactPageSchema />
      <Hero />
      <MainContact />
      <OurOffices />
      <GoogleMaps />
      <HowWeWork />
    </main>
  );
};

export default Contact;
