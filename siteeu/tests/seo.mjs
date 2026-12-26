import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { publicPaths, canonicalUrl } from '../lib/seo.ts';
import { siteConfig } from '../lib/site-config.ts';
import { relatedGuideSlugs, travelGuides } from '../lib/travel-guides.ts';

const origin = siteConfig.url;
const locales = ['en', 'es'];
const pages = [];
const decode = text => text.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#x27;', "'").replaceAll('&#39;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>');
for (const path of publicPaths) for (const locale of locales) {
  const url = canonicalUrl(path, locale);
  const html = await readFile(`out${new URL(url).pathname}index.html`, 'utf8');
  pages.push({ path, locale, url, html });
}
const titles = new Set(), descriptions = new Set();
for (const { url, locale, html } of pages) {
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/ )?.[1];
  assert.ok(title && description, `Missing title or description: ${url}`);
  assert.ok(!titles.has(title), `Duplicate title: ${url}`); titles.add(title);
  assert.ok(!descriptions.has(description), `Duplicate description: ${url}`); descriptions.add(description);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `One H1 required: ${url}`);
  assert.ok(html.includes(`<html lang="${locale}"`), url);
  assert.ok(html.includes(`<link rel="canonical" href="${url}"`), `Canonical must match final URL: ${url}`);
  for (const language of locales) assert.ok(html.includes(`hrefLang="${language}" href="${canonicalUrl(pages.find(p => p.url === url).path, language)}"`), `Missing reciprocal hreflang: ${url}`);
  const robots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1];
  assert.ok(robots, url);
  assert.equal(robots.includes('noindex'), !siteConfig.publicLaunchReady, `Unexpected indexing state: ${url}`);
}
console.log(`PASS ${pages.length} rendered pages: unique metadata, one H1, locale, final canonicals, hreflang and indexing`);

for (const { url, html } of pages) {
  assert.match(html, /<link rel="icon" href="\/favicon.png" type="image\/png" sizes="96x96"/, `Raster favicon missing: ${url}`);
}
for (const [file, size] of [['favicon.png', 96], ['apple-touch-icon.png', 180], ['brand/ayubowan-symbol.png', 512]]) {
  const png = await readFile(`out/${file}`);
  assert.equal(png.subarray(1, 4).toString(), 'PNG', file);
  assert.equal(png.readUInt32BE(16), size, file);
  assert.equal(png.readUInt32BE(20), size, file);
}
const ico = await readFile('out/favicon.ico');
assert.equal(ico.readUInt16LE(2), 1);
assert.ok(Array.from({length: ico.readUInt16LE(4)}, (_, i) => ico[6 + 16 * i]).includes(48), 'ICO must include a 48px icon');
console.log('PASS declared raster favicon on every page, square PNG exports and 48px ICO image');

for (const { url, html } of pages) {
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(match => JSON.parse(match[1]));
  assert.equal(schemas.length, 1, url);
  const graph = schemas[0]['@graph'];
  const organization = graph?.find(node => node['@type'] === 'Organization');
  assert.ok(organization, url);
  assert.equal(organization.logo?.url, `${origin}/brand/ayubowan-symbol.png`, url);
  assert.deepEqual(organization.sameAs, Object.values(siteConfig.socialProfiles), `Use only owner-supplied social profiles: ${url}`);
  assert.equal(organization.email, siteConfig.contactEmail, url);
  assert.match(organization.description, /online booking and referral platform/i);
  assert.ok(!graph.some(node => ['LocalBusiness', 'TravelAgency', 'Restaurant'].includes(node['@type'])), `Online platform must not claim a local storefront: ${url}`);
  for (const trip of graph.filter(node => node['@type'] === 'TouristTrip')) {
    assert.equal(trip.provider, undefined, `Do not name the platform as a tour provider before an independent provider is confirmed: ${url}`);
  }
  assert.ok(graph.some(node => node['@type'] === 'WebPage' && node.url === url), url);
  const ids = new Set(graph.map(node => node['@id']));
  const checkReferences = value => {
    if (!value || typeof value !== 'object') return;
    if (value['@id']) assert.ok(ids.has(value['@id']), `Dangling entity reference ${value['@id']}`);
    for (const child of Object.values(value)) if (typeof child === 'object') checkReferences(child);
  };
  checkReferences(graph);
  assert.doesNotMatch(JSON.stringify(graph), /"(?:aggregateRating|review|offers)":|"@type":"Restaurant"/);
  const visible = decode(html.replace(/<script\b[^>]*>.*?<\/script>/gs, '').replace(/<[^>]+>/g, ''));
  for (const faq of graph.filter(node => node['@type'] === 'FAQPage')) for (const question of faq.mainEntity) {
    assert.ok(visible.includes(question.name), `FAQ question not in rendered content: ${url}`);
    assert.ok(visible.includes(question.acceptedAnswer.text), `FAQ answer not in rendered content: ${url}`);
  }
}
console.log('PASS structured data parses, entity references resolve and FAQs match rendered content');

const sitemap = await readFile('out/sitemap.xml', 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => decode(match[1]));
assert.deepEqual(sitemapUrls.sort(), pages.map(page => page.url).sort());
assert.doesNotMatch(sitemap, /\/studio|\/api\/|chatgpt\.site/);
const robots = await readFile('out/robots.txt', 'utf8');
assert.equal(/^Disallow: \/$/m.test(robots), !siteConfig.publicLaunchReady);
assert.match(robots, /Disallow: \/studio/);
assert.match(await readFile('out/studio/index.html', 'utf8'), /name="robots" content="noindex, nofollow"/);
console.log('PASS complete canonical sitemap, crawl rules and private studio noindex');

for (const { url, html } of pages) {
  for (const [, href] of html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)[^" ]*"/g)) {
    if (href.startsWith('/api/') || /\.[a-z0-9]+$/i.test(href)) continue;
    const path = decode(href).replace(/\/?$/, '/');
    await access(`out${path}index.html`).catch(() => assert.fail(`Broken internal link ${href} on ${url}`));
  }
}
console.log('PASS all rendered internal page links resolve in the static export');

// Keep the community/student guides discoverable in both languages, with
// distinct student-life and visa pages rather than duplicate keyword pages.
for (const locale of locales) {
  const home = pages.find(page => page.path === '/' && page.locale === locale);
  const notes = pages.find(page => page.path === '/travel-notes' && page.locale === locale);
  const barcelona = pages.find(page => page.path === '/barcelona-for-sri-lankans' && page.locale === locale);
  for (const path of ['/sri-lankans-spain', '/sri-lankan-students-spain']) {
    const guide = pages.find(page => page.path === path && page.locale === locale);
    assert.ok(guide, `Missing community guide ${locale}:${path}`);
    const href = new URL(guide.url).pathname;
    for (const parent of [home, notes, barcelona]) {
      assert.ok(parent.html.includes(`href="${href}"`), `Guide not discoverable from ${parent.url}: ${href}`);
    }
    assert.match(guide.html, /<time dateTime="\d{4}-\d{2}-\d{2}"/, `Visible review date missing: ${guide.url}`);
  }
  const students = pages.find(page => page.path === '/sri-lankan-students-spain' && page.locale === locale);
  assert.ok(students.html.includes(new URL(canonicalUrl('/spain-visas-sri-lankan-students', locale)).pathname), 'Student-life guide must link to the separate official visa resources');
}
assert.match(pages.find(page => page.path === '/barcelona-for-sri-lankans' && page.locale === 'es').html, /Esrilanqueses en Barcelona: guía práctica/);
console.log('PASS bilingual Spain/student guides are discoverable from homepage, Travel Notes and Barcelona hub');

// Discovery must work in exported HTML, before JavaScript runs. Check links
// and fragments as visitors and crawlers actually receive them.
for (const { url, html } of pages) {
  for (const [, href] of html.matchAll(/<a\b[^>]*href="([^"\s]+)"/g)) {
    const target = new URL(decode(href), url);
    if (target.origin !== origin || !target.hash) continue;
    const destination = pages.find(page => new URL(page.url).pathname === target.pathname.replace(/\/?$/, '/'));
    if (!destination) continue;
    const id = decodeURIComponent(target.hash.slice(1));
    assert.ok(destination.html.includes(`id="${id}"`), `Broken fragment ${href} on ${url}`);
  }
}
for (const guide of travelGuides) for (const locale of locales) {
  const page = pages.find(page => page.path === `/${guide.slug}` && page.locale === locale);
  const graph = JSON.parse(page.html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
  const webpage = graph.find(node => node['@type'] === 'WebPage');
  const article = graph.find(node => node['@type'] === 'Article');
  assert.equal(webpage.dateModified, article.dateModified, page.url);
  assert.ok(page.html.includes(`<time dateTime="${article.dateModified}"`), `Review date differs from structured data: ${page.url}`);
  const related = relatedGuideSlugs[guide.slug] ?? [];
  assert.ok(related.length > 0 && !related.includes(guide.slug), `Missing relevant next guides: ${guide.slug}`);
  assert.deepEqual(webpage.relatedLink, related.map(slug => canonicalUrl(`/${slug}`, locale)));
  for (const target of webpage.relatedLink) {
    assert.ok(page.html.includes(`href="${new URL(target).pathname}"`), `Related guide must be a visible localized link: ${page.url}`);
  }
  assert.ok(page.html.includes(`href="${locale === 'es' ? '/es' : '/'}#our-story"`), `Missing publisher background link: ${page.url}`);
  const visible = decode(page.html.replace(/<script\b[^>]*>.*?<\/script>/gs, '').replace(/<[^>]+>/g, ''));
  for (const item of guide.quickAnswers ?? []) {
    assert.ok(visible.includes(item.title[locale]) && visible.includes(item.answer[locale]), `Quick answer unavailable before JS: ${page.url}`);
  }
  for (const section of guide.sections) for (const item of section.checklist ?? []) {
    assert.ok(visible.includes(item[locale]), `Practical checklist unavailable before JS: ${page.url}`);
  }
}
for (const locale of locales) {
  const home = pages.find(page => page.path === '/' && page.locale === locale);
  for (const profile of Object.values(siteConfig.socialProfiles)) assert.ok(home.html.includes(`href="${profile}"`), 'Structured social identity must match the public links');
}
console.log('PASS static quick answers/checklists, working fragment links, publisher identity and localized related guides');
// Answer-engine readiness: concise search titles, itinerary-rich TouristTrip
// entities with visible FAQ answers, image sitemap and an llms.txt site map.
for (const { url, html } of pages) {
  const title = decode(html.match(/<title>(.*?)<\/title>/)[1]);
  assert.ok(title.length <= 70, `Search title too long (${title.length}): ${url}`);
}
for (const { path, url, html } of pages.filter(page => page.path.startsWith('/experiences/'))) {
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
  const trip = graph.find(node => node['@type'] === 'TouristTrip');
  assert.ok(trip?.itinerary?.itemListElement?.length > 0, `TouristTrip itinerary missing: ${url}`);
  assert.ok(graph.find(node => node['@type'] === 'FAQPage')?.mainEntity.length >= 5, `Experience FAQ missing: ${url}`);
  assert.ok(path);
}
for (const locale of locales) {
  const listing = pages.find(page => page.path === '/experiences' && page.locale === locale);
  const list = JSON.parse(listing.html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'].find(node => node['@type'] === 'ItemList');
  assert.equal(list?.itemListElement.length, publicPaths.filter(path => path.startsWith('/experiences/')).length, `Experience ItemList incomplete: ${listing.url}`);
}
assert.match(sitemap, /<image:loc>https:\/\/ayubowanbarcelona\.es\/images\//, 'Image sitemap entries missing');
const llms = await readFile('out/llms.txt', 'utf8');
assert.match(llms, /^# Ayubowan Barcelona\n\n> /, 'llms.txt must start with a title and summary');
for (const path of publicPaths.filter(path => path !== '/')) assert.ok(llms.includes(`(${canonicalUrl(path)})`), `llms.txt missing ${path}`);
console.log('PASS concise titles, experience itineraries + FAQs, experience ItemList, image sitemap and llms.txt');
// Reviews are loaded in the browser: crawlers can only see them if the public endpoint is allowed, while other APIs stay blocked.
assert.match(robots, /^Allow: \/api\/reviews$/m);
assert.match(robots, /^Disallow: \/api\/$/m);
for (const { url, html } of pages.filter(page => page.path === '/spain-travel-tips')) {
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
  const article = graph.find(node => node['@type'] === 'Article');
  assert.ok(article?.citation.length >= 5 && html.includes(`<time dateTime="${article.dateModified}"`), `Tips article data incomplete: ${url}`);
}
console.log('PASS crawlable reviews endpoint and travel tips article data');
console.log('SEO export audit passed. Google indexing and rankings are assessed separately in Search Console.');
