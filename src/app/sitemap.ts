// app/sitemap.ts
import type { MetadataRoute } from 'next'

export const revalidate = 86400 // Re-generate daily

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.theapecgroup.com'

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/contact-us`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/our-team`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/petroleum-companies-jobs`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/glossary`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/services/canopy-imaging-solutions`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/services/environmental-compliance-solutions`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/services/gas-station-construction`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/services/gas-station-electrical`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/services/gas-station-financing`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/locations`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/locations/atlanta-ga`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/locations/houston-tx`,
      lastModified: new Date(),
    },
    // Blog articles
    {
      url: `${baseUrl}/blogs/future-of-gas-stations`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/blogs/gas-station-financing-atlanta`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/blogs/gas-station-inspection-checklist`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/blogs/how-gasoline-pumps-work`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/blogs/petroleum-equipment-innovations`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/blogs/petroleum-industry-segments`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/blogs/petroleum-research`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/blogs/top-oil-and-gas-equipment-companies-usa`,
      lastModified: new Date(),
    },
    // Legal & Accessibility
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/terms-of-service`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/accessibility`,
      lastModified: new Date(),
    },
  ]
}
