import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const SERVICES = [
  'bris-de-glace', 'vitrage', 'vitrine-de-magasin', 'miroirs-sur-mesure', 'credence',
  'marquise', 'chatiere-double-vitrage', 'pare-douche', 'fenetres-volets-roulants', 'verre-sur-mesure',
] as const;

/** Avis Google recopiés tels quels (nom affiché comme sur Google). */
const avis = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/avis' }),
  schema: z.object({
    auteur: z.string(),
    date: z.coerce.date(),
    note: z.number().int().min(1).max(5),
    ville: z.string().optional(),
    service: z.enum(SERVICES).optional(),
  }),
});

/** Questions fréquentes : réponses = faits confirmés uniquement. */
const faq = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faq' }),
  schema: z.object({
    question: z.string(),
    ordre: z.number(),
    /** Affichée sur l'accueil (3 maximum). */
    accueil: z.boolean().default(false),
  }),
});

/** Chantiers réels uniquement. publie: false = invisible sur le site. */
const realisations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/realisations' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      date: z.coerce.date().optional(),
      ville: z.string(),
      service: z.enum(SERVICES),
      photoAvant: image().optional(),
      photoApres: image().optional(),
      altAvant: z.string().optional(),
      altApres: z.string().optional(),
      publie: z.boolean().default(false),
    }),
});

/**
 * Pages ville. Une ville n'est indexée que si publie: true ET qu'elle a
 * un chantier réel ou un avis réel, et des éléments locaux vérifiés.
 */
const villes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/villes' }),
  schema: z.object({
    nom: z.string(),
    codePostal: z.string(),
    departement: z.enum(['oise', 'val-d-oise']),
    titre: z.string().max(60),
    description: z.string().max(155),
    publie: z.boolean().default(false),
  }),
});

export const collections = { avis, faq, realisations, villes };
