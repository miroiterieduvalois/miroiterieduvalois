// Contrôles qualité après build + génération du sitemap.
// Lancé automatiquement par `npm run build` : un problème bloquant fait échouer le build,
// donc la mise en ligne sur Netlify.
//
// Bloquant :
//  - « À CONFIRMER » sur une page indexable
//  - aggregateRating / Review en JSON-LD
//  - title > 60 car., description > 155 car., titres/descriptions en double
//  - nombre de <h1> différent de 1
//  - canonical manquante ou relative sur une page indexable
//  - lien interne cassé
//  - couleur orange dans le CSS
//  - tiret long « — » dans le texte des pages
//  - lien externe qui ne s'ouvre pas dans un nouvel onglet
// Avertissement : attestation d'assurance proche de l'expiration.
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const erreurs = [];
const avertissements = [];

function fichiers(dir, ext) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    return e.isDirectory() ? fichiers(p, ext) : p.endsWith(ext) ? [p] : [];
  });
}
const decoder = (s) =>
  s.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

const pages = fichiers(DIST, '.html').map((f) => {
  const html = readFileSync(f, 'utf8');
  const url = '/' + relative(DIST, f).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\.html$/, '');
  const titre = decoder(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '');
  const desc = decoder(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  const canonique = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  return { f, url, html, titre, desc, noindex, canonique, h1 };
});

const titres = new Map();
const descs = new Map();
for (const p of pages) {
  const ici = `${p.url} :`;
  if (/aggregateRating|"@type":"Review"/.test(p.html)) erreurs.push(`${ici} aggregateRating/Review interdit en JSON-LD`);
  if (p.h1 !== 1) erreurs.push(`${ici} ${p.h1} balise(s) <h1> (1 attendue)`);
  if (!p.titre) erreurs.push(`${ici} <title> manquant`);
  if (p.titre.length > 60) erreurs.push(`${ici} title trop long (${p.titre.length} > 60) « ${p.titre} »`);
  if (!p.desc) erreurs.push(`${ici} meta description manquante`);
  if (p.desc.length > 155) erreurs.push(`${ici} description trop longue (${p.desc.length} > 155)`);
  const texteVisible = p.html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
  if (/—|&mdash;|&#8212;/.test(texteVisible)) erreurs.push(`${ici} tiret long « — » interdit (choix de Yann)`);
  if (!/mentions-legales|politique-de-confidentialite/.test(p.url) && /\bYann\b/.test(texteVisible.replace(/<blockquote[\s\S]*?<\/blockquote>/g, ''))) erreurs.push(`${ici} prénom « Yann » affiché (choix de Yann : « appelez-nous »)`);
  if (/sous\s?1\s?h\b|en\s?1\s?h\b|1\s?h pour/i.test(texteVisible.replace(/<[^>]+>/g, ' '))) erreurs.push(`${ici} délai « devis sous 1 h » interdit (retiré par Yann)`);
  if (p.noindex) continue;
  if (p.html.includes('À CONFIRMER')) erreurs.push(`${ici} contient « À CONFIRMER » alors qu’elle est indexable`);
  if (!p.canonique?.startsWith('https://')) erreurs.push(`${ici} canonical absente ou non absolue`);
  if (titres.has(p.titre)) erreurs.push(`${ici} title identique à ${titres.get(p.titre)}`);
  if (descs.has(p.desc)) erreurs.push(`${ici} description identique à ${descs.get(p.desc)}`);
  titres.set(p.titre, p.url);
  descs.set(p.desc, p.url);
}

// Liens externes : toujours dans un nouvel onglet (choix de Yann)
for (const p of pages) {
  for (const [balise] of p.html.matchAll(/<a\s[^>]*href="https?:\/\/[^"]*"[^>]*>/g)) {
    if (!/target="_blank"/.test(balise)) erreurs.push(`${p.url} : lien externe sans target="_blank" → ${balise.slice(0, 90)}`);
  }
}

// Liens internes cassés
for (const p of pages) {
  for (const [, href] of p.html.matchAll(/href="(\/[^"#?]*)/g)) {
    if (href.startsWith('//')) continue;
    const cible = join(DIST, href);
    const ok = existsSync(cible) && (statSync(cible).isFile() || existsSync(join(cible, 'index.html')));
    if (!ok) erreurs.push(`${p.url} : lien interne cassé → ${href}`);
  }
}

// Pas d'orange : on rejette toute couleur de teinte 15°–50° assez saturée
function teinte(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (d === 0) return null;
  const s = d / (1 - Math.abs(max + min - 1));
  let t = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  t = (t * 60 + 360) % 360;
  return { t, s };
}
for (const f of [...fichiers(DIST, '.css'), ...pages.map((p) => p.f)]) {
  const css = readFileSync(f, 'utf8');
  if (/\borange\b\s*[;}]/i.test(css)) erreurs.push(`${f} : couleur « orange » interdite`);
  for (const [hex] of css.matchAll(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi)) {
    const c = teinte(hex);
    if (c && c.t >= 15 && c.t <= 50 && c.s > 0.35) erreurs.push(`${f} : couleur orangée interdite ${hex}`);
  }
}

// Attestation d'assurance
const siteTs = readFileSync('src/config/site.ts', 'utf8');
const fin = siteTs.match(/validiteJusquau: '(\d{4}-\d{2}-\d{2})'/)?.[1];
if (fin) {
  const jours = Math.round((new Date(fin) - new Date()) / 86400000);
  if (jours < 0) erreurs.push(`Attestation d’assurance expirée depuis le ${fin} : mettre à jour src/config/site.ts`);
  else if (jours < 45) avertissements.push(`Attestation d’assurance valable jusqu’au ${fin} (${jours} jours) : penser à la renouveler`);
}

// Sitemap : uniquement les pages indexables
const indexables = pages.filter((p) => !p.noindex && p.canonique).map((p) => p.canonique).sort();
const aujourdhui = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    indexables.map((u) => `  <url><loc>${u}</loc><lastmod>${aujourdhui}</lastmod></url>`).join('\n') +
    `\n</urlset>\n`,
);

console.log(`\nVérification : ${pages.length} pages, ${indexables.length} indexables (sitemap.xml), ${pages.length - indexables.length} en noindex.`);
for (const p of pages.filter((x) => x.noindex)) console.log(`  noindex : ${p.url}`);
for (const a of avertissements) console.warn(`⚠ ${a}`);
if (erreurs.length) {
  console.error(`\n✗ ${erreurs.length} problème(s) bloquant(s) :`);
  for (const e of erreurs) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('✓ Aucun problème bloquant.');
