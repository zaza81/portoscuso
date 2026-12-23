import type { APIRoute } from 'astro';
import { withBase } from '../i18n';

export const GET: APIRoute = ({ site }) =>
  new Response(
    [
      'User-agent: *',
      'Allow: /',
      'Disallow: /admin/',
      // The protocol wants an absolute address, so the line needs the public site URL
      ...(site ? [`Sitemap: ${new URL(withBase('/sitemap.xml'), site).href}`] : []),
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
