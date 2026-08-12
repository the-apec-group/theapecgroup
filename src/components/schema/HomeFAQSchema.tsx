"use client";
import SchemaMarkup from "./SchemaMarkup";

export default function HomeFAQSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Who do you serve?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "APEC Group serves gas stations, fleet yards, fuel distributors, convenience stores, and commercial fueling sites across Georgia."
        }
      },
      {
        "@type": "Question",
        "name": "Do you supply petroleum products directly, or just install equipment?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Both. We provide fuels, lubricants, alternative fuels, and complete system services — tanks, pumps, lines, monitoring, compliance."
        }
      },
      {
        "@type": "Question",
        "name": "Can you help me choose the right products or equipment?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We assess your site's needs, fuel types, and growth plans to recommend safe, efficient, future-ready solutions."
        }
      },
      {
        "@type": "Question",
        "name": "Do you handle alternative fuels?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes — systems ready for ethanol blends, biodiesel, and more."
        }
      },
      {
        "@type": "Question",
        "name": "Can you manage compliance?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "100%. We handle permits, inspections, testing, and documentation — no hassle for you."
        }
      },
      {
        "@type": "Question",
        "name": "What if I have an emergency?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Call us. Our emergency response team acts fast to limit damage and restore operations."
        }
      },
      {
        "@type": "Question",
        "name": "Do you handle full fueling site projects?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes — from design to sign-off, we manage it all."
        }
      }
    ]
  };

  return <SchemaMarkup id="home-faq-schema" data={schema} />;
}
