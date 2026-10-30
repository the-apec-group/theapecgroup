import SchemaMarkup from "./SchemaMarkup";

export default function HomeSchema() {
  const offerCatalog = {
    "@type": "OfferCatalog",
    "name": "Petroleum Equipment, Construction & Compliance Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Gas Station Construction",
          "url": "https://www.theapecgroup.com/services/gas-station-construction",
          "description": "Turnkey commercial gas station construction, civil engineering, underground storage tank installation, and site commissioning."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Environmental Compliance Solutions",
          "url": "https://www.theapecgroup.com/services/environmental-compliance-solutions",
          "description": "Certified UST/AST tightness testing, EPA SPCC plans, Georgia EPD compliance, and Texas TCEQ Chapter 334 inspections."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Gas Station Electrical Services",
          "url": "https://www.theapecgroup.com/services/gas-station-electrical",
          "description": "Licensed NEC Class 1 Division 1 hazardous wiring, canopy and lot lighting, emergency shutoff switches, and ATG console wiring."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Canopy & Imaging Solutions",
          "url": "https://www.theapecgroup.com/services/canopy-imaging-solutions",
          "description": "Architectural canopy design, structural fabrication, high-output LED fascia lighting, and retail gas station brand imaging."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Gas Station Financing",
          "url": "https://www.theapecgroup.com/services/gas-station-financing",
          "description": "Flexible commercial lending, SBA 7(a)/504 loan packaging, and equipment financing for fuel retailers."
        }
      }
    ]
  };

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://www.theapecgroup.com/#website",
        "url": "https://www.theapecgroup.com/",
        "name": "The APEC Group",
        "alternateName": "Atlanta Petroleum Equipment Company Inc.",
        "description": "One-stop-shop for all petroleum needs — fuels, tanks, pumps, compliance, and emergency services across Georgia, Texas, and the Southeast.",
        "publisher": {
          "@id": "https://www.theapecgroup.com/#localbusiness-tucker"
        },
        "inLanguage": "en-US"
      },
      {
        "@type": ["LocalBusiness", "GeneralContractor", "ProfessionalService"],
        "@id": "https://www.theapecgroup.com/#localbusiness-tucker",
        "name": "The APEC Group - Atlanta Headquarters",
        "legalName": "Atlanta Petroleum Equipment Company Inc.",
        "url": "https://www.theapecgroup.com/",
        "telephone": "855-444-2732",
        "email": "sales@theapecgroup.com",
        "description": "One-stop-shop for all petroleum needs — fuels, tanks, pumps, compliance, and emergency services. Serving Georgia, Texas, and the Southeast since 1989.",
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
        "hasOfferCatalog": offerCatalog,
        "knowsAbout": [
          "Wayne Fueling Systems Dispensers",
          "OPW Retail Fueling Containment & Nozzles",
          "Verifone Forecourt POS & Commander Site Controller",
          "Franklin Fueling Systems Submersible Turbine Pumps",
          "Dover Fueling Solutions",
          "UL 2085 Protected AST Tanks",
          "UL 142 Aboveground Storage Tanks",
          "UL 1316 Underground Fiberglass Storage Tanks",
          "Underground Storage Tank (UST) Installation & Removal",
          "Aboveground Storage Tank (AST) Engineering",
          "EPA 40 CFR Part 280 Regulations",
          "Georgia EPD UST Environmental Compliance",
          "TCEQ Title 30 TAC Chapter 334 Compliance"
        ],
        "areaServed": [
          { "@type": "Place", "name": "Georgia" },
          { "@type": "Place", "name": "Atlanta" },
          { "@type": "Place", "name": "Southeastern United States" }
        ],
        "memberOf": [
          {
            "@type": "Organization",
            "name": "Atlanta Retailers Association (ARA)",
            "sameAs": "https://www.araonline.us/"
          },
          {
            "@type": "Organization",
            "name": "Georgia Association of Convenience Stores (GACS)",
            "sameAs": "https://www.gacs.com/"
          },
          {
            "@type": "Organization",
            "name": "Georgia Oilmen's Association (GOA)",
            "sameAs": "https://www.georgiaoilmensassoc.com/"
          },
          {
            "@type": "Organization",
            "name": "Georgia Tank & Environmental Contractors Association (GTECA)",
            "sameAs": "https://gteca.com/"
          },
          {
            "@type": "Organization",
            "name": "Petroleum Equipment Institute (PEI)",
            "sameAs": "https://www.pei.org/"
          },
          {
            "@type": "Organization",
            "name": "Greater Houston Retailers Cooperative Association (GHRA)",
            "sameAs": "https://www.ghraonline.com/"
          },
          {
            "@type": "Organization",
            "name": "Texas Food & Fuel Association (TFFA)",
            "sameAs": "https://www.tffa.com/"
          }
        ],
        "slogan": "One-Stop-Shop for All Your Petroleum Needs",
        "foundingDate": "1989",
        "missionStatement": "We provide fast and quality execution at great value to our customers.",
        "sameAs": [
          "https://www.facebook.com/people/APEC-Group/100078538340182/",
          "https://www.linkedin.com/company/apec-group-petroleum-equipment-and-services",
          "https://twitter.com/theapecgroup",
          "https://www.instagram.com/the_apec_group/"
        ]
      },
      {
        "@type": ["LocalBusiness", "GeneralContractor", "ProfessionalService"],
        "@id": "https://www.theapecgroup.com/#localbusiness-houston",
        "name": "The APEC Group - Texas Branch",
        "legalName": "Atlanta Petroleum Equipment Company Inc.",
        "url": "https://www.theapecgroup.com/",
        "telephone": "855-444-2732",
        "email": "sales@theapecgroup.com",
        "description": "One-stop-shop for all petroleum needs — fuels, tanks, pumps, compliance, and emergency services. Texas regional branch serving Houston and statewide.",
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
          "latitude": 29.8184,
          "longitude": -95.3995
        },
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
        "hasOfferCatalog": offerCatalog,
        "knowsAbout": [
          "Wayne Fueling Systems Dispensers",
          "OPW Retail Fueling Containment & Nozzles",
          "Verifone Forecourt POS & Commander Site Controller",
          "Franklin Fueling Systems Submersible Turbine Pumps",
          "Dover Fueling Solutions",
          "UL 2085 Protected AST Tanks",
          "UL 142 Aboveground Storage Tanks",
          "UL 1316 Underground Fiberglass Storage Tanks",
          "Underground Storage Tank (UST) Installation & Removal",
          "Aboveground Storage Tank (AST) Engineering",
          "EPA 40 CFR Part 280 Regulations",
          "Texas Commission on Environmental Quality (TCEQ) Title 30 TAC 334",
          "Georgia EPD UST Environmental Compliance"
        ],
        "areaServed": [
          { "@type": "Place", "name": "Texas" },
          { "@type": "Place", "name": "Houston" }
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
          },
          {
            "@type": "Organization",
            "name": "Atlanta Retailers Association (ARA)",
            "sameAs": "https://www.araonline.us/"
          },
          {
            "@type": "Organization",
            "name": "Georgia Association of Convenience Stores (GACS)",
            "sameAs": "https://www.gacs.com/"
          },
          {
            "@type": "Organization",
            "name": "Georgia Oilmen's Association (GOA)",
            "sameAs": "https://www.georgiaoilmensassoc.com/"
          },
          {
            "@type": "Organization",
            "name": "Georgia Tank & Environmental Contractors Association (GTECA)",
            "sameAs": "https://gteca.com/"
          }
        ],
        "slogan": "One-Stop-Shop for All Your Petroleum Needs",
        "foundingDate": "1989",
        "sameAs": [
          "https://www.facebook.com/people/APEC-Group/100078538340182/",
          "https://www.linkedin.com/company/apec-group-petroleum-equipment-and-services",
          "https://twitter.com/theapecgroup",
          "https://www.instagram.com/the_apec_group/"
        ]
      },
      {
        "@type": "Service",
        "@id": "https://www.theapecgroup.com/#petroleumService",
        "serviceType": "Commercial Petroleum Equipment and Construction Solutions",
        "provider": {
          "@id": "https://www.theapecgroup.com/#localbusiness-tucker"
        },
        "areaServed": [
          { "@type": "Place", "name": "Georgia" },
          { "@type": "Place", "name": "Texas" },
          { "@type": "Place", "name": "Atlanta" }
        ],
        "description": "Complete petroleum equipment, fueling infrastructure construction, UST/AST installation, EPA and state compliance management, and 24/7 emergency response services."
      }
    ]
  };

  return <SchemaMarkup id="home-schema" data={schema} />;
}
