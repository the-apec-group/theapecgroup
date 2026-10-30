import SchemaMarkup from "./SchemaMarkup";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbSchemaProps {
  items: BreadcrumbItem[];
  id?: string;
}

export default function BreadcrumbSchema({
  items,
  id = "breadcrumb-schema",
}: BreadcrumbSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http")
        ? item.url
        : `https://www.theapecgroup.com${item.url.startsWith("/") ? item.url : `/${item.url}`}`,
    })),
  };

  return <SchemaMarkup id={id} data={schema} />;
}

