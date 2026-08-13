"use client";
import React from "react";
import ServicePage from "@/components/servicesMain";

const MainImaging: React.FC = () => (
  <ServicePage
    eyebrow="Canopy Imaging"
    bannerHeading={
      <>
        Make a bold, <br />
        lasting impression.
      </>
    }
    bannerBody={
      <>
        Your canopy is more than a structure — it’s your gas station’s first
        impression.{" "}
        <span className="font-semibold text-white/80">The APEC Group</span>{" "}
        provides custom canopy imaging solutions that enhance your brand,
        attract customers, and help your station stand out. With 35+ years of
        experience, we handle design, production, and installation to ensure
        your canopy looks as good as it performs.
      </>
    }
    bannerTagline="Let’s help your station make a bold, lasting impression."
    whyHeading={
      <>
        Why Choose APEC For{" "}
        <span className="text-[#c62931]">Canopy Imaging?</span>
      </>
    }
    whySubtext="35+ years turning canopies into brand landmarks across Georgia."
    checklistItems={[
      "35+ years designing and installing canopy branding across Georgia",
      "In-house design, production, and installation — one team, start to finish",
      "Weather-resistant materials built for Georgia's heat, storms, and UV exposure",
      "LED lighting integration that cuts energy costs and boosts visibility at night",
      "Refurbishment expertise — we can refresh an aging canopy without a full rebuild",
    ]}
    servicesHeading={
      <>
        Our Canopy Imaging{" "}
        <span className="text-[#c62931]">Solutions Include.</span>
      </>
    }
    badges={[
      "Custom canopy design and branding",
      "Production of durable canopy signage and elements",
      "Full canopy imaging installation",
      "Canopy and C-store build-out",
      "LED lighting integration",
      "Refurbishment of existing canopies",
    ]}
    formId="ImagingContactForm"
    formHeading={
      <>
        Canopy Imaging <span className="text-[#c62931]">Service Request.</span>
      </>
    }
    formspreeUrl="https://formspree.io/f/mvgrloby"
    formPlaceholder="Tell us about your project..."
    formButtonLabel="Send Request"
  />
);

export default MainImaging;
