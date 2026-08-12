"use client";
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
    "@type": "BlogPosting",
    "headline": title,
    "image": [imageUrl],
    "datePublished": datePublished,
    "dateModified": datePublished,
    "author": {
      "@type": "Organization",
      "name": "The APEC Group",
      "url": "https://www.theapecgroup.com"
    },
    "publisher": {
      "@type": "Organization",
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
  };

  return <SchemaMarkup id={`blog-posting-schema-${url}`} data={schema} />;
}
