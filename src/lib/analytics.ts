import siteConfig from '../data/site.json';

const id: string = siteConfig.gaMeasurementId;

/** Google Analytics 4 id, or null while none is configured: then no banner, script or cookie exists. */
export const GA_ID: string | null = /^G-[A-Z0-9]+$/.test(id) ? id : null;
