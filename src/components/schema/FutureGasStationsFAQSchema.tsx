"use client";
import SchemaMarkup from "./SchemaMarkup";

export default function FutureGasStationsFAQSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How gas stations work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Gas stations provide fuel to vehicles through pumps, where customers select fuel types, pay, and fill their tanks."
        }
      },
      {
        "@type": "Question",
        "name": "Why gas stations have different prices?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Prices vary due to factors like location, supply chain costs, competition, taxes, and oil market fluctuations."
        }
      },
      {
        "@type": "Question",
        "name": "Can gas stations cash checks?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we receive cash checks, and some gas stations may offer check-cashing services, but it depends on the location and available amenities."
        }
      }
    ]
  };

  return <SchemaMarkup id="future-gas-stations-faq-schema" data={schema} />;
}
