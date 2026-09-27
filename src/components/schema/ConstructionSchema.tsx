import SchemaMarkup from "./SchemaMarkup";

export default function ConstructionSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.theapecgroup.com/services/gas-station-construction#service",
    "serviceType": "Gas Station Construction",
    "provider": {
      "@type": ["LocalBusiness", "GeneralContractor", "ProfessionalService"],
      "@id": "https://www.theapecgroup.com/#localbusiness-tucker",
      "name": "The APEC Group",
      "url": "https://www.theapecgroup.com"
    },
    "areaServed": [
      { "@type": "Place", "name": "Georgia" },
      { "@type": "Place", "name": "Texas" },
      { "@type": "Place", "name": "Atlanta" }
    ],
    "description": "Full-service turnkey commercial gas station construction — civil design, permitting, UST installation, and ground-up builds across Georgia and Texas."
  };

  return <SchemaMarkup id="construction-schema" data={schema} />;
}
