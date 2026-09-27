import SchemaMarkup from "./SchemaMarkup";

export default function CanopyImagingSchema() {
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
          "Custom commercial gas station canopy design, fabrication, LED lighting, and re-imaging across Georgia, Texas, and the Southeast.",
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
          "https://www.theapecgroup.com/services/canopy-imaging-solutions#service",
        "serviceType": "Canopy Imaging Solutions",
        "provider": {
          "@id": "https://www.theapecgroup.com/#localbusiness-tucker",
        },
        "areaServed": [
          { "@type": "Place", "name": "Georgia" },
          { "@type": "Place", "name": "Texas" },
          { "@type": "Place", "name": "Atlanta" },
        ],
        "description":
          "Full-service canopy imaging including custom design, structural fabrication, ACM fascia panels, LED lighting, and brand re-imaging for retail gas stations.",
      },
      {
        "@type": "FAQPage",
        "@id":
          "https://www.theapecgroup.com/services/canopy-imaging-solutions#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Do you handle both design and installation?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group delivers turnkey canopy imaging solutions from custom architectural concept design and 3D brand renderings through structural steel engineering, fabrication, and certified field installation. We act as single-source contractor for independent retailers and major national fuel brands.",
            },
          },
          {
            "@type": "Question",
            "name": "Can you update or refresh an existing canopy?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group refurbishes and re-images existing fueling canopies through structural fascia replacements, ACM (aluminum composite material) paneling, modern brand decals, and high-output LED under-canopy lighting. Re-imaging enhances curb appeal and increases daily customer traffic at a fraction of rebuild costs.",
            },
          },
          {
            "@type": "Question",
            "name": "Where do you offer canopy imaging services?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group provides canopy fabrication, imaging, and re-branding services across Georgia, Texas, and neighboring Southeastern markets. Our installation crews are equipped with boom trucks, cranes, and certified rigging equipment to execute rapid site branding with minimal forecourt disruption.",
            },
          },
          {
            "@type": "Question",
            "name": "Are the materials weather-resistant?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group utilizes industrial-grade, weather-resistant aluminum composite panels, UV-stabilized architectural exterior vinyls, galvanized structural steel, and sealed IP67-rated exterior LED fixtures. Our materials are engineered to withstand high wind loads, intense UV exposure, and severe Southeastern weather conditions.",
            },
          },
          {
            "@type": "Question",
            "name": "Can you integrate lighting or digital signage?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group seamlessly integrates dimmable LED under-canopy fixtures, perimeter LED light bands, high-resolution electronic price displays, and digital pump-topper signage. All electrical lighting is installed by licensed commercial electricians to ensure full NEC hazardous location code compliance.",
            },
          },
        ],
      },
    ],
  };

  return <SchemaMarkup id="canopy-imaging-schema" data={schema} />;
}
