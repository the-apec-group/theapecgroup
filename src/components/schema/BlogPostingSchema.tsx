import React from "react";
import SchemaMarkup from "./SchemaMarkup";

type BlogPostingSchemaProps = {
  title: string;
  description: string;
  url: string;
  imageUrl: string;
  datePublished: string;
};

export default function BlogPostingSchema({
  title,
  description,
  url,
  imageUrl,
  datePublished,
}: BlogPostingSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        "headline": title,
        "image": [imageUrl],
        "datePublished": datePublished,
        "dateModified": datePublished,
        "author": {
          "@type": "Organization",
          "@id": "https://www.theapecgroup.com/#organization",
          "name": "The APEC Group",
          "url": "https://www.theapecgroup.com"
        },
        "publisher": {
          "@type": "Organization",
          "@id": "https://www.theapecgroup.com/#organization",
          "name": "The APEC Group",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.theapecgroup.com/logos/APEC.webp"
          }
        },
        "description": description,
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": url
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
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
            "name": "Blog",
            "item": "https://www.theapecgroup.com/blogs"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": title,
            "item": url
          }
        ]
      }
    ]
  };

  return <SchemaMarkup id={`blog-posting-schema-${url}`} data={schema} />;
}
