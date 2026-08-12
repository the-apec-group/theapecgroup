"use client";
import SchemaMarkup from "./SchemaMarkup";

export default function ConstructionSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.theapecgroup.com/services/gas-station-construction#service",
    "serviceType": "Gas Station Construction",
    "provider": {
      "@type": "LocalBusiness",
      "name": "The APEC Group",
      "url": "https://www.theapecgroup.com"
    },
    "areaServed": [
      { "@type": "Place", "name": "Georgia" },
      { "@type": "Place", "name": "Texas" },
      { "@type": "Place", "name": "Atlanta" }
    ],
    "description": "Full-service gas station construction — design, build, and compliance — from Atlanta's trusted petroleum equipment partner since 1989."
  };

  return <SchemaMarkup id="construction-schema" data={schema} />;
}
