"use client";
import SchemaMarkup from "./SchemaMarkup";

export default function BlogsFAQSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How often is the blog updated?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We add new posts every week — covering timely trends, updates, and expert advice."
        }
      },
      {
        "@type": "Question",
        "name": "Is the blog content relevant to my region?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes — we provide insights specific across Georgia and national regulations."
        }
      },
      {
        "@type": "Question",
        "name": "Can I request topics or ask questions?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. Contact us to request a topic or clarification — we may turn it into a future post."
        }
      },
      {
        "@type": "Question",
        "name": "Is this content beginner-friendly?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes — our content is written in clear, natural language while offering real value for industry pros."
        }
      },
      {
        "@type": "Question",
        "name": "Can I share the blog posts with my team or customers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes — please do! Sharing helps fuel smarter, safer operations across the industry."
        }
      }
    ]
  };

  return <SchemaMarkup id="blogs-faq-schema" data={schema} />;
}
