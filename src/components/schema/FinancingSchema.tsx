import SchemaMarkup from "./SchemaMarkup";

export default function FinancingSchema() {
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
          "Commercial gas station and petroleum equipment financing solutions across Georgia, Texas, and the Southeast.",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "4732-E North Royal Atlanta Drive",
          "addressLocality": "Tucker",
          "addressRegion": "GA",
          "postalCode": "30084",
          "addressCountry": "US",
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 33.8560,
          "longitude": -84.2155,
        },
        "areaServed": [
          { "@type": "Place", "name": "Georgia" },
          { "@type": "Place", "name": "Texas" },
          { "@type": "Place", "name": "Atlanta" },
        ],
      },
      {
        "@type": "Service",
        "@id":
          "https://www.theapecgroup.com/services/gas-station-financing#service",
        "serviceType": "Gas Station Financing",
        "provider": {
          "@id": "https://www.theapecgroup.com/#localbusiness-tucker",
        },
        "areaServed": [
          { "@type": "Place", "name": "Georgia" },
          { "@type": "Place", "name": "Texas" },
          { "@type": "Place", "name": "Atlanta" },
        ],
        "description":
          "Flexible commercial lending, SBA loan packaging, and equipment lease financing for gas station construction, remodels, and equipment upgrades.",
      },
      {
        "@type": "FAQPage",
        "@id":
          "https://www.theapecgroup.com/services/gas-station-financing#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name":
              "Do you provide financing directly or connect us with lenders?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group partners with premier petroleum-focused financial institutions, SBA 7(a) and 504 lenders, and commercial equipment leasing partners. We connect fuel retailers directly with specialized capital providers who understand fuel inventory, tank depreciation schedules, and commercial petroleum asset valuations.",
            },
          },
          {
            "@type": "Question",
            "name":
              "Can you help with both construction and equipment financing?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Yes. The APEC Group structures financing solutions covering ground-up construction loans, convenience store remodeling capital, and equipment lease-to-own programs. Operators can finance new underground storage tanks (USTs), EMV-compliant fuel dispensers, electronic point-of-sale systems, and canopy re-imaging packages.",
            },
          },
          {
            "@type": "Question",
            "name": "Where do you offer gas station financing services?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group assists fuel retailers, fleet operators, and commercial investors throughout Georgia, Texas, and across the Southeastern United States. Our lending network provides competitive regional interest rates, flexible loan terms, and tailored down-payment structures aligned with regional commercial real estate guidelines.",
            },
          },
          {
            "@type": "Question",
            "name": "Is financing available for remodels or site upgrades?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group facilitates capital financing for convenience store interior remodels, EMV dispenser compliance retrofits, EV charging station additions, and mandated UST environmental upgrades. Flexible equipment loans allow operators to modernize retail assets without exhausting working capital reserves.",
            },
          },
          {
            "@type": "Question",
            "name": "How quickly can financing be arranged?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Equipment financing approvals often close within 48 to 72 hours, while comprehensive ground-up construction loans and SBA financing typically require 30 to 60 days. The APEC Group accelerates application processing by supplying pre-approved equipment quotes, project specifications, and construction schedules.",
            },
          },
        ],
      },
    ],
  };

  return <SchemaMarkup id="financing-schema" data={schema} />;
}
