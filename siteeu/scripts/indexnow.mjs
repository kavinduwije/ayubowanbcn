// Tells Bing, Yandex, Seznam and other IndexNow engines that the site changed,
// so new or updated pages are recrawled within days. Bing also feeds ChatGPT and
// Copilot search. Run once AFTER a release is live: npm run indexnow
// The key file public/b8ca1be7c4d1be6dcf3556e53cb5ec73.txt must stay published at the site root.
const key = 'b8ca1be7c4d1be6dcf3556e53cb5ec73';
const host = 'ayubowanbarcelona.es';
const sitemap = await (await fetch(`https://${host}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1].replaceAll('&amp;', '&'));
if (!urlList.length) throw new Error('No URLs found in the live sitemap');
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs, HTTP ${response.status}`);
if (response.status >= 400) process.exit(1);
