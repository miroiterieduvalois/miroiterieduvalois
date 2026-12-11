# Site Miroiterie du Valois — règles du projet

Langue du site et des échanges : **français**. Le brief complet est dans `docs/BRIEF.md` (source de vérité).

## Règles absolues
1. **Ne jamais inventer** : ni avis, ni chantier, ni chiffre, ni tarif, ni certification, ni année d'expérience, ni délai. Toute info absente = `A_CONFIRMER` dans `src/config/site.ts`, et la page concernée reste en `noindex` tant qu'elle l'affiche.
2. **Pas d’orange.** Palette : marine `#193255`, blanc, bleu clair `#5B8ED4` (+ gris très clair `#f3f6fa`). Exception : étoiles d’avis en jaune `#EFCB00` (choix de Yann).
3. **Une seule source de vérité** pour nom, adresse, téléphone, email, horaires, promesses, zones : `src/config/site.ts`. Aucune coordonnée écrite en dur ailleurs.
4. **Pas de pages « doorway »** : une page ville n'est indexable que si `publie: true` ET qu'elle a un chantier réel ou un avis réel de la ville, avec des éléments locaux vérifiés. Jamais de texte dupliqué en changeant seulement le nom de la ville.
5. Chaque modification : branche → aperçu de déploiement Netlify → vérifications → merge sur `main`.
6. Pas de cookies tiers, pas de Google Fonts CDN, pas d'iframe Google Maps (donc pas de bandeau cookies). Polices auto-hébergées via `@fontsource`.
7. Ne jamais mettre `aggregateRating` ni `Review` en JSON-LD.
8. **Fiche Google** : ne jamais modifier la fiche (zones, catégories, prestations, description, horaires, posts, réponses aux avis…) sans l'accord explicite de Yann, point par point.

## Promesses confirmées (ne pas en ajouter d'autres sans accord)
Urgence 7j/7, joignable 24h/24 · 10 ans d'expérience (confirmé par Yann le 29/11/2026) · devis gratuit (**sans délai** : « sous 1 h » retiré par Yann le 01/12/2026, bloqué par le build) · tarifs clairs · travail soigné · artisan qualifié · acompte 50 % / solde avant départ du chantier.
Non confirmées, à ne PAS publier : « intervention sous 2 h », « devis sous 30 min » (présents dans le deck partenaires mais non validés pour le site).

## Choix de Yann (29/11/2026)
- Pages locales (`src/data/zones.ts`, gabarit `PageLieu.astro`) : 7 départements IDF (77, 78, 91, 92, 93, 94, 95) sous `/zone-intervention/ile-de-france/<dep>/` et 5 villes de l'Oise (Crépy-en-Valois, Compiègne, Chantilly, Senlis, Le Plessis-Belleville) sous `/zone-intervention/oise/<ville>/`, et 6 villes d'IDF (Paris, Boulogne-Billancourt, Vincennes, Saint-Maur-des-Fossés, Le Raincy, Enghien-les-Bains) sous `/zone-intervention/ile-de-france/<ville>/`. Demandées par Yann : indexables, chacune avec un texte réellement différent (règle 4 adaptée).
- **Zones ciblées : Oise (60) + Île-de-France** (remplace « Oise + Val-d'Oise » du brief). Hubs : `/zone-intervention/oise/` et `/zone-intervention/ile-de-france/`.
- **Sud de l'Aisne (02)** ajouté le 11/12/2026 (choix de Yann) : hub `/zone-intervention/aisne/`, villes Soissons et Villers-Cotterêts (`villesAisne`). Nouvelles villes (11/12/2026) : Deuil-la-Barre, Pontoise, Sartrouville, Issy-les-Moulineaux (IDF), Coye-la-Forêt, Orry-la-Ville, Creil (Oise). Champ `chantiers` des lieux : uniquement des chantiers réels (posts de la fiche Google).
- Service « Menuiseries & volets roulants » (ex-« Fenêtres & volets roulants ») : fenêtres, portes-fenêtres, portes ; volets roulants manuels, électriques et solaires.
- **Pas de tiret long « — »** dans les textes (bloqué par le build).
- Liens externes (fiche Google, etc.) : `target="_blank" rel="noopener"` + « (nouvel onglet) » pour les lecteurs d'écran (bloqué par le build sinon).
- Pas de page Contact ni Avis séparées : `/devis/` = « Devis gratuit et contact » ; avis = carrousel sur l'accueil (`/#avis`, 10 plus récents). Page `/faq/` complète, 8 questions `accueil: true` sur l'accueil.
- Mobile : **pas de barre d'appel fixe en bas d'écran** (retirée par Yann le 01/12/2026, doublon avec les boutons du haut de page). Boutons d'appel : afficher le numéro. **Aucune mention du prénom « Yann »** sur le site (dire « appelez-nous »), sauf mentions légales et confidentialité (obligation légale : nom de l'exploitant et du directeur de publication) et **texte des avis clients recopiés tels quels** (accord de Yann le 05/12/2026). Bloqué par le build.
- Services affichés en **3 catégories** (Vitrerie, Miroiterie, Menuiseries et volets roulants) avec leurs prestations en liens (option A : pages détaillées conservées) (sans texte descriptif ni encarts « à la une » : Dépannage d'urgence et Chatière sont dans Vitrerie). Pas de page Prix (`/tarifs/` → 301 `/devis/`). Pas de code postal à côté de Crépy-en-Valois.
- Formulaire de devis : **photos obligatoires** (1 à 3, un champ par photo : contrainte Netlify), brouillon conservé uniquement dans le navigateur (jamais envoyé avant « Envoyer », mentionné dans la politique de confidentialité). Pas de collecte des formulaires abandonnés (RGPD).
- Réalisations : **uniquement en carrousel sur l'accueil** (`CarrouselRealisations.astro`, photo + petit texte = corps du Markdown, ordre via `ordre`), pas de page Réalisations (`/realisations/` → 301 `/#realisations`). Légende = prestation, sans ville. Photos réelles fournies par Yann, accord des clients confirmé le 06/12/2026.
- Logo officiel : `src/assets/logo-miroiterie-du-valois-blanc.png` (extrait de la présentation).

- Carrousel des réalisations : défilement automatique toutes les 10 s (`data-auto`), barre de temps, bouton pause, pause au survol/clavier/toucher, désactivé si `prefers-reduced-motion`.
- Compteur anonyme (accord de Yann le 06/12/2026) : `public/js/compteur.js` (pages vues, clics tel, e-mail, WhatsApp, devis envoyé via `/merci/`) → fonction Netlify `netlify/functions/compteur.mjs` (`/api/compteur`, Netlify Blobs, sans cookie ni IP). Lecture : GET avec `Authorization: Bearer $COMPTEUR_CLE` (variable à définir dans Netlify).
- Search Console (option B, compte de service Google) : fonction `netlify/functions/search-console.mjs` (`/api/search-console?jours=28&dimension=query|page`), même clé `COMPTEUR_CLE`, clé Google dans la variable Netlify `GSC_CLE_JSON` (jamais dans le dépôt).
- Animations légères au défilement en CSS pur (`animation-timeline: view()`), respectent `prefers-reduced-motion`. Utiliser les propriétés longues (`animation-name`…) : le minifieur casse le raccourci `animation` avec une timeline.

## Technique
- Astro (statique), TypeScript. JS externes (CSP) : `public/js/carrousel.js` (flèches des avis) et `public/js/form-devis.js` (objet de l’email, brouillon local, contrôle e-mail avec suggestion, photos allégées). Netlify (build `npm run build`, dossier `dist`).
- `npm run build` = build Astro + `scripts/verifier.mjs`, qui génère `sitemap.xml` (pages indexables uniquement) et **fait échouer le build** si : « À CONFIRMER » sur une page indexable, aggregateRating, title > 60 ou description > 155 car., titres/descriptions en double, ≠ 1 `<h1>`, canonical manquante, lien interne cassé, couleur orangée.
- CSP stricte dans `netlify.toml` : pas de `<script>` ni d'attribut `style=""` en ligne (utiliser des classes CSS).
- Avis Google : mise à jour hebdomadaire automatique selon `docs/MAJ-AVIS.md` (lecture seule sur la fiche).
- Contenu éditable : `src/config/site.ts`, `src/data/services.ts`, `src/data/zones.ts`, `src/content/{avis,faq,realisations}/`.
