// Compteur anonyme des pages vues et des contacts (aucun cookie, aucune adresse IP, aucun identifiant).
// POST /api/compteur {type, page} : +1 pour ce type de contact sur cette page, dans la semaine en cours.
// GET  /api/compteur?semaines=4 avec l'en-tête « Authorization: Bearer <COMPTEUR_CLE> » : totaux par semaine.
// Stockage : Netlify Blobs (magasin « compteur »), une entrée par événement : semaine/type/page/horodatage.
import { getStore } from '@netlify/blobs';

const TYPES = ['vue', 'tel', 'devis', 'whatsapp', 'email'];

function semaineIso(d) {
  // Semaine ISO à l'heure de Paris, ex. « 2026-W50 »
  const p = new Date(d.toLocaleString('en-US', { timeZone: 'Europe/Paris' }));
  const t = new Date(Date.UTC(p.getFullYear(), p.getMonth(), p.getDate()));
  const jour = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - jour);
  const debut = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const n = Math.ceil(((t - debut) / 86400000 + 1) / 7);
  return `${t.getUTCFullYear()}-W${String(n).padStart(2, '0')}`;
}

function pagePropre(v) {
  if (typeof v !== 'string' || !v.startsWith('/') || v.length > 120) return '/autre/';
  return v.replace(/[^a-z0-9/_-]/gi, '').replace(/\/?$/, '/') || '/';
}

export default async (req) => {
  const store = getStore('compteur');

  if (req.method === 'POST') {
    let corps = {};
    try { corps = JSON.parse(await req.text()); } catch { /* corps vide ou invalide */ }
    const type = TYPES.includes(corps.type) ? corps.type : null;
    if (!type) return new Response(null, { status: 204 });
    const page = pagePropre(corps.page);
    const cle = `${semaineIso(new Date())}/${type}/${encodeURIComponent(page)}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    await store.set(cle, '');
    return new Response(null, { status: 204 });
  }

  if (req.method === 'GET') {
    const secret = process.env.COMPTEUR_CLE;
    if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) return new Response('Accès refusé', { status: 403 });
    const nb = Math.min(12, Math.max(1, parseInt(new URL(req.url).searchParams.get('semaines') || '4', 10) || 4));
    const resultat = {};
    for (let i = 0; i < nb; i++) {
      const s = semaineIso(new Date(Date.now() - i * 7 * 86400000));
      const totaux = {};
      const { blobs } = await store.list({ prefix: `${s}/` });
      for (const b of blobs) {
        const [, type, page] = b.key.split('/');
        const k = `${type} ${decodeURIComponent(page)}`;
        totaux[k] = (totaux[k] || 0) + 1;
      }
      resultat[s] = totaux;
    }
    return Response.json(resultat);
  }

  return new Response(null, { status: 405 });
};

export const config = { path: '/api/compteur' };
