import SchemaMarkup from "./SchemaMarkup";

export default function EnvironmentalComplianceSchema() {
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
          "Certified environmental compliance solutions, UST testing, SPCC plans, and regulatory management for petroleum systems across Georgia and Texas.",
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
          "https://www.theapecgroup.com/services/environmental-compliance-solutions#service",
        "serviceType": "Environmental Compliance Solutions",
        "provider": {
          "@id": "https://www.theapecgroup.com/#localbusiness-tucker",
        },
        "areaServed": [
          { "@type": "Place", "name": "Georgia" },
          { "@type": "Place", "name": "Texas" },
          { "@type": "Place", "name": "Atlanta" },
        ],
        "description":
          "Specialized environmental compliance services for petroleum systems, including certified UST/AST inspections, EPA SPCC plans, Georgia EPD compliance, Texas TCEQ Title 30 TAC 334 testing, and leak remediation.",
      },
      {
        "@type": "FAQPage",
        "@id":
          "https://www.theapecgroup.com/services/environmental-compliance-solutions#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name":
              "Who do you serve with your environmental compliance services?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group provides certified environmental compliance services for retail gas stations, commercial fleet yards, municipal fueling depots, and wholesale fuel distribution terminals across Georgia and Texas. We manage routine monthly inspections, annual regulatory certifications, and full site environmental remediation.",
            },
          },
          {
            "@type": "Question",
            "name": "Can you handle all compliance paperwork and permitting?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group prepares, manages, and submits all required environmental compliance documentation, operating permits, and inspection records to regulatory authorities. We interface directly with the EPA, Georgia EPD, and Texas Commission on Environmental Quality (TCEQ) to ensure continuous compliance and avoid regulatory fines.",
            },
          },
          {
            "@type": "Question",
            "name": "Do you provide spill prevention and response?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group develops site-specific Spill Prevention, Control, and Countermeasure (SPCC) plans and delivers certified emergency spill containment services. Our teams install overfill protection devices, inspect containment sumps, and maintain rapid emergency response units to mitigate hazardous fuel release risks immediately.",
            },
          },
          {
            "@type": "Question",
            "name": "Are your services specific to Georgia and Texas regulations?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group maintains certified compliance technicians specialized in Georgia Environmental Protection Division (EPD) Rules 391-3-15 and Texas Commission on Environmental Quality (TCEQ) Title 30 TAC Chapter 334. We ensure full alignment with state-specific underground storage tank (UST) rules, testing intervals, and reporting protocols.",
            },
          },
          {
            "@type": "Question",
            "name": "Can you test our tanks and lines for leaks?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The APEC Group performs certified tightness testing for underground storage tanks (USTs), pressurized fuel product lines, and mechanical line leak detectors (MLLD/PLLD). Using precision hydrostatic testing and digital Automatic Tank Gauge (ATG) certifications, we identify sub-surface vapor and liquid leaks before environmental contamination occurs.",
            },
          },
        ],
      },
    ],
  };

  return <SchemaMarkup id="environmental-compliance-schema" data={schema} />;
}
