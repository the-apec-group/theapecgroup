"use client";
import React from "react";
import SchemaMarkup from "./SchemaMarkup";

type ServiceSchemaProps = {
  name: string;
  description: string;
  url: string;
};

export default function ServiceSchema({ name, description, url }: ServiceSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    "serviceType": name,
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
    "description": description
  };

  return <SchemaMarkup id={`service-schema-${url}`} data={schema} />;
}
