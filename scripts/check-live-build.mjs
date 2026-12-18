import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(process.env.PORTFOLIO_CHECK_DIR || 'dist');
const origin = 'https://abdelrahman-elsayed.com';
const sitemap = await fs.readFile(path.join(root, 'sitemap.xml'), 'utf8');
const robots = await fs.readFile(path.join(root, 'robots.txt'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
if (urls.length !== 19) throw new Error(`Expected 19 sitemap URLs; found ${urls.length}.`);
const standalone = '/work/5g-standalone-deployment/';
if (!urls.some(url => url.pathname === standalone)) throw new Error('Missing 5G deployment in sitemap.');
if (!robots.includes('Allow: /') || robots.includes('Disallow: /') || !robots.includes(`${origin}/sitemap.xml`)) {
  throw new Error('The public robots.txt must allow indexing and reference the live sitemap.');
}
for (const url of urls) {
  if (url.origin !== origin || url.search || url.hash) throw new Error(`Unexpected sitemap URL: ${url}`);
  const html = await fs.readFile(path.join(root, url.pathname, 'index.html'), 'utf8');
  if (url.pathname === '/' || url.pathname === '/work/') {
    const card = [...html.matchAll(/<article\b[^>]*class="project-preview"[^>]*>[\s\S]*?<\/article>/g)]
      .find(([markup]) => markup.includes('5g-standalone-deployment.webp'))?.[0] || '';
    const links = card.match(/<a\s[^>]*>/g)?.filter(tag => !tag.includes('class="repo-link"')) || [];
    if (links.length !== 3 || links.some(tag => !tag.includes(`href="${standalone}"`) || tag.includes('target='))) {
      throw new Error(`${url.pathname} must link the 5G artwork, title and project action to the local project page.`);
    }
  }
  const inlineCss = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)]
    .map(match => match[1]).join('\n');
  if (!inlineCss.includes('.page-shell{') || !inlineCss.includes('.skip-link{')) {
    throw new Error(`${url.pathname} is missing the inline layout and keyboard navigation styles.`);
  }
  if (/name="robots"[^>]*content="[^"]*noindex/.test(html)) throw new Error(`${url.pathname} is still noindex.`);
  if (!html.includes(`rel="canonical" href="${url.href}"`)) throw new Error(`${url.pathname} has an incorrect canonical URL.`);
  if (!html.includes(`property="og:url" content="${url.href}"`)) throw new Error(`${url.pathname} has an incorrect sharing URL.`);
  const imagePath = url.pathname === standalone ? '/images/5g-standalone-deployment/social-preview.png' : '/social-preview.png';
  if (!html.includes(`property="og:image" content="${origin}${imagePath}"`)) throw new Error(`${url.pathname} has an incorrect sharing image URL.`);
  await fs.access(path.join(root, imagePath));
  if (url.pathname === standalone && !html.includes(`name="twitter:image" content="${origin}${imagePath}"`)) {
    throw new Error('Missing 5G deployment preview for the large image card.');
  }
  if (/https?:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?/i.test(html)) throw new Error(`${url.pathname} includes a local preview URL.`);
}
console.log(`PASS: ${urls.length} indexable pages, live canonical URLs, sitemap, and robots.txt.`);
