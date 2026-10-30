import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const disallowedPaths = [
    '/cgi-bin/',
    '/admin/',
    '/login',
    '/register',
    '/sentry-example-page',
    '/api/sentry-example-api',
  ]

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/llms.txt', '/llms-full.txt', '/api/llm/'],
        disallow: disallowedPaths,
      },
      {
        userAgent: [
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'ClaudeBot',
          'Claude-Web',
          'PerplexityBot',
          'Google-Extended',
          'Applebot-Extended',
          'Amazonbot',
          'CCBot',
        ],
        allow: ['/', '/llms.txt', '/llms-full.txt', '/api/llm/'],
        disallow: disallowedPaths,
      },
    ],
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.theapecgroup.com'}/sitemap.xml`,
  }
}
