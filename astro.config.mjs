import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { relative } from 'node:path';

// Blog articles use their published/updated date; other pages use the last committed source change.
// Do not turn every deploy into an artificial content update in the sitemap.
const COMMIT_DATE = (() => {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cI'], { encoding: 'utf8' }).trim();
  } catch {
    return undefined;
  }
})();
const lastChanged = (paths) => {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cI', '--', ...paths], { encoding: 'utf8' }).trim() || COMMIT_DATE;
  } catch {
    return COMMIT_DATE;
  }
};
// Pages built from a [param] template: the template plus the data file it renders.
const DYNAMIC_DATES = Object.fromEntries(Object.entries({
  features: ['src/pages/features/[slug].astro', 'src/data/features.ts'],
  'use-cases': ['src/pages/use-cases/[slug].astro', 'src/data/useCases.ts'],
  vs: ['src/pages/vs/[slug].astro', 'src/data/vs.ts'],
  languages: ['src/pages/languages/[code].astro', 'src/data/languages.ts'],
  translate: ['src/pages/translate/[pair].astro', 'src/data/languagePairs.ts'],
}).map(([dir, paths]) => [dir, lastChanged(paths)]));
const BLOG_LIST_DATE = lastChanged(['src/content/blog', 'src/pages/blog', 'src/layouts/BlogPost.astro', 'src/data/blogTopics.ts']);
const PAGE_DATES = (() => {
  const dates = {};
  const walk = (dir, segments) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        walk(new URL(`${entry.name}/`, dir), [...segments, entry.name]);
      } else if (entry.name.endsWith('.astro')) {
        const stem = entry.name.slice(0, -6);
        if (stem.startsWith('[') || stem === '404') continue;
        const route = [...segments, stem === 'index' ? '' : stem].filter(Boolean).join('/');
        dates[route] = lastChanged([relative(fileURLToPath(new URL('.', import.meta.url)), fileURLToPath(new URL(entry.name, dir)))]);
      }
    }
  };
  walk(new URL('./src/pages/', import.meta.url), []);
  return dates;
})();
// Astro's slug for a content file: the `slug:` frontmatter override when present, otherwise every path segment
// slugified the github-slugger way (lowercase, punctuation dropped, spaces → hyphens) with a trailing `/index` removed.
const slugSegment = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s+/g, '-');
const POST_DATES = (() => {
  const out = {};
  const root = new URL('./src/content/blog/', import.meta.url);
  const walk = (dir, segments) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) {
        walk(new URL(`${e.name}/`, dir), [...segments, e.name]);
        continue;
      }
      const m = e.name.match(/^(.+)\.(md|mdx)$/);
      if (!m) continue;
      const fm = readFileSync(new URL(e.name, dir), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
      if (!fm) continue;
      const pick = (k) => {
        const r = fm[1].match(new RegExp(`^${k}:\\s*["']?(\\d{4}-\\d{2}-\\d{2})`, 'm'));
        return r ? r[1] : null;
      };
      const d = pick('updatedDate') || pick('pubDate');
      if (!d) continue;
      const override = fm[1].match(/^slug:\s*["']?([^"'\n]+?)["']?\s*$/m);
      const parts = [...segments, m[1]].filter((p, i, a) => !(i === a.length - 1 && p === 'index' && a.length > 1));
      out[override ? override[1].trim() : parts.map(slugSegment).join('/')] = new Date(d).toISOString();
    }
  };
  walk(root, []);
  return out;
})();

// Two sites from one codebase (src/region.ts): SITE_REGION=in builds in.ollasync.com into dist-in/, anything else
// builds the global site into dist/.
const INDIA = process.env.SITE_REGION === 'in';
const GLOBAL_URL = 'https://www.ollasync.com';
const SITE_URL = INDIA ? 'https://in.ollasync.com' : GLOBAL_URL;

// The blog, its feed, the region chooser and the installer route exist only on the global site. The India build drops
// them, points blog links at the global blog, and puts its own host in robots.txt and security.txt.
const indiaSite = {
  name: 'india-site',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const at = (path) => new URL(path, dir);
      for (const path of ['blog/', 'login/', 'rss.xml', '_worker.js', '_routes.json', 'ollapen/downloads/']) rmSync(at(path), { recursive: true, force: true });
      for (const path of ['robots.txt', '.well-known/security.txt']) writeFileSync(at(path), readFileSync(at(path), 'utf8').replaceAll(GLOBAL_URL, SITE_URL));
      const redirects = readFileSync(at('_redirects'), 'utf8').split(/\r?\n/).filter((line) => !/^\/blog|\s\/blog/.test(line));
      writeFileSync(at('_redirects'), [...redirects, `/blog    ${GLOBAL_URL}/blog/    301`, `/blog/*    ${GLOBAL_URL}/blog/:splat    301`, '/login    https://login.ollasync.com/    302', ''].join('\n'));
      const walk = (folder) => {
        for (const entry of readdirSync(folder, { withFileTypes: true })) {
          if (entry.isDirectory()) walk(new URL(`${entry.name}/`, folder));
          else if (entry.name.endsWith('.html')) {
            const file = new URL(entry.name, folder);
            writeFileSync(file, readFileSync(file, 'utf8').replace(/href="\/(blog(?=[/"])|rss\.xml)/g, `href="${GLOBAL_URL}/$1`));
          }
        }
      };
      if (existsSync(dir)) walk(dir);
    },
  },
};

// Multi-page static marketing site for Ollasync.
// output: 'static' + directory URLs → /security serves /security/index.html.
// Retired URLs are real 301s in public/_redirects only — Astro's `redirects` also built a noindex
// "Redirecting to:" stub page for each, a second, weaker copy of the same redirect.
export default defineConfig({
  site: SITE_URL,
  outDir: INDIA ? './dist-in' : './dist',
  vite: { define: { __SITE_REGION__: JSON.stringify(INDIA ? 'in' : 'global') } },
  output: 'static',
  compressHTML: true,
  trailingSlash: 'ignore',
  integrations: [
    mdx(),
    ...(INDIA ? [indiaSite] : []),
    sitemap({
      // /licenses is noindex (OSS attribution page) — keep it out of the sitemap too.
      filter: (page) => !/\/(thanks|licenses|login|ollapen)\b/.test(new URL(page).pathname) && !(INDIA && new URL(page).pathname.startsWith('/blog')),
      serialize(item) {
        const pathname = new URL(item.url).pathname.replace(/^\/|\/$/g, '');
        const post = pathname.match(/^blog\/(.+)$/);
        const changed = post && POST_DATES[post[1]];
        // Only the page's own source moves its date. A shared component or style change is not a content update,
        // and a lastmod that moves on every deploy teaches search engines to ignore it.
        const sourceDate = changed || (pathname.startsWith('blog/') ? BLOG_LIST_DATE : PAGE_DATES[pathname] || DYNAMIC_DATES[pathname.split('/')[0]] || COMMIT_DATE);
        if (sourceDate) item.lastmod = new Date(sourceDate).toISOString();
        item.changefreq = item.url === `${SITE_URL}/` ? 'weekly' : 'monthly';
        item.priority = item.url === `${SITE_URL}/` ? 1.0 : item.url.includes('/blog/') ? 0.6 : 0.8;
        return item;
      },
    }),
  ],
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
});
