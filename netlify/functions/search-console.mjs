// Lecture des statistiques Google Search Console (recherches, pages, clics, positions).
// GET /api/search-console?jours=28&dimension=query|page avec « Authorization: Bearer <COMPTEUR_CLE> ».
// La clé du compte de service Google reste dans Netlify (variable GSC_CLE_JSON), jamais dans le code.
import { createSign } from 'node:crypto';

const b64url = (v) => Buffer.from(v).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');

async function jeton(cle) {
  const maintenant = Math.floor(Date.now() / 1000);
  const entete = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const corps = b64url(JSON.stringify({
    iss: cle.client_email,
    scope: 'https://www.googleapis.com/auth/webmasters.readonly',
    aud: 'https://oauth2.googleapis.com/token',
    iat: maintenant,
    exp: maintenant + 3600,
  }));
  const signature = createSign('RSA-SHA256').update(`${entete}.${corps}`).sign(cle.private_key, 'base64')
    .replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${entete}.${corps}.${signature}` }),
  });
  const j = await r.json();
  if (!j.access_token) throw new Error('Jeton Google refusé : ' + (j.error_description || j.error || r.status));
  return j.access_token;
}

const jour = (d) => d.toISOString().slice(0, 10);

export default async (req) => {
  const secret = process.env.COMPTEUR_CLE;
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) return new Response('Accès refusé', { status: 403 });
  if (!process.env.GSC_CLE_JSON) return Response.json({ erreur: 'GSC_CLE_JSON non configurée dans Netlify' }, { status: 503 });

  const url = new URL(req.url);
  const nbJours = Math.min(90, Math.max(1, parseInt(url.searchParams.get('jours') || '28', 10) || 28));
  const dimension = ['query', 'page', 'date', 'device'].includes(url.searchParams.get('dimension')) ? url.searchParams.get('dimension') : 'query';
  const site = process.env.GSC_SITE || 'sc-domain:miroiterieduvalois.fr';
  // Les données Search Console ont environ 2 à 3 jours de retard
  const fin = new Date(Date.now() - 2 * 86400000);
  const debut = new Date(fin.getTime() - (nbJours - 1) * 86400000);

  try {
    const cle = JSON.parse(process.env.GSC_CLE_JSON);
    const token = await jeton(cle);
    const r = await fetch(`https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`, {
      method: 'POST',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify({ startDate: jour(debut), endDate: jour(fin), dimensions: [dimension], rowLimit: 250 }),
    });
    const donnees = await r.json();
    if (!r.ok) return Response.json({ erreur: donnees.error?.message || r.status, site }, { status: 502 });
    return Response.json({ site, debut: jour(debut), fin: jour(fin), dimension, lignes: donnees.rows || [] });
  } catch (e) {
    return Response.json({ erreur: String(e.message || e) }, { status: 500 });
  }
};

export const config = { path: '/api/search-console' };
