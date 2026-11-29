# Mise à jour hebdomadaire des avis Google

Procédure suivie chaque semaine (tâche planifiée Claude) pour recopier sur le site
les **vrais** avis de la fiche Google de la Miroiterie du Valois. Demandé par Yann le 29/11/2026.

## Règles
- **Lecture seule sur la fiche Google** : ne jamais modifier la fiche, ne jamais répondre
  à un avis, ne rien publier sur Google (règle 8 de `CLAUDE.md`).
- Recopier le texte **original** de l'avis, tel quel (fautes comprises). Google renvoie souvent
  « (Translated by Google) … (Original) … » : ne garder que la partie après « (Original) ».
  Si l'avis est déjà en français sans ce marqueur, garder le texte entier.
- Nom de l'auteur **exactement** comme sur Google (casse comprise).
- Ignorer les avis **sans texte** (note seule).
- Ne jamais modifier ni supprimer un avis déjà présent, sauf s'il a disparu de Google
  (dans ce cas : le supprimer et le signaler dans le compte rendu).
- Ne jamais inventer ni reformuler. Ne jamais ajouter de `ville` ou de `service` sauf si
  l'avis les cite explicitement.
- Jamais d'`aggregateRating` / `Review` en JSON-LD.

## Étapes
1. Lire les avis via le connecteur Windsor.ai `google_my_business`
   (compte `locations/5318348749031518638`) : champs `review_reviewer`, `review_star_rating`,
   `review_comment`, `review_create_time`, `review_total_count`, `review_average_rating_total`,
   sur les 30 derniers jours (`date_preset: "last_30dT"`).
2. Pour chaque avis avec texte absent de `src/content/avis/` (comparer auteur + date),
   créer `src/content/avis/AAAA-MM-JJ-nom-en-minuscules.md` :
   ```md
   ---
   auteur: "Nom tel que sur Google"
   date: AAAA-MM-JJ
   note: 5
   ---

   Texte original de l'avis.
   ```
   `note` : FIVE=5, FOUR=4, THREE=3, TWO=2, ONE=1.
3. Mettre à jour dans `src/config/site.ts` → `google` :
   `nombreAvis` (= `review_total_count`), `note` (= `review_average_rating_total`, arrondi à 1 décimale)
   et `verifieLe` (date du jour).
4. `npm ci && npm run build` : doit afficher « ✓ Aucun problème bloquant ».
5. **Seulement s'il y a un changement** (nouvel avis ou nouveau total) : commit
   « Avis Google : mise à jour du JJ/MM/AAAA » puis push sur la branche de production
   (`socle-site`), ce qui déclenche la publication Netlify. Sinon, ne rien pousser
   (chaque publication consomme des crédits Netlify).
6. Compte rendu court en français : nombre d'avis ajoutés (auteur + note), nouveau total,
   problème éventuel.

## En cas de problème
- Connecteur Windsor.ai indisponible ou essai expiré : ne rien modifier, le signaler à Yann
  dans le compte rendu (il pourra copier les avis à la main, voir README).
- Note moyenne < 5 ou avis négatif : l'ajouter quand même (vrais avis), et le signaler à Yann
  pour qu'il puisse y répondre lui-même sur Google.
