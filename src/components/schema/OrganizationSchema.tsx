import SchemaMarkup from "./SchemaMarkup";

export default function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "The APEC Group",
    "legalName": "Atlanta Petroleum Equipment Company Inc.",
    "alternateName": ["The APEC Group", "APEC Petroleum Equipment", "APEC Group"],
    "url": "https://www.theapecgroup.com",
    "logo": "https://www.theapecgroup.com/logos/APEC.webp",
    "description":
      "The APEC Group (Atlanta Petroleum Equipment Company Inc.) is your one-stop-shop for commercial petroleum equipment, fuel storage tank installation (UL 2085, UL 142, UL 1316), forecourt automation, and environmental compliance solutions across Georgia, Texas, and the Southeast since 1989.",
    "foundingDate": "1989",
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+1-855-444-2732",
        "contactType": "Customer Service",
        "areaServed": ["US", "GA", "TX"],
        "availableLanguage": "en"
      },
      {
        "@type": "ContactPoint",
        "telephone": "+1-404-472-9200",
        "contactType": "Atlanta Corporate Office",
        "areaServed": "GA",
        "availableLanguage": "en"
      }
    ],
    "address": [
      {
        "@type": "PostalAddress",
        "streetAddress": "4732-E North Royal Atlanta Drive",
        "addressLocality": "Tucker",
        "addressRegion": "GA",
        "postalCode": "30084",
        "addressCountry": "US"
      },
      {
        "@type": "PostalAddress",
        "streetAddress": "505 Garden Oaks Blvd",
        "addressLocality": "Houston",
        "addressRegion": "TX",
        "postalCode": "77018",
        "addressCountry": "US"
      }
    ],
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
      "Texas Commission on Environmental Quality (TCEQ) Title 30 TAC 334"
    ],
    "memberOf": [
      {
        "@type": "Organization",
        "name": "Petroleum Equipment Institute (PEI)",
        "sameAs": "https://www.pei.org/"
      },
      {
        "@type": "Organization",
        "name": "Georgia Association of Convenience Stores (GACS)",
        "sameAs": "https://www.gacs.com/"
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
        "name": "Georgia Tank & Environmental Contractors Association (GTECA)",
        "sameAs": "https://gteca.com/"
      }
    ],
    "sameAs": [
      "https://twitter.com/theapecgroup",
      "https://www.instagram.com/the_apec_group/",
      "https://www.facebook.com/people/APEC-Group/100078538340182/",
      "https://www.linkedin.com/company/apec-group-petroleum-equipment-and-services"
    ]
  };

  return <SchemaMarkup id="organization-schema" data={schema} />;
}
