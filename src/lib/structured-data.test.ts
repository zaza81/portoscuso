import { describe, expect, it } from 'vitest';
import type { EventRecord } from './freshness';
import { breadcrumbJsonLd, businessJsonLd, eventJsonLd, faqJsonLd, romeOffset, serializeJsonLd } from './structured-data';

const event: EventRecord = {
  id: 'x', slug: 'x', title: 'X', startDate: '2027-07-10', endDate: '2027-07-10', startTime: '21:00',
  location: 'Tonnara', address: 'Piazza Test, 09010 Portoscuso (SU)', sourceEntity: 'Pro Loco', summaryIt: 'x',
};
const text = { title: 'X', summary: 'Y' };

describe('structured data', () => {
  it('uses local time with the right offset for one-day events', () => {
    expect(romeOffset('2027-01-10')).toBe('+01:00');
    expect(eventJsonLd(event, text, {})?.startDate).toBe('2027-07-10T21:00:00+02:00');
  });

  it('never publishes dates that are not official', () => {
    expect(eventJsonLd({ ...event, dateStatus: 'tbd' }, text, {})).toBeNull();
  });

  it('leaves out opening hours schema.org cannot express', () => {
    const shop = { osmType: 'node', osmId: 1, name: 'A', group: 'shop', categoryIt: 'Supermercato', categoryEn: '', lat: 1, lon: 2 } as const;
    expect(businessJsonLd({ ...shop, openingHours: 'Mo-Su 08:00-20:30' })).toMatchObject({ '@type': 'GroceryStore', openingHours: 'Mo-Su 08:00-20:30' });
    expect(businessJsonLd({ ...shop, openingHours: 'Mo,We-Su 18:30-23:00; PH closed' })).not.toHaveProperty('openingHours');
  });

  it('reads questions and plain-text answers from a guide', () => {
    const faq = faqJsonLd('Intro\n\n### When?\nAt **06:10**. [More](/en/x/).\n\n### Where?\nHere.\n', 'en');
    expect(faq.mainEntity).toEqual([
      { '@type': 'Question', name: 'When?', acceptedAnswer: { '@type': 'Answer', text: 'At 06:10. More.' } },
      { '@type': 'Question', name: 'Where?', acceptedAnswer: { '@type': 'Answer', text: 'Here.' } },
    ]);
  });

  it('skips breadcrumbs without absolute addresses and cannot break out of the script tag', () => {
    expect(breadcrumbJsonLd([{ name: 'a' }, { name: 'b' }])).toBeNull();
    expect(serializeJsonLd([{ name: '</script>' }])).not.toContain('</script>');
  });
});
