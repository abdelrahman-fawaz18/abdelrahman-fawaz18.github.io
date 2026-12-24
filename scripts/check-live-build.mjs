import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(process.env.PORTFOLIO_CHECK_DIR || 'dist');
const origin = 'https://abdelrahman-elsayed.com';
const sitemap = await fs.readFile(path.join(root, 'sitemap.xml'), 'utf8');
const robots = await fs.readFile(path.join(root, 'robots.txt'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
if (urls.length !== 18) throw new Error(`Expected 18 sitemap URLs; found ${urls.length}.`);
if (urls.some(url => url.pathname === '/about/')) throw new Error('About is a redirect only.');
const about = await fs.readFile(path.join(root, 'about/index.html'), 'utf8');
if (!about.includes('name="robots" content="noindex"') || !about.includes('http-equiv="refresh" content="0;url=/#background"')) {
  throw new Error('The old About address must redirect to the homepage background section.');
}
const standalone = '/work/5g-standalone-deployment/';
const uplink = '/work/ev-connectivity-qos/';
const featured = new Map([
  ['/work/drivetwin/', { cover: 'drivetwin-technology.webp', image: '/images/drivetwin/social.png' }],
  [standalone, { cover: '5g-standalone-deployment.webp', image: '/images/5g-standalone-deployment/social-preview.png' }],
  ['/work/cloud-native-5g/', { cover: 'cloud-platform-overview-tools.webp', image: '/images/covers/cloud-platform-overview-tools.webp' }],
  [uplink, { cover: 'ev-qos-framework-tools.webp', image: '/images/ev-uplink/social.png' }],
  ['/work/wearable-health-monitoring/', { cover: 'wearable-health-cover-tools.webp', image: '/images/covers/wearable-health-cover-tools.webp' }],
]);
const projectPreviews = new Map(featured);
for (const [slug, cover] of [
  ['5g-sa-validation', '5g-core-frosted-glass.webp'],
  ['nr-scheduler-validation', 'nr-scheduler-urban.webp'],
  ['cv2x-montreal', 'cv2x-montreal-tools.webp'],
  ['ble-indoor-localization', 'ble-hospital-localization.webp'],
  ['microstrip-patch-antenna', 'patch-network.webp'],
  ['industrial-lab-integration', 'icps-transfer.webp'],
  ['production-line-simulation', 'electronics-production-line.webp'],
  ['equipment-failure-prediction', 'equipment-failure-prediction.webp'],
]) {
  projectPreviews.set(`/work/${slug}/`, { cover, image: `/images/share/${slug}.jpg` });
}
for (const route of projectPreviews.keys()) {
  if (!urls.some(url => url.pathname === route)) throw new Error('Missing project in sitemap ' + route);
}
if (!robots.includes('Allow: /') || robots.includes('Disallow: /') || !robots.includes(`${origin}/sitemap.xml`)) {
  throw new Error('The public robots.txt must allow indexing and reference the live sitemap.');
}
for (const url of urls) {
  if (url.origin !== origin || url.search || url.hash) throw new Error(`Unexpected sitemap URL: ${url}`);
  const html = await fs.readFile(path.join(root, url.pathname, 'index.html'), 'utf8');
  if (html.includes('href="/about/')) throw new Error(`Stale About link on ${url.pathname}`);
  if (url.pathname === '/' || url.pathname === '/work/') {
    const cards = [...html.matchAll(/<article\b[^>]*class="project-preview"[^>]*>[\s\S]*?<\/article>/g)];
    const expected = url.pathname === '/' ? featured : projectPreviews;
    if (cards.length !== expected.size) throw new Error(`Expected ${expected.size} project cards on ${url.pathname}.`);
    for (const [route, { cover }] of expected) {
      const card = cards.find(([markup]) => markup.includes(`src="/images/covers/${cover}"`))?.[0] || '';
      const links = card.match(/<a\s[^>]*href="\/work\/[^"]+"[^>]*>/g) || [];
      if (links.length !== 1 || !links[0].includes(`href="${route}"`) ||
          !links[0].includes('class="project-target"') || links[0].includes('target=') ||
          !card.includes('class="project-cta"')) {
        throw new Error(`${url.pathname} must have one shared card link to ${route} for the artwork, title and action.`);
      }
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
  const imagePath = projectPreviews.get(url.pathname)?.image ?? '/social-preview.png';
  if (!html.includes(`property="og:image" content="${origin}${imagePath}"`)) throw new Error(`${url.pathname} has an incorrect sharing image URL.`);
  await fs.access(path.join(root, imagePath));
  if (projectPreviews.has(url.pathname) && !html.includes(`name="twitter:image" content="${origin}${imagePath}"`)) {
    throw new Error('Missing project preview for the large image card on ' + url.pathname);
  }
  if (/https?:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?/i.test(html)) throw new Error(`${url.pathname} includes a local preview URL.`);
}
console.log(`PASS: ${urls.length} indexable pages, live canonical URLs, sitemap, and robots.txt.`);
