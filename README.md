# Site de la Miroiterie du Valois

Site vitrine statique (Astro) hébergé sur Netlify : **https://miroiterieduvalois.fr**

## Commandes
```bash
npm install        # une seule fois
npm run dev        # aperçu local sur http://localhost:4321
npm run build      # construit le site + vérifications + sitemap
```

## Où modifier quoi ?
| Je veux… | Fichier |
|---|---|
| Changer téléphone, email, horaires, promesses, zones, liens Google | `src/config/site.ts` |
| Modifier le texte d'un service | `src/data/services.ts` |
| Ajouter un avis Google | `src/content/avis/` |
| Ajouter une question à la FAQ | `src/content/faq/` |
| Ajouter une réalisation | `src/content/realisations/` |
| Pages locales (départements IDF, villes de l'Oise) | `src/data/zones.ts` |

### Ajouter un avis
Créer `src/content/avis/AAAA-MM-JJ-nom.md` :
```md
---
auteur: "Nom tel qu'affiché sur Google"
date: 2026-12-01
note: 5
ville: "Compiègne"          # facultatif, seulement si le client l'a écrit
service: "bris-de-glace"    # facultatif
---

Texte de l'avis recopié tel quel.
```
Mettre aussi à jour `google.nombreAvis` et `google.verifieLe` dans `site.ts`.

### Mise à jour automatique des avis
Une tâche planifiée Claude recopie chaque semaine les nouveaux avis de la fiche Google (procédure : `docs/MAJ-AVIS.md`). Ajout manuel possible ci-dessus.

### Ajouter une réalisation (chantier réel uniquement)
1. Photos (WebP ou JPG) dans `src/assets/realisations/`, avec l'accord du client.
2. Copier `src/content/realisations/modele-realisation.md`, remplir, passer `publie: true`.
La page `/realisations/` devient indexable dès qu'une réalisation est publiée.

### Ajouter une page locale (ville ou département)
Ajouter une entrée dans `src/data/zones.ts` (`departementsIdf` ou `villesOise`). **Texte propre au lieu obligatoire** (situation, particularités, communes voisines) : jamais un copier-coller en changeant le nom, sinon Google peut pénaliser ces pages. Les réalisations et avis dont la `ville` correspond s'y affichent automatiquement.

### Changer les horaires
`site.ts` → `horaires`.

### Renouveler l'attestation d'assurance
`site.ts` → `legal.assurance` (contrat, `validiteJusquau`). Le build avertit 45 jours avant l'expiration et **bloque** après.

## Procédure de modification
1. Créer une branche, modifier.
2. Pousser : Netlify publie un aperçu (lien dans la pull request GitHub).
3. Vérifier l'aperçu sur mobile ; le build doit afficher « ✓ Aucun problème bloquant ».
4. Fusionner dans `main` → mise en ligne automatique.

## Mise en service (une seule fois)
1. Netlify → *Add new site* → *Import an existing project* → GitHub → `miroiterieduvalois/miroiterieduvalois`. Build : `npm run build`, dossier : `dist` (lus depuis `netlify.toml`).
2. Netlify → *Forms* → activer la détection des formulaires ; *Form notifications* → email vers miroiterieduvalois@gmail.com. Tester un envoi réel.
3. Netlify → *Domain management* → ajouter `miroiterieduvalois.fr` ; domaine principal : `miroiterieduvalois.fr` (le www y redirige).
4. OVH → zone DNS : saisir les enregistrements **indiqués par Netlify** ; HTTPS automatique (Let's Encrypt).
5. Google Search Console : propriété *Domaine*, vérification par enregistrement TXT chez OVH, puis soumettre `https://miroiterieduvalois.fr/sitemap.xml`.
6. Fiche Google : ajouter le site avec `https://miroiterieduvalois.fr/?utm_source=google&utm_medium=gbp` (après accord de Yann).
7. Résilier l'hébergement WordPress OVH seulement après la bascule validée.
