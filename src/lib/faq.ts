import { getCollection } from 'astro:content';
/** FAQ en texte brut (réponse = corps du fichier Markdown). */
export async function chargerFaq(filtre?: (d: { accueil: boolean }) => boolean) {
  const liste = (await getCollection('faq'))
    .filter((e) => (filtre ? filtre(e.data) : true))
    .sort((a, b) => a.data.ordre - b.data.ordre);
  return liste.map((e) => ({ q: e.data.question, r: (e.body ?? '').trim() }));
}
