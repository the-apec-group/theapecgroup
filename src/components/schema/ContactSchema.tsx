import SchemaMarkup from "./SchemaMarkup";

export default function ContactPageSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": "https://www.theapecgroup.com/contact-us#contactpage",
        "url": "https://www.theapecgroup.com/contact-us",
        "name": "Contact The APEC Group",
        "description": "Contact The APEC Group in Atlanta, GA or Houston, TX for commercial gas station construction, petroleum equipment, environmental compliance, and 24/7 emergency dispatch.",
        "mainEntity": {
          "@type": "Organization",
          "@id": "https://www.theapecgroup.com/#organization",
          "name": "The APEC Group",
          "legalName": "Atlanta Petroleum Equipment Company Inc.",
          "url": "https://www.theapecgroup.com",
          "logo": "https://www.theapecgroup.com/logos/APEC.webp",
          "email": "sales@theapecgroup.com",
          "contactPoint": [
            {
              "@type": "ContactPoint",
              "telephone": "+1-855-444-2732",
              "contactType": "Customer Service & 24/7 Emergency Dispatch",
              "areaServed": ["US-GA", "US-TX", "US"],
              "availableLanguage": "English"
            },
            {
              "@type": "ContactPoint",
              "telephone": "+1-404-472-9200",
              "contactType": "Atlanta Corporate Headquarters",
              "areaServed": "US-GA",
              "availableLanguage": "English"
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
          ]
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.theapecgroup.com/contact-us#breadcrumb",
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
            "name": "Contact Us",
            "item": "https://www.theapecgroup.com/contact-us"
          }
        ]
      }
    ]
  };

  return <SchemaMarkup id="contact-page-schema" data={schema} />;
}
