// app/sitemap.ts
import type { MetadataRoute } from 'next'

export const revalidate = 86400 // Re-generate daily

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.theapecgroup.com'
  const lastModified = '2026-10-30'

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified,
    },
    {
      url: `${baseUrl}/contact-us`,
      lastModified,
    },
    {
      url: `${baseUrl}/our-team`,
      lastModified,
    },
    {
      url: `${baseUrl}/petroleum-companies-jobs`,
      lastModified,
    },
    {
      url: `${baseUrl}/glossary`,
      lastModified,
    },
    {
      url: `${baseUrl}/services`,
      lastModified,
    },
    {
      url: `${baseUrl}/services/canopy-imaging-solutions`,
      lastModified,
    },
    {
      url: `${baseUrl}/services/environmental-compliance-solutions`,
      lastModified,
    },
    {
      url: `${baseUrl}/services/gas-station-construction`,
      lastModified,
    },
    {
      url: `${baseUrl}/services/gas-station-electrical`,
      lastModified,
    },
    {
      url: `${baseUrl}/services/gas-station-financing`,
      lastModified,
    },
    {
      url: `${baseUrl}/locations`,
      lastModified,
    },
    {
      url: `${baseUrl}/locations/atlanta-ga`,
      lastModified,
    },
    {
      url: `${baseUrl}/locations/houston-tx`,
      lastModified,
    },
    // Blog articles
    {
      url: `${baseUrl}/blogs/future-of-gas-stations`,
      lastModified,
    },
    {
      url: `${baseUrl}/blogs/gas-station-financing-atlanta`,
      lastModified,
    },
    {
      url: `${baseUrl}/blogs/gas-station-inspection-checklist`,
      lastModified,
    },
    {
      url: `${baseUrl}/blogs/how-gasoline-pumps-work`,
      lastModified,
    },
    {
      url: `${baseUrl}/blogs/petroleum-equipment-innovations`,
      lastModified,
    },
    {
      url: `${baseUrl}/blogs/petroleum-industry-segments`,
      lastModified,
    },
    {
      url: `${baseUrl}/blogs/petroleum-research`,
      lastModified,
    },
    {
      url: `${baseUrl}/blogs/top-oil-and-gas-equipment-companies-usa`,
      lastModified,
    },
    // Legal & Accessibility
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified,
    },
    {
      url: `${baseUrl}/terms-of-service`,
      lastModified,
    },
    {
      url: `${baseUrl}/accessibility`,
      lastModified,
    },
  ]
}
