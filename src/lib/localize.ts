/**
 * INV-8 — Locale-aware reads for data records stored with an `It` / `En` suffix
 * (events, businesses, image alts). Any other language lives in an overlay file
 * under src/data/translations/ and falls back to English, then Italian.
 */
export type Overlay = Record<string, unknown> | undefined;

function filled(value: unknown): boolean {
  return Array.isArray(value) ? value.length > 0 : value !== undefined && value !== null && value !== '';
}

export function localizedField<T = string>(
  record: object,
  base: string,
  locale: string,
  overlay?: Overlay,
): T | undefined {
  const rec = record as Record<string, unknown>;
  const it = filled(rec[`${base}It`]) ? rec[`${base}It`] : rec[base];
  const chain = locale === 'it' ? [it] : [locale === 'en' ? undefined : overlay?.[base], rec[`${base}En`], it];
  return chain.find(filled) as T | undefined;
}

/** BCP 47 tag used for dates; en-GB keeps day-month order for European visitors. */
export function intlTag(locale: string): string {
  return locale === 'en' ? 'en-GB' : locale === 'it' ? 'it-IT' : locale;
}

/** Turns a displayed phone number into a tel: target ("+39 0781 509504" -> "tel:+390781509504"). */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
