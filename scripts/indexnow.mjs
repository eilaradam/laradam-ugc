// Avisa o Bing (e outras buscas do IndexNow) que as páginas do portfólio mudaram.
// Uso: node scripts/indexnow.mjs            -> manda todas as páginas do sitemap
//      node scripts/indexnow.mjs /gestao    -> manda só as páginas indicadas
const KEY = "21d0f54a79c0ea7647a57745f3e358d4";
const HOST = "ugc.laradam.com";
let urls = process.argv.slice(2).map((p) => `https://${HOST}${p.startsWith("/") ? p : "/" + p}`);
if (!urls.length) {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
urls.push(`https://${HOST}/llms.txt`);
const r = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: [...new Set(urls)] }),
});
console.log(`IndexNow: ${r.status} (${urls.length} páginas)`);
