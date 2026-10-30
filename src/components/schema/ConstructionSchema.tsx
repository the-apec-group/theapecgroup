import SchemaMarkup from "./SchemaMarkup";

export default function ConstructionSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "GeneralContractor", "ProfessionalService"],
        "@id": "https://www.theapecgroup.com/#localbusiness-tucker",
        "name": "The APEC Group",
        "url": "https://www.theapecgroup.com",
        "telephone": "855-444-2732",
        "description":
          "Full-service turnkey commercial gas station construction — civil design, permitting, UST/AST installation, and ground-up builds across Georgia and Texas.",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "4732-E North Royal Atlanta Drive",
          "addressLocality": "Tucker",
          "addressRegion": "GA",
          "postalCode": "30084",
          "addressCountry": "US"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 33.8560,
          "longitude": -84.2155
        },
        "areaServed": [
          { "@type": "Place", "name": "Georgia" },
          { "@type": "Place", "name": "Texas" },
          { "@type": "Place", "name": "Atlanta" },
          { "@type": "Place", "name": "Houston" }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://www.theapecgroup.com/services/gas-station-construction#service",
        "serviceType": "Gas Station Construction",
        "provider": {
          "@id": "https://www.theapecgroup.com/#localbusiness-tucker"
        },
        "areaServed": [
          { "@type": "Place", "name": "Georgia" },
          { "@type": "Place", "name": "Texas" },
          { "@type": "Place", "name": "Atlanta" },
          { "@type": "Place", "name": "Houston" }
        ],
        "description": "Full-service turnkey commercial gas station construction — civil design, permitting, UST installation, and ground-up builds across Georgia and Texas."
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.theapecgroup.com/services/gas-station-construction#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.theapecgroup.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://www.theapecgroup.com/services"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Gas Station Construction",
            "item": "https://www.theapecgroup.com/services/gas-station-construction"
          }
        ]
      }
    ]
  };

  return <SchemaMarkup id="construction-schema" data={schema} />;
}
