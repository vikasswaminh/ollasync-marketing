import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
// Listing page sizes come from the site source, so the check follows any change to them.
const PAGE_SIZE = Number(readFileSync(new URL('../src/data/blogListing.ts', import.meta.url), 'utf8').match(/BLOG_PAGE_SIZE = (\d+)/)[1]);
const TOPIC_SIZE = Number(readFileSync(new URL('../src/data/blogTopics.ts', import.meta.url), 'utf8').match(/TOPIC_PAGE_SIZE = (\d+)/)[1]);


const INDIA = process.env.SITE_REGION === 'in'; // the in.ollasync.com build: no blog, INR prices, its own dashboard
const SITE = INDIA ? 'https://in.ollasync.com' : 'https://www.ollasync.com';
const root = resolve(process.argv[2] || (INDIA ? 'dist-in' : 'dist'));
assert.ok(existsSync(join(root, 'index.html')), 'Build the site before running the SEO checks.');

function* htmlFiles(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name.endsWith('.html')) yield path;
  }
}

const isFile = (path) => existsSync(path) && statSync(path).isFile();
const imageFile = (url) => {
  const path = new URL(url, SITE).pathname;
  return path.startsWith('/') && isFile(join(root, decodeURIComponent(path)));
};
let pages = 0;
let breadcrumbs = 0;
const htmlByRoute = new Map();
for (const file of htmlFiles(root)) {
  const html = readFileSync(file, 'utf8');
  const label = relative(root, file);
  const route = `/${label.replaceAll('\\', '/').replace(/index\.html$/, '')}`;
  htmlByRoute.set(route, html);
  if (/<meta\b[^>]*http-equiv="refresh"/i.test(html)) continue;

  assert.equal((html.match(/<h1\b/gi) || []).length, 1, `${label}: expected exactly one page H1`);
  pages++;
  for (const [element] of html.matchAll(/<(?:img|source)\b[^>]+>/gi)) {
    // The complete responsive set matters: browsers may choose a missing srcset size even when src exists.
    for (const [, value] of element.matchAll(/\b(?:src|srcset)="([^"]+)"/gi)) {
      for (const candidate of value.split(',')) {
        const url = candidate.trim().split(/\s+/)[0];
        if (url.startsWith('/') || url.startsWith(`${SITE}/`)) {
          assert.ok(imageFile(url), `${label}: missing image ${url}`);
        }
      }
    }
  }
  const previewImage = html.match(/<meta\b[^>]*property="og:image"[^>]*content="([^"]+)"/i)?.[1];
  if (previewImage) assert.ok(imageFile(previewImage), `${label}: missing Open Graph image ${previewImage}`);

  const nav = html.match(/<nav\b[^>]*aria-label="Breadcrumb"[^>]*>([\s\S]*?)<\/nav>/i)?.[1];
  if (nav) {
    assert.equal((nav.match(/aria-current="page"/g) || []).length, 1, `${label}: only the current breadcrumb should have aria-current`);
    for (const [, href] of nav.matchAll(/<a\b[^>]*href="([^"]+)"/gi)) {
      const url = new URL(href, SITE);
      if (url.origin !== SITE) continue;
      const destination = join(root, decodeURIComponent(url.pathname));
      assert.ok(isFile(destination) || isFile(join(destination, 'index.html')), `${label}: broken breadcrumb ${href}`);
    }
    breadcrumbs++;
  }

  for (const [, raw] of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    const schema = JSON.parse(raw);
    if (schema['@type'] !== 'BreadcrumbList') continue;
    const items = schema.itemListElement;
    items.forEach((item, index) => {
      assert.equal(item.position, index + 1, `${label}: breadcrumb schema positions must be consecutive`);
      if (index < items.length - 1) {
        assert.ok(item.item, `${label}: intermediate schema breadcrumbs require a destination`);
      }
    });
  }
}
const listingPages = [...htmlByRoute].filter(([route]) => route === '/blog/' || /^\/blog\/page\/\d+\/$/.test(route));
const listedArticles = new Map();
for (const [route, html] of listingPages) {
  const canonical = html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1];
  assert.equal(canonical, `${SITE}${route}`, `${route}: wrong canonical`);
  const cards = [...html.matchAll(/<a\b[^>]*href="\/blog\/([^"/]+)\/"[^>]*class="(?:feat|post-card)[^"]*"/g)].map((match) => match[1]);
  assert.ok(cards.length > 0 && cards.length <= PAGE_SIZE, `${route}: expected 1–${PAGE_SIZE} article cards`);
  assert.equal(cards.length, new Set(cards).size, `${route}: duplicate article cards`);
  for (const slug of cards) {
    assert.ok(!listedArticles.has(slug), `${slug}: repeated across ${listedArticles.get(slug)} and ${route}`);
    listedArticles.set(slug, route);
  }
  const next = html.match(/<a\b[^>]*rel="next"[^>]*href="([^"]+)"/i)?.[1];
  if (next) assert.ok(htmlByRoute.has(next), `${route}: missing next listing ${next}`);
}
const articleRoutes = [...htmlByRoute.keys()].filter((route) => /^\/blog\/[^/]+\/$/.test(route));
const redirects = readFileSync(join(root, '_redirects'), 'utf8').split(/\r?\n/)
  .filter((line) => line.trim() && !line.trim().startsWith('#'))
  .map((line) => line.trim().split(/\s+/))
  .filter((parts) => parts.length >= 3 && parts[2] === '301');
// Cloudflare Pages caps the rules from the first wildcard onwards at 100 and silently ignores the rest.
const firstWildcard = redirects.findIndex(([from]) => /\*|\/:/.test(from));
if (firstWildcard !== -1) assert.ok(redirects.length - firstWildcard <= 90, '_redirects: too many rules after the first wildcard; move wildcards to the end');
const redirectedPaths = new Set(redirects.map(([from]) => from).filter((from) => !from.includes('*')));
let internalLinks = 0;
let contextualArticleLinks = 0;
const brokenInternalLinks = new Map();
const redirectedInternalLinks = new Map();
for (const [route, html] of htmlByRoute) {
  if (/<meta\b[^>]*http-equiv="refresh"/i.test(html)) continue;
  for (const [, href] of html.matchAll(/<a\b[^>]*href="([^"]+)"/gi)) {
    if (!href || href.startsWith('#')) continue;
    const url = new URL(href, SITE);
    if (url.origin !== SITE) continue;
    if (url.pathname.startsWith('/desktop/')) continue; // release files: served from the bucket by public/_worker.js, never in dist
    if (!htmlByRoute.has(url.pathname) && !redirectedPaths.has(url.pathname) && !isFile(join(root, decodeURIComponent(url.pathname))) && !isFile(join(root, decodeURIComponent(url.pathname), 'index.html'))) {
      const sources = brokenInternalLinks.get(url.pathname) || [];
      sources.push(route);
      brokenInternalLinks.set(url.pathname, sources);
    }
    // A redirect still resolves, but every internal hop through one wastes crawl and dilutes the link: point at the destination.
    if (redirectedPaths.has(url.pathname)) {
      const sources = redirectedInternalLinks.get(url.pathname) || [];
      sources.push(route);
      redirectedInternalLinks.set(url.pathname, sources);
    }
    internalLinks++;
  }
  if (articleRoutes.includes(route)) {
    const body = html.match(/<div\b[^>]*class="prose-post"[^>]*>([\s\S]*?)<\/div>/i)?.[1] || '';
    if (/<a\b[^>]*href="\/(?!#)/i.test(body)) contextualArticleLinks++;
    const topicLink = html.match(/<p\b[^>]*class="post__topic-link"[^>]*>([\s\S]*?)<\/p>/i)?.[1];
    if (topicLink) assert.equal((topicLink.match(/<a\b/g) || []).length, 2, `${route}: expected topic and product links`);
  }
}
for (const [from, to] of redirects) {
  if (from.includes('*') || to.startsWith('https://')) continue;
  assert.ok(htmlByRoute.has(to) || isFile(join(root, decodeURIComponent(to))) || isFile(join(root, decodeURIComponent(to), 'index.html')), `Redirect ${from} has no destination: ${to}`);
}
assert.equal(brokenInternalLinks.size, 0, `Broken internal links:\n${[...brokenInternalLinks].map(([url, routes]) => `${url} (${routes.length} pages; e.g. ${routes.slice(0, 2).join(', ')})`).join('\n')}`);
assert.equal(redirectedInternalLinks.size, 0, `Internal links through a 301:\n${[...redirectedInternalLinks].map(([url, routes]) => `${url} (${routes.length} pages; e.g. ${routes.slice(0, 2).join(', ')})`).join('\n')}`);
assert.equal(listedArticles.size, articleRoutes.length, 'Every published article must appear once in the main listing');
for (const route of articleRoutes) assert.ok(listedArticles.has(route.split('/')[2]), `${route}: missing from main listing`);
assert.equal(listingPages.length, Math.ceil(articleRoutes.length / PAGE_SIZE), 'Unexpected main blog page count');

const hubRoutes = [...htmlByRoute.keys()].filter((route) => /^\/blog\/topics\/[^/]+\/$/.test(route));
assert.equal(hubRoutes.length, INDIA ? 0 : 4, 'Expected four distinct blog topic hubs');
let topicListings = 0;
for (const route of hubRoutes) {
  const slug = route.split('/')[3];
  const topicPages = [...htmlByRoute].filter(([pageRoute]) => pageRoute === route || new RegExp(`^/blog/topics/${slug}/page/\\d+/$`).test(pageRoute));
  const listed = new Set();
  for (const [pageRoute, html] of topicPages) {
    const canonical = html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1];
    assert.equal(canonical, `${SITE}${pageRoute}`, `${pageRoute}: wrong canonical`);
    const cards = [...html.matchAll(/<article\b[^>]*class="topic-card"[^>]*>[\s\S]*?<h3\b[^>]*>\s*<a\b[^>]*href="\/blog\/([^/]+)\//g)].map((match) => match[1]);
    assert.ok(cards.length > 0 && cards.length <= TOPIC_SIZE, `${pageRoute}: expected 1–${TOPIC_SIZE} topic cards`);
    for (const article of cards) {
      assert.ok(!listed.has(article), `${pageRoute}: duplicate topic article ${article}`);
      assert.ok(htmlByRoute.has(`/blog/${article}/`), `${pageRoute}: missing article ${article}`);
      listed.add(article);
    }
    topicListings++;
  }
  const advertised = Number(htmlByRoute.get(route).match(/<p\b[^>]*class="topic-count"[^>]*>(\d+) articles/)?.[1]);
  assert.equal(listed.size, advertised, `${route}: topic listing omitted articles`);
  assert.equal(topicPages.length, Math.ceil(advertised / TOPIC_SIZE), `${route}: incorrect topic page count`);
}
const sitemap = readFileSync(join(root, 'sitemap-0.xml'), 'utf8');
const urls = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]));
assert.ok(urls.has(`${SITE}/`), 'Homepage must be in the sitemap');
for (const route of articleRoutes) assert.ok(urls.has(`${SITE}${route}`), `${route}: missing from sitemap`);
const robots = readFileSync(join(root, 'robots.txt'), 'utf8');
assert.ok(robots.includes(`Sitemap: ${SITE}/sitemap-index.xml`), 'robots.txt must reference the sitemap');
const llms = readFileSync(join(root, 'llms.txt'), 'utf8');
assert.ok(llms.includes('dedicated hosted deployments') && !llms.includes('100 % cloud SaaS'), 'llms.txt must reflect current deployment options');
for (const [, url] of llms.matchAll(/\]\((https:\/\/(?:www|in)\.ollasync\.com\/[^)]+)\)/g)) {
  if (url.endsWith('.xml')) continue;
  assert.ok(urls.has(url), `llms.txt references a URL not in the sitemap: ${url}`);
}
const security = readFileSync(join(root, '.well-known', 'security.txt'), 'utf8');
assert.ok(security.includes('Contact: mailto:security@ollasync.com'), 'security.txt contact missing');
assert.ok(Date.parse(security.match(/^Expires:\s*(.+)$/m)?.[1] || '') > Date.now(), 'security.txt has expired');

// Owner's rule (2026-12-03): the site never shows app version numbers or release notes; those belong in the dashboard.
// Visible text and structured data are checked; the download links themselves carry the bucket's file names.
const download = htmlByRoute.get('/download/');
assert.ok(download, 'The download page is missing');
const downloadText = download.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '').replace(/<[^>]+>/g, ' ');
assert.ok(!/\b\d+\.\d+\.\d+\b|\bversion \d|release notes|changelog|what'?s new/i.test(downloadText), '/download/: shows a version number or release notes');
assert.ok(!/softwareVersion|datePublished/.test(download), '/download/: structured data names a version or release date');

// OllaPen (owner, 2026-12-27): the signed files must reach visitors unchanged, the page text shows no version, and
// Chrome installs from the Chrome Web Store, never from a ZIP here. The India page links to the global site's copy.
const pen = htmlByRoute.get('/ollapen/');
assert.ok(pen, 'The OllaPen page is missing: the apps link to it');
const penText = pen.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '').replace(/<[^>]+>/g, ' ');
assert.ok(!/\b\d+\.\d+\.\d+\b/.test(penText), '/ollapen/: shows a version number');
assert.ok(pen.includes('href="https://chromewebstore.google.com/detail/gahnhnebjclkiomghmijffddacjjnolk"'), '/ollapen/: the Chrome Web Store link is missing');
const penFiles = new Set([...pen.matchAll(/href="([^"]*\/ollapen\/downloads\/[^"]+)"/g)].map((match) => match[1]));
assert.equal(penFiles.size, 3, '/ollapen/: expected the Windows, Mac and Safari downloads');
for (const href of penFiles) {
  assert.ok(!/chrome/i.test(href), '/ollapen/: Chrome installs from the Chrome Web Store, not a ZIP');
  if (INDIA) { assert.ok(href.startsWith('https://www.ollasync.com/'), `/ollapen/: ${href} is not on this site`); continue; }
  const sum = createHash('sha256').update(readFileSync(join(root, href))).digest('hex');
  assert.ok(penText.includes(sum), `/ollapen/: ${href} does not match the checksum on the page`);
}

// Plan limits (owner, 2026-12-04): Business meetings hold up to 300 people, Pro 100, Free 50.
const pricing = htmlByRoute.get('/pricing/') || '';
assert.ok(pricing.includes('Up to 300 people') && pricing.includes('Up to 100 people'), '/pricing/: Business must list up to 300 people and Pro up to 100');

// Two regions (owner, 2026-12-24): separate accounts, so a link to the other region's dashboard sends people to a place
// where their account does not exist. Only the global /login/ chooser names both. Prices follow the site's currency.
const [ownApp, otherApp] = INDIA ? ['login.ollasync.com', 'login.us.ollasync.com'] : ['login.us.ollasync.com', 'login.ollasync.com'];
for (const [route, html] of htmlByRoute) {
  if (route === '/login/') continue;
  assert.ok(!html.includes(`//${otherApp}`), `${route}: links to the other region's dashboard (${otherApp})`);
  if (INDIA) assert.ok(!/\$(?:3\.50|5|13|19|42|156)(?!\d|[.,]\d)/.test(html), `${route}: shows a US dollar plan price`);
  else if (!route.startsWith('/blog/')) assert.ok(!html.includes('₹'), `${route}: shows a rupee price`);
}
assert.ok(htmlByRoute.get('/').includes(`https://${ownApp}`), 'The homepage must link to its own dashboard');
assert.equal(htmlByRoute.has('/login/'), !INDIA, 'Only the global site has the region chooser');
for (const lang of ['en-IN', 'en', 'x-default']) assert.ok(pricing.includes(`hreflang="${lang}"`), `/pricing/: missing hreflang ${lang}`);

// Owner rule (2026-12-27): the site says what Ollasync has. It never lists what Ollasync lacks or announces what isn't there yet.
// It also never claims deal rooms, which don't exist, or says where the hosted service keeps data.
const LACKS = /(?:Ollasync|\bwe)\s+(?:currently\s+)?(?:holds? (?:no|none)\b(?! (?:message )?keys?)|(?:does not|doesn't|do not|don't) (?:(?:yet|currently) )?(?:hold(?! the keys)|offer|claim|host|provide|include|integrate|clone)\b|is not (?:yet )?(?:an? |webinar)|has no (?!separate))|webinars?[^.]{0,40}(?:coming soon|not offered)|no webinars yet|not a webinar platform|certification roadmap|SOC 2 Type 1|on our roadmap|badge we don't hold|not offered as EU|NDA[- ]gat(?:ed|ing)|document rooms|confidential deal rooms|live media in Germany|(?:the|keep) data (?:stays )?in the EU/i;
for (const [route, html] of htmlByRoute) {
  const text = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, '').replace(/&#39;|’/g, "'").replace(/\s+/g, ' ');
  const hit = text.match(LACKS) || (html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '').match(LACKS);
  assert.ok(!hit, `${route}: says what Ollasync lacks ("${hit && text.slice(Math.max(0, hit.index - 60), hit.index + 100)}")`);
}

// Brand rule (2026-12-03): the name is written "Ollasync". The earlier spelling may appear only as the schema alternateName.
for (const [route, html] of htmlByRoute) {
  const rest = html.replace(/"alternateName":"OllaSync"/g, '');
  assert.ok(!rest.includes('OllaSync'), `${route}: writes "OllaSync"; the name is "Ollasync"`);
}

// Brand rule (2026-11-25): no gradient colours anywhere on the static site — solid fills only.
function* builtAssets(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) yield* builtAssets(path);
    else if (/\.(html|css|svg)$/.test(entry.name)) yield path;
  }
}
const gradient = /\b(?:repeating-)?(?:linear|radial|conic)-gradient\s*\(|<(?:linear|radial)Gradient\b/i;
for (const file of builtAssets(root)) {
  assert.ok(!gradient.test(readFileSync(file, 'utf8')), `${relative(root, file)}: uses a gradient — the site uses solid colours only`);
}
console.log(`SEO checks passed: ${pages} pages, ${breadcrumbs} breadcrumbs, ${listingPages.length} blog listing pages, ${listedArticles.size} unique articles, ${topicListings} topic listing pages, ${internalLinks} checked internal links, ${contextualArticleLinks} articles with contextual links, and discovery files.`);
