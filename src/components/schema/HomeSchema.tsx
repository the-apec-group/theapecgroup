import SchemaMarkup from "./SchemaMarkup";

export default function HomeSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://www.theapecgroup.com/#localbusiness-tucker",
        "name": "The APEC Group",
        "url": "https://www.theapecgroup.com/",
        "telephone": "855-444-2732",
        "description": "One-stop-shop for all petroleum needs — fuels, tanks, pumps, compliance, and emergency services. Serving Georgia, Texas, and Atlanta since 1989.",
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
        "areaServed": [
          { "@type": "Place", "name": "Georgia" },
          { "@type": "Place", "name": "Atlanta" }
        ],
        "memberOf": [
          {
            "@type": "Organization",
            "name": "Atlanta Retailers Association",
            "sameAs": "https://www.araonline.us/"
          },
          {
            "@type": "Organization",
            "name": "Georgia Association of Convenience Stores (GACS)",
            "sameAs": "http://gacs.com/"
          },
          {
            "@type": "Organization",
            "name": "Georgia Oilman’s Association",
            "sameAs": "https://www.georgiaoilmensassoc.com/"
          },
          {
            "@type": "Organization",
            "name": "Georgia Tank & Environmental Contractors Association (GTECA)",
            "sameAs": "https://www.gteca.com/"
          },
          {
            "@type": "Organization",
            "name": "Petroleum Equipment Institute (PEI)",
            "sameAs": "https://pei.org/"
          }
        ],
        "slogan": "One-Stop-Shop for All Your Petroleum Needs",
        "foundingDate": "1989",
        "missionStatement": "We provide fast and quality execution at great value to our customers.",
        "sameAs": [
          "https://www.facebook.com/theapecgroup",
          "https://www.linkedin.com/company/theapecgroup"
        ]
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://www.theapecgroup.com/#localbusiness-houston",
        "name": "The APEC Group",
        "url": "https://www.theapecgroup.com/",
        "telephone": "855-444-2732",
        "description": "One-stop-shop for all petroleum needs — fuels, tanks, pumps, compliance, and emergency services. Branch office serving Texas.",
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
            "name": "Texas Food & Fuel Association",
            "sameAs": "https://www.tffa.com/"
          }
        ],
        "slogan": "One-Stop-Shop for All Your Petroleum Needs",
        "foundingDate": "1989",
        "sameAs": [
          "https://www.facebook.com/theapecgroup",
          "https://www.linkedin.com/company/theapecgroup"
        ]
      },
      {
        "@type": "Service",
        "@id": "https://www.theapecgroup.com/#petroleumService",
        "serviceType": "Petroleum Products and Fuel System Solutions",
        "provider": {
          "@id": "https://www.theapecgroup.com/#localbusiness-tucker"
        },
        "areaServed": [
          { "@type": "Place", "name": "Georgia" },
          { "@type": "Place", "name": "Texas" },
          { "@type": "Place", "name": "Atlanta" }
        ],
        "description": "Complete petroleum solutions including fuel supply, lubricants, tank installation, monitoring, compliance management, and emergency response services."
      }
    ]
  };

  return <SchemaMarkup id="home-schema" data={schema} />;
}
