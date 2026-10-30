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
            "name": "What petroleum contractor services does APEC provide in Atlanta and Georgia?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The APEC Group provides single-source commercial petroleum contracting throughout Georgia, including turnkey gas station construction, underground storage tank (UST) and aboveground (AST) installation, Georgia EPD Rules 391-3-15 compliance inspections, Wayne dispenser setup, canopy imaging, and 24/7 emergency dispatch from our Tucker, GA headquarters."
            }
          },
          {
            "@type": "Question",
            "name": "How does APEC ensure compliance with Georgia EPD UST regulations?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "APEC's certified technicians conduct annual line tightness and leak detector testing, triennial spill bucket and containment sump hydrostatic testing (PEI RP1200), automatic tank gauge (ATG) calibrations, and Stage I vapor recovery testing in full conformance with Georgia EPD Rules 391-3-15 and EPA 40 CFR Part 280 standards."
            }
          },
          {
            "@type": "Question",
            "name": "Where are APEC's commercial fuel storage tanks manufactured?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Commercial atmospheric steel tanks — including UL 2085 Fireguard® thermally insulated ASTs, UL 142 Flameshield® double-wall tanks, and custom split-compartment models — are fabricated in partnership with sister manufacturing company Metal Products USA and installed to strict engineering specifications by The APEC Group."
            }
          },
          {
            "@type": "Question",
            "name": "What areas of Georgia does the Tucker headquarters service?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "From our Tucker corporate office, APEC crews mobilize across Metro Atlanta (Fulton, DeKalb, Gwinnett, Cobb, Clayton, Cherokee counties) as well as North Georgia, Macon, Augusta, Columbus, and Savannah with dedicated heavy civil equipment and certified technicians."
            }
          }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.theapecgroup.com/locations/atlanta-ga#breadcrumb",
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
            "name": "Locations",
            "item": "https://www.theapecgroup.com/locations"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Atlanta, GA",
            "item": "https://www.theapecgroup.com/locations/atlanta-ga"
          }
        ]
      }
    ]
  };

  return <SchemaMarkup id="atlanta-location-schema" data={schema} />;
}
