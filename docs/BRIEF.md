# BRIEF CLAUDE CODE — Site Miroiterie du Valois

> À coller dans Claude Code (compte de Yann Nkounkou) à la racine d'un dépôt GitHub vide.
> Langue du site et des échanges : **français**. Ce brief est la source de vérité du projet.

---

## 0. Règles absolues (à recopier dans `CLAUDE.md` du dépôt)

1. **Ne jamais inventer** : ni avis, ni chantier, ni chiffre, ni tarif, ni certification, ni année d'expérience, ni délai. Toute info absente = placeholder `À CONFIRMER` visible dans `src/config/site.ts`, et la page concernée reste en `noindex` / brouillon tant qu'elle en contient.
2. **Pas d'orange.** Palette : bleu marine, blanc, bleu clair (cf. §4).
3. **Une seule source de vérité** pour nom, adresse, téléphone, email, horaires, promesses, zones : `src/config/site.ts`. Aucune coordonnée écrite en dur ailleurs.
4. **Pas de pages « doorway »** : une page ville n'est publiée (indexable) que si elle contient du contenu réellement unique (chantier réel, avis réel, spécificité locale).
5. Chaque modification : branche → aperçu de déploiement Netlify → vérifications (§13) → merge sur `main`.
6. Pas de cookies tiers, pas de Google Fonts CDN, pas d'iframe Google Maps (donc pas de bandeau cookies).
7. Ne jamais afficher `aggregateRating` en JSON-LD (avis auto-publiés non éligibles).

---

## 1. Mission et objectifs

**Entreprise** : Miroiterie du Valois — vitrerie, miroiterie, dépannage d'urgence. Fondateur : Yann Nkounkou. Base : Crépy-en-Valois (60800).
**Objectif** : devenir le premier artisan contacté pour la vitrerie/miroiterie dans **l'Oise (60)** et **tout le Val-d'Oise (95)**.
**Conversions visées** : appel téléphonique (prioritaire), demande de devis (formulaire), WhatsApp (si validé).

KPI à suivre (Search Console + Netlify + fiche Google) : impressions et clics par requête/ville, positions sur requêtes cibles, nombre d'appels et de formulaires, taux de conversion mobile.
Honnêteté : aucun classement n°1 n'est garanti. Cible réaliste : top 3 organique sur requêtes précises « service + ville » ; dans le 95, le pack Maps est difficile (éloignement de l'adresse), on s'appuie sur les pages locales et les avis citant des villes du 95.

---

## 2. Faits vérifiés vs à confirmer

**Vérifiés**
- Nom : Miroiterie du Valois — Vitrerie · Dépannage d'urgence
- Slogan flyer : RÉACTIVITÉ – EFFICACITÉ – RAPIDITÉ
- Téléphone : 06 95 09 94 28 — Email : miroiterieduvalois@gmail.com
- Ville : Crépy-en-Valois (60800)
- Services (flyer) : bris de glace ; remplacement simple & double vitrage ; vitrine de magasin ; miroirs sur mesure ; installation de crédence ; remplacement & nettoyage de marquise
- Promesses confirmées : urgence 7j/7 ; devis gratuit ; devis rapide (délai à préciser) ; travail soigné ; artisan qualifié ; tarifs clairs
- Zone : Oise (60) et Val-d'Oise (95) ; déplacements aussi en Île-de-France proche
- Conditions de paiement : « Acompte de 50 % exigé à la validation du devis. Le solde est dû à l'issue de l'intervention, avant départ du chantier. »
- Google : 5/5, 12 avis (nombre à revérifier au moment de la mise en ligne)

**À CONFIRMER par Yann (placeholders dans `site.ts`)**
nom de domaine exact · SIRET · forme juridique/TVA (micro-entreprise : mention « TVA non applicable, art. 293 B du CGI » si c'est le cas) · adresse publiable ou non (sinon zone de service uniquement) · horaires d'ouverture · délai de devis rapide (ex. « sous X h ») · assurance décennale / RC pro (assureur, n° contrat, zone de couverture) · qualifications et années d'expérience · « je » ou « nous » · WhatsApp oui/non · médiateur de la consommation · photos réelles avant/après · textes des avis Google (copie autorisée) · liens de la fiche Google, Facebook, LinkedIn.

---

## 3. Stack et contraintes

- **Astro** (sortie statique, 0 JS par défaut) + **TypeScript**, CSS natif ou Tailwind. Pas de CMS, pas de WordPress.
- **GitHub** (dépôt privé ou public, au nom de Yann) → **Netlify** (déploiement auto sur `main`, aperçus sur branches).
- **Domaine et DNS restent chez OVH** : enregistrements pointant vers Netlify (valeurs données dans Netlify › Domain management ; ne pas les inventer). L'hébergement WordPress OVH n'est plus nécessaire (vérifier les conditions de résiliation avant d'agir).
- **Formulaire** : Netlify Forms (`data-netlify="true"`, champ honeypot, redirection vers `/merci/` en `noindex`). La notification email vers miroiterieduvalois@gmail.com se règle dans l'interface Netlify (vérifier le quota gratuit en vigueur).
- Coût cible : domaine seul + offre gratuite Netlify/GitHub.
- Polices **auto-hébergées** (WOFF2). Images en WebP/AVIF avec `width`/`height`, `alt` descriptif, lazy-loading sauf image LCP.

---

## 4. Direction artistique

- Marine `#193255` (échantillonné sur le flyer), blanc `#FFFFFF`, bleu clair `#5B8ED4` (accent), gris très clair pour les fonds de section. **Aucun orange.**
- Titres : serif élégant (ex. Cormorant Garamond) ; texte : sans-serif lisible (ex. Inter). Auto-hébergées.
- Ton : professionnel, rassurant, direct. Phrases courtes. Verbes d'action.
- Éléments : bloc logo blanc sur marine comme sur le flyer, motif discret de carreaux/verre, photos réelles de chantiers dès qu'elles existent. Référence visuelle : `maquette_site_miroiterie_valois.html` (couleurs à corriger selon cette palette si divergence).
- **Barre d'appel collante mobile** (« Appeler Yann — 06 95 09 94 28 ») sur toutes les pages. Bouton « Devis gratuit » toujours visible.
- Accessibilité : contraste AA, focus visible, navigation clavier, labels de formulaire, `lang="fr"`.

---

## 5. Architecture et URLs

```
/                               Accueil
/services/                      Vue d'ensemble
/services/bris-de-glace/
/services/vitrage/              simple & double vitrage + installation/remplacement de vitre (fusionnés pour éviter la cannibalisation — décision à valider)
/services/vitrine-de-magasin/
/services/miroirs-sur-mesure/
/services/credence/
/services/marquise/
/zone-intervention/oise/        Hub Oise (60)
/zone-intervention/val-d-oise/  Hub Val-d'Oise (95)
/zone-intervention/<ville>/     Pages ville (voir règle §6.4)
/realisations/                  Chantiers réels (collection Markdown)
/avis/                          Avis Google réels + lien vers la fiche
/faq/
/tarifs/                        Optionnel : fourchettes indicatives UNIQUEMENT si fournies par Yann
/devis/                         Formulaire de devis (peut aussi être sur /contact/)
/contact/
/merci/                         noindex
/mentions-legales/
/politique-de-confidentialite/
/404
/blog/                          Plus tard
```

Maillage : accueil → services + hubs ; hubs → villes ; services ↔ réalisations liées ; fil d'Ariane partout (`BreadcrumbList`) ; pied de page avec liens vers services, hubs, mentions.

---

## 6. Spécifications par page

Pour chaque page : `<title>` ≤ 60 car., meta description ≤ 155 car., un seul `<h1>`, canonical, OG/Twitter, CTA appel + devis, liens internes.

### 6.1 Accueil
- **H1** : « Miroitier-vitrier dans l'Oise et le Val-d'Oise — dépannage d'urgence 7j/7 »
- Sections : bandeau promesses (7j/7, devis gratuit, devis rapide [délai], tarifs clairs) · 6 services en cartes · zones (60 / 95) · 3 à 6 réalisations réelles · avis Google réels (si disponibles) · processus en 4 étapes (appel → devis gratuit → intervention → solde) · FAQ courte (3 questions) · CTA final.
- Title proposé : « Miroiterie du Valois — Vitrier à Crépy-en-Valois (60) & 95 ».

### 6.2 Pages services (×6)
Structure commune : H1 « {Service} dans l'Oise et le Val-d'Oise » · intro orientée problème client · ce qui est inclus · quand nous appeler · déroulé · matériaux/options **seulement ceux confirmés** · réalisations liées · mini-FAQ (3-5 Q) · CTA · liens vers hubs 60/95.
Contenu unique et utile par service (≥ 400 mots). Bris de glace : mettre l'urgence 7j/7 et la mise en sécurité en avant. Vitrine : cibles commerçants/syndics. Miroirs : sur mesure, formes, pose. Crédence : cuisine, verre/miroir selon ce que Yann confirme. Marquise : remplacement et nettoyage.

### 6.3 Hubs Oise (60) et Val-d'Oise (95)
H1 « Vitrier dans l'Oise (60) » / « Vitrier dans le Val-d'Oise (95) ». Liste des services, villes desservies **réellement** (à fournir par Yann), temps d'intervention **uniquement si confirmé**, réalisations par secteur, avis citant des villes, CTA. Le hub 95 explique clairement la zone couverte (« tout le Val-d'Oise »).

### 6.4 Pages ville
Créées via une collection de contenu (`src/content/villes/*.md`) avec champ `publie: true|false`. Une ville n'est indexable que si elle contient au moins : un chantier réel ou un avis réel, et des éléments locaux vérifiés. Sinon `noindex` + exclue du sitemap + non liée. Pas de texte dupliqué avec seul le nom de ville changé.

### 6.5 Réalisations
Collection Markdown : titre, date, ville, service, photos avant/après, description factuelle. Aucune réalisation fictive : tant qu'il n'y en a pas, la section est masquée.

### 6.6 Avis
Avis Google copiés tels quels avec accord, nom affiché tel que sur Google, date, lien vers la fiche. Pas de note moyenne en JSON-LD. Bouton « Laisser un avis » (lien Google à fournir).

### 6.7 FAQ
10-15 questions réelles (urgence, délais, zones, devis, paiement/acompte 50 %, garanties, matériaux). Réponses = faits confirmés uniquement. Peut recevoir du balisage `FAQPage` (sans attente de résultat enrichi).

### 6.8 Tarifs (optionnel)
Pas de prix inventés. Si Yann fournit des fourchettes, les afficher avec mention « à partir de / indicatif ». Sinon, page « Comment est calculé votre devis » sans chiffres.

### 6.9 Contact / Devis
Champs : nom, téléphone, email, ville, type de besoin (liste des 6 services + autre), message, photo (optionnelle, taille limitée), case consentement RGPD. Honeypot. Texte RGPD sous le formulaire. Téléphone et WhatsApp (si validé) en haut de page.

---

## 7. SEO technique

- `sitemap.xml` (@astrojs/sitemap, hors pages noindex), `robots.txt` avec lien sitemap, canonical absolues, URLs en minuscules sans accents, 404 utile, redirections 301 dans `netlify.toml`.
- Données structurées JSON-LD :
  - `HomeAndConstructionBusiness` (ou `LocalBusiness`) : name, url, telephone, email, address (si publiable), `areaServed` (Oise, Val-d'Oise + villes), `openingHoursSpecification` (valeurs confirmées seulement), `sameAs` (Google, Facebook, LinkedIn), logo, image.
  - `Service` par page service, `BreadcrumbList` partout, `FAQPage` optionnel.
  - **Pas** d'`aggregateRating`/`Review` auto-déclarés.
- Titres/metas uniques, hiérarchie Hn propre, alt descriptifs, liens internes à ancres explicites.
- Performance : Lighthouse mobile ≥ 95 (Perf, Accessibilité, Bonnes pratiques, SEO) ; LCP < 2,5 s ; CLS < 0,1 ; pas de JS inutile ; en-têtes de cache et de sécurité dans `netlify.toml` (CSP stricte, `X-Content-Type-Options`, `Referrer-Policy`).

## 8. SEO local et fiche Google

- **NAP identique** partout : site = fiche Google = annuaires (Pages Jaunes, Facebook, LinkedIn…). Source unique : `site.ts`.
- Lien de la fiche Google vers le site avec UTM (`?utm_source=google&utm_medium=gbp`), pour distinguer le trafic fiche dans les statistiques.
- Pas d'iframe Google Maps : bouton « Itinéraire » vers Google Maps ou carte statique.
- Stratégie avis : demander aux clients de citer le service et la ville ; répondre à tous les avis.
- Connexion Claude ↔ fiche Google : aucune connexion native. Pistes à valider (tarifs/accès API non vérifiés) : connecteurs de type Windsor.ai (Business Profile + Search Console) ou suivi de positions locales (Local Falcon). Alternative gratuite : exports CSV de la fiche et de Search Console fournis à Claude à intervalles réguliers. À ne mettre en place qu'après validation de Yann.

## 9. Search Console et mesure

- Google Search Console, propriété **Domaine**, vérification par **enregistrement DNS TXT chez OVH** ; soumettre `sitemap.xml` ; surveiller indexation, requêtes, pages.
- Bing Webmaster Tools : optionnel (import depuis GSC).
- Statistiques sans cookie (ex. Cloudflare Web Analytics ou équivalent, **choix à valider**) → pas de bandeau cookies. GA4 non requis.
- Suivre les événements : clic téléphone, clic WhatsApp, envoi de formulaire (via page `/merci/`).

## 10. Légal et RGPD

- **Mentions légales** : raison sociale/nom, forme, SIRET, adresse ou contact, directeur de publication (Yann Nkounkou), hébergeur (Netlify, Inc. — adresse à vérifier sur leur site), TVA selon statut, assurance décennale/RC pro (assureur et couverture), médiateur de la consommation (obligation à vérifier et renseigner).
- **Politique de confidentialité** : données collectées via formulaire (finalité : répondre à la demande), base légale, durée de conservation, droits (accès, rectification, suppression), contact, sous-traitant Netlify.
- Mention RGPD sous chaque formulaire. Pas de cookies non essentiels → pas de bandeau.
- Conditions de paiement affichées sur la page devis/FAQ avec la formulation du §2.

## 11. Contenus : règles de rédaction

- Un message par section, bénéfices concrets, pas de jargon, phrases courtes.
- Mots-clés naturels : vitrier / miroitier / bris de glace / double vitrage / vitrine / miroir sur mesure / crédence / marquise + Oise, Val-d'Oise, Crépy-en-Valois et villes réellement desservies. Pas de bourrage.
- Chaque page se termine par un CTA clair (appeler / devis).
- Aucune promesse non confirmée (pas de « sous 2 h » ou « devis sous 1 h » sans accord de Yann).

## 12. Déploiement

1. Créer le dépôt GitHub de Yann, pousser le projet Astro.
2. Netlify : « Import from Git », build `npm run build`, dossier `dist`, Node version fixée.
3. Ajouter le domaine dans Netlify ; configurer chez OVH les enregistrements DNS indiqués par Netlify ; activer HTTPS (Let's Encrypt).
4. Choisir la version canonique (avec ou sans `www`) et rediriger l'autre.
5. Paramétrer la notification de formulaire (email Yann) et tester un envoi réel.
6. Vérifier Search Console (TXT DNS) et soumettre le sitemap.
7. Couper l'ancien hébergement WordPress OVH uniquement après bascule validée.

## 13. Workflow de maintenance (Yann avec son compte Claude Code)

- Contenu éditable sans toucher au code : `src/config/site.ts` (coordonnées, horaires, promesses), `src/content/realisations/`, `src/content/villes/`, `src/content/avis/`, `src/content/faq/`.
- Procédure : brancher → modifier → vérifier l'aperçu Netlify → contrôles (build sans erreur, liens cassés, Lighthouse, absence de placeholder dans les pages indexables) → merge.
- Tâches courantes à documenter dans le README : ajouter une réalisation, ajouter un avis, ajouter une ville, changer les horaires, publier un article.

## 14. Livraison par phases et recette

**Phase 1 — Socle** : projet Astro, design system, `site.ts`, layout, barre d'appel, accueil, contact/devis, merci, légales, 404, sitemap/robots, JSON-LD de base, déploiement + DNS.
**Phase 2 — Services et zones** : 6 pages services, hubs 60/95, FAQ, réalisations, avis, maillage.
**Phase 3 — Local et mesure** : pages ville publiables, Search Console, statistiques sans cookie, UTM fiche Google, tableau de bord de suivi.
**Phase 4 — Croissance** : blog (articles locaux utiles), nouvelles villes, nouvelles réalisations, avis.

**Checklist de recette**
- [ ] Aucun orange ; couleurs conformes au §4
- [ ] Aucune donnée inventée ; aucun `À CONFIRMER` visible sur les pages indexables
- [ ] Coordonnées identiques à la fiche Google
- [ ] Formulaire testé : email reçu, honeypot actif, redirection `/merci/`
- [ ] Barre d'appel fonctionnelle sur mobile
- [ ] Lighthouse mobile ≥ 95 sur accueil, un service, un hub
- [ ] Titles/metas uniques, un H1 par page, canonical correctes
- [ ] Sitemap valide, robots correct, pages `noindex` exclues
- [ ] JSON-LD validé (test des résultats enrichis / validateur schema.org)
- [ ] Mentions légales et confidentialité complètes
- [ ] Domaine en HTTPS, redirection www/non-www, Search Console vérifiée

## 15. Questions ouvertes pour Yann (à régler avant la phase 1)

1. Nom de domaine exact ?
2. SIRET, statut TVA, forme juridique ?
3. Adresse publiable, ou zone de service seulement ?
4. Horaires d'ouverture ?
5. Délai du « devis rapide » (ex. sous X heures) ?
6. Assurance décennale / RC pro : assureur, couverture ?
7. Qualifications, formation, années d'expérience ?
8. « Je » ou « nous » dans les textes ?
9. WhatsApp : oui ou non ?
10. Liste des villes réellement desservies dans le 60 et le 95 ?
11. Photos réelles de chantiers (avant/après) et accord clients ?
12. Avis Google : copie des textes et nombre actuel ?
13. Liens : fiche Google, Facebook, LinkedIn ?
14. Fusionner « installation de vitres » et « remplacement de vitre » dans la page vitrage : validé ?
15. Outil de statistiques sans cookie : validé ?
