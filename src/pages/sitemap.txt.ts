import type { APIRoute } from 'astro';
import { GET as sitemapXml } from './sitemap.xml';

/** The addresses of sitemap.xml as plain text, one per line: the simplest format search engines accept. */
export const GET: APIRoute = async (context) => {
  const xml = await (await sitemapXml(context)).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  return new Response(`${urls.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
