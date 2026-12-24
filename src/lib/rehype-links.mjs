/** Internal links written in the Markdown guides follow the subfolder the site is published in. */
function rehypeBaseLinks({ base = '/' } = {}) {
  const visit = (node) => {
    if (node.tagName === 'a' && /^\/(?!\/)/.test(node.properties?.href ?? '')) {
      node.properties.href = base + node.properties.href.slice(1);
    }
    node.children?.forEach(visit);
  };
  return visit;
}

const PHONE = /^(?:\+39[\d ]+|800 \d{3} \d{3}|112|116117|1533)$/;

/** Turns phone numbers written as inline code in the guides into tap-to-call links. */
function rehypePhoneLinks() {
  const visit = (node) => {
    if (!node.children || node.tagName === 'a' || node.tagName === 'pre') return;
    node.children = node.children.map((child) => {
      const text = child.tagName === 'code' && child.children?.[0]?.value;
      if (text && PHONE.test(text)) {
        return {
          type: 'element',
          tagName: 'a',
          properties: { href: `tel:${text.replace(/[^\d+]/g, '')}` },
          children: [child],
        };
      }
      visit(child);
      return child;
    });
  };
  return visit;
}

/**
 * Shared by astro.config.mjs and by the guides rendered with live answers.
 * @param {string} base
 * @returns {any[]}
 */
export const guideRehypePlugins = (base) => [rehypePhoneLinks, [rehypeBaseLinks, { base }]];
