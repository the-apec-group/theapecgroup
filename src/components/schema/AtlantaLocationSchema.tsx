import React from "react";
import SchemaMarkup from "./SchemaMarkup";

export default function AtlantaLocationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "GeneralContractor", "ProfessionalService"],
        "@id": "https://www.theapecgroup.com/locations/atlanta-ga#localbusiness",
        "name": "The APEC Group - Atlanta Corporate Headquarters",
        "legalName": "Atlanta Petroleum Equipment Company Inc.",
        "url": "https://www.theapecgroup.com/locations/atlanta-ga",
        "telephone": "+1-404-472-9200",
        "email": "sales@theapecgroup.com",
        "description":
          "Corporate headquarters of The APEC Group in Tucker, GA. Serving Metro Atlanta and Georgia with turnkey gas station construction, Georgia EPD UST compliance testing, forecourt canopy imaging, commercial fuel tanks fabricated by Metal Products USA, and 24/7 emergency repair.",
        "image": "https://www.theapecgroup.com/logos/APEC.webp",
        "logo": "https://www.theapecgroup.com/logos/APEC.webp",
        "priceRange": "$$",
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
          { "@type": "City", "name": "Atlanta" },
          { "@type": "City", "name": "Tucker" },
          { "@type": "City", "name": "Decatur" },
          { "@type": "City", "name": "Marietta" },
          { "@type": "City", "name": "Alpharetta" },
          { "@type": "City", "name": "Macon" },
          { "@type": "City", "name": "Savannah" },
          { "@type": "City", "name": "Augusta" },
          { "@type": "AdministrativeArea", "name": "Georgia" }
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
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday"
            ],
            "opens": "00:00",
            "closes": "23:59",
            "description": "24/7 Emergency Petroleum Maintenance & Tank Testing Dispatch"
          }
        ],
        "memberOf": [
          {
            "@type": "Organization",
            "name": "Georgia Tank & Environmental Contractors Association (GTECA)",
            "sameAs": "https://gteca.com/"
          },
          {
            "@type": "Organization",
            "name": "Georgia Association of Convenience Stores (GACS)",
            "sameAs": "https://www.gacs.com/"
          },
          {
            "@type": "Organization",
            "name": "Atlanta Retailers Association (ARA)",
            "sameAs": "https://www.araonline.us/"
          },
          {
            "@type": "Organization",
            "name": "Georgia Oilmen's Association (GOA)",
            "sameAs": "https://www.georgiaoilmensassoc.com/"
          },
          {
            "@type": "Organization",
            "name": "Petroleum Equipment Institute (PEI)",
            "sameAs": "https://www.pei.org/"
          }
        ],
        "knowsAbout": [
          "Georgia EPD Rules 391-3-15 Underground Storage Tank Compliance",
          "GTECA Certified Petroleum Tank Installation & Removal",
          "EPA 40 CFR Part 280 Regulations",
          "Wayne Fueling Systems Dispensers & Forecourt Automation",
          "Franklin Fueling Submersible Turbine Pumps & ATGs",
          "OPW Retail Fueling Secondary Containment Sumps",
          "UL 2085 Fireguard ASTs Fabricated by Metal Products USA",
          "Gas Station Canopy LED Imaging & ACM Cladding"
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.theapecgroup.com/locations/atlanta-ga#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What petroleum contractor services does APEC provide in Atlanta, GA?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The APEC Group provides turnkey gas station construction, Georgia EPD Rules 391-3-15 compliance inspections, underground (UST) and aboveground (AST) storage tank installations, Wayne and OPW dispenser maintenance, canopy re-imaging, and forecourt electrical installations throughout Metro Atlanta and North Georgia."
            }
          },
          {
            "@type": "Question",
            "name": "Does APEC handle Georgia EPD underground storage tank compliance testing?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. APEC's licensed technicians perform certified line tightness testing, automatic tank gauge (ATG) calibration, spill bucket and containment sump hydrostatic testing, and Stage I vapor recovery inspections in strict accordance with Georgia EPD Rules 391-3-15 and PEI RP1200."
            }
          },
          {
            "@type": "Question",
            "name": "Where can fuel retailers in Georgia procure UL 2085 and UL 142 fuel tanks?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Through APEC's turnkey partnership with sister company Metal Products USA, Georgia fuel operators receive direct fabrication and field installation of UL 2085 Fireguard® protected ASTs, Flameshield® double-wall tanks, and UL 1316 fiberglass USTs engineered to EPA specifications."
            }
          }
        ]
      }
    ]
  };

  return <SchemaMarkup id="atlanta-location-schema" data={schema} />;
}
