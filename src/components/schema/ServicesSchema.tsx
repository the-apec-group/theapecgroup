import SchemaMarkup from "./SchemaMarkup";

export default function ServicesSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "GeneralContractor", "ProfessionalService"],
    "name": "The APEC Group",
    "url": "https://www.theapecgroup.com/services",
    "logo": "https://www.theapecgroup.com/logos/APEC.webp",
    "image": "https://www.theapecgroup.com/images/apec-og-image.png",
    "description":
      "The APEC Group offers turnkey commercial petroleum equipment services including gas station construction, environmental compliance, electrical contracting, canopy imaging, and commercial financing across Georgia, Texas, and the Southeast.",
    "telephone": "855-444-2732",
    "email": "sales@theapecgroup.com",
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
      { "@type": "Place", "name": "Atlanta" }
    ],
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "17:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59",
        "description": "24/7 Emergency Petroleum Maintenance & Spill Response Dispatch"
      }
    ],
    "sameAs": [
      "https://www.facebook.com/people/APEC-Group/100078538340182/",
      "https://www.linkedin.com/company/apec-group-petroleum-equipment-and-services",
      "https://twitter.com/theapecgroup",
      "https://www.instagram.com/the_apec_group/"
    ],
    "serviceType": "Petroleum Equipment & Construction Services",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Commercial Petroleum Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Gas Station Construction",
            "url": "https://www.theapecgroup.com/services/gas-station-construction",
            "description":
              "Turnkey commercial fueling station design, permitting, underground storage tank installation, and ground-up construction.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Environmental Compliance Solutions",
            "url": "https://www.theapecgroup.com/services/environmental-compliance-solutions",
            "description":
              "Certified UST/AST tightness testing, EPA SPCC plans, Georgia EPD compliance, and Texas TCEQ Chapter 334 inspections.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Gas Station Electrical Services",
            "url": "https://www.theapecgroup.com/services/gas-station-electrical",
            "description":
              "Licensed NEC Class 1 Division 1 hazardous wiring, canopy and lot lighting, emergency shutoff switches, and ATG console wiring.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Canopy & Imaging Solutions",
            "url": "https://www.theapecgroup.com/services/canopy-imaging-solutions",
            "description":
              "Architectural canopy design, structural fabrication, high-output LED fascia lighting, and retail gas station brand imaging.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Gas Station Financing",
            "url": "https://www.theapecgroup.com/services/gas-station-financing",
            "description":
              "Flexible commercial lending, SBA 7(a)/504 loan packaging, and equipment financing for fuel retailers.",
          },
        },
      ],
    },
  };

  return <SchemaMarkup id="services-schema" data={schema} />;
}
