import SchemaMarkup from "./SchemaMarkup";

export default function ElectricalSchema() {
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
          "Commercial petroleum electrical contractor services for retail fueling sites and commercial fleet yards across Georgia, Texas, and the Southeast.",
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
        "@id": "https://www.theapecgroup.com/services/gas-station-electrical#service",
        "serviceType": "Gas Station Electrical Services",
        "provider": {
          "@id": "https://www.theapecgroup.com/#localbusiness-tucker",
        },
        "areaServed": [
          { "@type": "Place", "name": "Georgia" },
          { "@type": "Place", "name": "Texas" },
          { "@type": "Place", "name": "Atlanta" },
        ],
        "description":
          "Commercial petroleum electrical contracting including NEC Class 1 Division 1 hazardous wiring, canopy and lot LED lighting, emergency shutoff switches, and automatic tank gauge installations.",
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.theapecgroup.com/services/gas-station-electrical#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Who do you serve with your electrical services?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group provides specialized commercial petroleum electrical services to retail gas stations, convenience store operators, commercial fleet depots, and wholesale fuel terminals across Georgia and Texas. We support single-store upgrades as well as enterprise multi-site electrical standardization programs.",
            },
          },
          {
            "@type": "Question",
            "name": "Do you handle both new builds and existing stations?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group delivers complete electrical contracting for ground-up fueling construction as well as electrical modernization for existing stations. We execute service panel upgrades, generator transfer switches, dispenser rewiring, and LED retrofits with zero unplanned interruptions to active fuel sales.",
            },
          },
          {
            "@type": "Question",
            "name": "Are your services code-compliant?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group executes licensed commercial electrical work meeting National Electrical Code (NEC) hazardous-location standards (Class 1, Division 1 and 2), OSHA safety regulations, and local municipal codes for fuel dispensers, emergency shut-offs, canopy lighting, and automatic tank gauge consoles.",
            },
          },
          {
            "@type": "Question",
            "name": "Do you install canopy and lot lighting?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group designs and installs high-efficiency, commercial-grade LED canopy fixtures, perimeter lot pole lights, building wall packs, and illuminated signage. Our photometric layouts maximize driver visibility and customer safety while drastically reducing monthly kilowatt-hour consumption for retail station owners.",
            },
          },
          {
            "@type": "Question",
            "name": "Do you provide emergency electrical service?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group operates 24/7 on-call emergency electrical support to resolve power outages, tripped dispenser breaker circuits, emergency stop (E-Stop) malfunctions, and tank monitor communication drops. Our master electricians troubleshoot hazardous petroleum wiring rapidly to restore revenue generation safely.",
            },
          },
        ],
      },
    ],
  };

  return <SchemaMarkup id="electrical-schema" data={schema} />;
}
