import type { APIRoute } from 'astro';

const robotsTxt = (sitemapURL: URL) => `User-agent: *
Content-Signal: ai-train=no, search=yes, ai-input=no
Allow: /

Sitemap: ${sitemapURL.href}
`;

export const GET: APIRoute = ({ site }) => {
  const sitemapURL = new URL('sitemap-index.xml', site);
  return new Response(robotsTxt(sitemapURL), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
