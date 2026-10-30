import React from "react";
import SchemaMarkup from "./SchemaMarkup";

export default function HoustonLocationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "GeneralContractor", "ProfessionalService"],
        "@id": "https://www.theapecgroup.com/locations/houston-tx#localbusiness",
        "name": "The APEC Group - Houston Regional Branch",
        "legalName": "Atlanta Petroleum Equipment Company Inc.",
        "url": "https://www.theapecgroup.com/locations/houston-tx",
        "telephone": "+1-855-444-2732",
        "email": "sales@theapecgroup.com",
        "description":
          "Regional Texas branch of The APEC Group located at 505 Garden Oaks Blvd, Houston, TX. Providing turnkey gas station construction, TCEQ Title 30 TAC Chapter 334 compliance testing, forecourt equipment installation, commercial fuel tanks fabricated by Metal Products USA, and 24/7 service across Greater Houston and Southeast Texas.",
        "image": "https://www.theapecgroup.com/logos/APEC.webp",
        "logo": "https://www.theapecgroup.com/logos/APEC.webp",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "505 Garden Oaks Blvd",
          "addressLocality": "Houston",
          "addressRegion": "TX",
          "postalCode": "77018",
          "addressCountry": "US"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 29.8188,
          "longitude": -95.4055
        },
        "areaServed": [
          { "@type": "City", "name": "Houston" },
          { "@type": "City", "name": "Pasadena" },
          { "@type": "City", "name": "Sugar Land" },
          { "@type": "City", "name": "The Woodlands" },
          { "@type": "City", "name": "Katy" },
          { "@type": "City", "name": "Baytown" },
          { "@type": "City", "name": "Galveston" },
          { "@type": "City", "name": "Beaumont" },
          { "@type": "AdministrativeArea", "name": "Texas" }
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
            "description": "24/7 Emergency Petroleum Maintenance & Spill Response Dispatch"
          }
        ],
        "memberOf": [
          {
            "@type": "Organization",
            "name": "Greater Houston Retailers Cooperative Association (GHRA)",
            "sameAs": "https://www.ghraonline.com/"
          },
          {
            "@type": "Organization",
            "name": "Texas Food & Fuel Association (TFFA)",
            "sameAs": "https://www.tffa.com/"
          },
          {
            "@type": "Organization",
            "name": "Petroleum Equipment Institute (PEI)",
            "sameAs": "https://www.pei.org/"
          }
        ],
        "knowsAbout": [
          "Texas Commission on Environmental Quality (TCEQ) Title 30 TAC Chapter 334",
          "Harris County Fire Marshal Commercial Fuel Storage Regulations",
          "City of Houston Fuel System Permitting",
          "Stage I and Stage II Vapor Recovery Testing",
          "TCEQ Licensed UST Contractor & Tester Oversight",
          "Wayne Fueling Systems Dispensers & Verifone Commander Integration",
          "UL 2085 and UL 142 ASTs Fabricated by Metal Products USA",
          "Forecourt Canopy Installation & Architectural ACM Facias"
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.theapecgroup.com/locations/houston-tx#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What petroleum contractor services does APEC provide in Houston and Texas?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The APEC Group provides full-service petroleum contracting across Greater Houston and Southeast Texas, including turnkey gas station construction, TCEQ Title 30 TAC Chapter 334 compliance testing, underground (UST) and aboveground (AST) storage tank installations, Wayne dispenser setup, canopy imaging, and 24/7 emergency field repair."
            }
          },
          {
            "@type": "Question",
            "name": "Does APEC handle TCEQ Title 30 TAC Chapter 334 compliance inspections?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Our licensed Texas technicians conduct annual line tightness and leak detector testing, triennial spill bucket and containment sump hydrostatic testing, automatic tank gauge (ATG) calibrations, and Stage I/II vapor recovery testing in full accordance with Texas Commission on Environmental Quality (TCEQ) regulations."
            }
          },
          {
            "@type": "Question",
            "name": "Is APEC affiliated with Greater Houston Retailers Cooperative Association (GHRA)?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. The APEC Group is an active member and preferred petroleum equipment vendor for GHRA members throughout Houston and Southeast Texas, providing co-op members with competitive pricing, specialized forecourt equipment packages, and priority dispatch."
            }
          },
          {
            "@type": "Question",
            "name": "Where can Texas fuel operators procure commercial fuel storage tanks?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Commercial storage tanks installed by APEC — including UL 2085 Fireguard® thermally insulated ASTs, UL 142 Flameshield® double-wall tanks, and UL 1316 fiberglass USTs — are custom-fabricated in partnership with sister company Metal Products USA and installed to strict EPA 40 CFR 280 and TCEQ engineering guidelines."
            }
          }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.theapecgroup.com/locations/houston-tx#breadcrumb",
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
            "name": "Houston, TX",
            "item": "https://www.theapecgroup.com/locations/houston-tx"
          }
        ]
      }
    ]
  };

  return <SchemaMarkup id="houston-location-schema" data={schema} />;
}
