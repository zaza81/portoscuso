/** Thin line drawings (24×24) for cards that have no photo. */
export const CARD_ICONS = {
  calendar: ['M4 5h16v15H4z', 'M8 3v4M16 3v4M4 10h16'],
  place: ['M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11z', 'M12 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z'],
  market: ['M4 10v10h16V10', 'M3 10l2-6h14l2 6z', 'M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0', 'M10 20v-5h4v5'],
  travel: ['M4 16V8l2-3h12l2 3v8z', 'M4 11h16M7 16v3M17 16v3M7.5 13.5h.01M16.5 13.5h.01'],
  ferry: ['M3 14h18l-2.5 5h-13z', 'M6 14V9h12v5M9 9V5h5v4', 'M2 22c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1'],
  waste: ['M5 7h14l-1.2 14H6.2z', 'M3.5 7h17M9 7V4h6v3M10 11v6M14 11v6'],
  medical: ['M4 4h16v16H4z', 'M12 8v8M8 12h8'],
  phone: ['M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z'],
  parking: ['M4 4h16v16H4z', 'M10 17V7h3.5a3 3 0 0 1 0 6H10'],
  question: ['M4 4h16v12h-8l-4 4v-4H4z', 'M9.8 8.5a2.2 2.2 0 1 1 3.2 2c-.7.3-1 .7-1 1.3M12 13.7h.01'],
  edit: ['M4 20l1-4L16 5l3 3L8 19z', 'M14 7l3 3M12 20h8'],
} as const;

export type CardIcon = keyof typeof CARD_ICONS;

/** Practical guides, by Italian slug. */
export const GUIDE_ICONS: Record<string, CardIcon> = {
  'come-arrivare': 'travel',
  'regole-e-collegamenti': 'ferry',
  differenziata: 'waste',
  'guardia-medica': 'medical',
  'numeri-utili': 'phone',
  parcheggi: 'parking',
  'aggiorna-su-osm': 'edit',
  'domande-frequenti': 'question',
};
