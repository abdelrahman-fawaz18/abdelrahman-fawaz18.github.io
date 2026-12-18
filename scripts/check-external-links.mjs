import { externalLink } from '../src/lib/urls.ts';

// Use the same destination rules as the Astro links. Check the rendered
// anchors too, including Markdown and static HTML copied from public/.
export function checkExternalLinks(html, page) {
  const errors = [];
  let count = 0;
  const markup = html.replace(/<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  for (const [tag] of markup.matchAll(/<a(?=\s)(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi)) {
    const attrs = new Map();
    for (const [, key, double, single, bare] of tag.matchAll(/\s+([^\s"'<>/=]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
      const name = key.toLowerCase();
      if (!attrs.has(name)) attrs.set(name, double ?? single ?? bare);
    }
    const href = attrs.get('href')?.trim();
    if (!href) continue;
    let expected;
    try {
      expected = externalLink(href);
    } catch {
      errors.push(page + ': invalid link ' + href);
      continue;
    }
    if (!expected.target) continue;
    count++;
    if (attrs.get('target')?.toLowerCase() !== expected.target) {
      errors.push(page + ': external link needs target="_blank": ' + href);
    }
    const rel = (attrs.get('rel') ?? '').toLowerCase().split(/\s+/);
    if (!rel.includes('noopener') && !rel.includes('noreferrer')) {
      errors.push(page + ': external link needs noopener or noreferrer: ' + href);
    }
  }
  return { count, errors };
}
