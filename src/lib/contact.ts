import siteConfig from '../data/site.json';

/** Public address for events, corrections and reports (src/data/site.json). */
export const CONTACT_EMAIL = siteConfig.contactEmail;

export function mailtoHref(subject = '', body = ''): string {
  const query = Object.entries({ subject, body: body.replace(/\n/g, '\r\n') })
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');
  return `mailto:${CONTACT_EMAIL}${query && `?${query}`}`;
}
