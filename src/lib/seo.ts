/** Titles and descriptions as search results show them: longer ones get cut by the search engine. */
export const TITLE_LIMIT = 65;
export const DESCRIPTION_LIMIT = 160;

const BRAND = 'Portoscuso';

/**
 * Page title for the browser tab and search results. The town is added only when the name does not say it
 * already, and the year of an event only when it fits. A title that is still too long loses the note in
 * brackets, or its last part, rather than the town.
 */
export function pageTitle(name: string, year?: string): string {
  const withoutNote = name.replace(/\s*\([^)]*\)$/, '');
  const mainPart = name.replace(/\s*(?: [—–&]|:)\s(?!.*(?: [—–&]|:)\s).*$/, '');
  const candidates = [name, withoutNote, mainPart].flatMap((base) => {
    const dated = year && !/\b20\d\d\b/.test(base) ? `${base} ${year}` : base;
    const branded = (text: string) => (base.includes(BRAND) ? text : `${text} — ${BRAND}`);
    return [branded(dated), branded(base)];
  });
  return candidates.find((title) => title.length <= TITLE_LIMIT) ?? withoutNote;
}

/** Description for search results: a long text stops at the last complete phrase that fits. */
export function metaDescription(text: string): string {
  if (text.length <= DESCRIPTION_LIMIT) return text;
  const start = text.slice(0, DESCRIPTION_LIMIT);
  const balanced = (part: string) =>
    [['(', ')'], ['«', '»'], ['„', '“']].every(([open, close]) => part.split(open).length === part.split(close).length);
  const phrases = [...start.matchAll(/[.;,](?=\s)/g)]
    .map((match) => start.slice(0, match.index))
    .filter((part) => part.length >= 80 && balanced(part));
  const phrase = phrases.at(-1);
  return phrase ? `${phrase}.` : `${start.slice(0, start.lastIndexOf(' '))}…`;
}
