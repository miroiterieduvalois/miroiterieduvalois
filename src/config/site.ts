/**
 * SOURCE UNIQUE DE VÉRITÉ — Miroiterie du Valois
 *
 * Toutes les coordonnées, promesses, horaires et zones du site viennent d'ici.
 * Ne jamais écrire un téléphone, un email ou une adresse en dur ailleurs.
 *
 * Toute information non confirmée par Yann = A_CONFIRMER.
 * Une page qui afficherait A_CONFIRMER doit rester en noindex :
 * le script `npm run verifier` bloque la mise en ligne sinon.
 */
import { SITE_URL } from './url';

export const A_CONFIRMER = 'À CONFIRMER';

/** Vrai si la valeur est renseignée (ni vide, ni A_CONFIRMER). */
export function estConfirme(valeur: unknown): boolean {
  if (valeur === null || valeur === undefined) return false;
  if (typeof valeur === 'string') return valeur.trim() !== '' && !valeur.includes(A_CONFIRMER);
  if (Array.isArray(valeur)) return valeur.length > 0 && valeur.every(estConfirme);
  if (typeof valeur === 'object') return Object.values(valeur).every(estConfirme);
  return true;
}

export const site = {
  url: SITE_URL,
  nom: 'Miroiterie du Valois',
  activite: 'Vitrerie · Miroiterie · Dépannage d’urgence',
  slogan: 'Réactivité – Efficacité – Rapidité',

  contact: {
    telephoneAffiche: '06 95 09 94 28',
    telephoneLien: '+33695099428',
    telephoneInternational: '+33 6 95 09 94 28',
    email: 'miroiterieduvalois@gmail.com',
    /** null = WhatsApp non proposé. Mettre le numéro au format international sans + (ex. 33695099428) pour l'activer. */
    whatsapp: null as string | null,
  },

  /** Adresse : seule la ville est publiée tant que Yann n'a pas validé l'adresse complète. */
  adresse: {
    rue: null as string | null, // null = non publiée (zone de service uniquement)
    codePostal: '60800',
    ville: 'Crépy-en-Valois',
    departement: 'Oise',
    pays: 'FR',
  },

  horaires: {
    texte: '24 h/24, 7 j/7',
    detail: 'Joignable 24 h/24 et 7 j/7, y compris pour les dépannages d’urgence.',
    // schema.org : ouvert tous les jours de 00:00 à 23:59
    ouvert24h7j: true,
  },

  promesses: {
    urgence: 'Dépannage d’urgence 7 j/7',
    devisGratuit: 'Devis gratuit',
    travail: 'Travail soigné',
    artisan: 'Artisan qualifié',
    tarifs: 'Tarifs clairs',
  },

  /** Confirmé par Yann le 29/11/2026 (présentation « Deck Miroiterie du Valois »). */
  experience: {
    annees: 10,
    texte: '10 ans d’expérience',
  },

  paiement:
    'Acompte de 50 % exigé à la validation du devis. Le solde est dû à l’issue de l’intervention, avant départ du chantier.',

  zones: {
    principales: [
      { slug: 'oise', nom: 'Oise', code: '60', article: 'dans l’Oise' },
      { slug: 'ile-de-france', nom: 'Île-de-France', code: '', article: 'en Île-de-France' },
      { slug: 'aisne', nom: 'Aisne', code: '02', article: 'dans l’Aisne' },
    ],
    /** Villes de la zone d'intervention déclarée sur la fiche Google (source : fiche Google, novembre 2026). */
    // Sources : fiche Google + présentation « Deck Miroiterie du Valois » (novembre 2026)
    villesOise: [
      'Crépy-en-Valois', 'Senlis', 'Chantilly', 'Compiègne', 'Le Plessis-Belleville', 'Nanteuil-le-Haudouin',
      'Saint-Maximin', 'Verberie', 'Pont-Sainte-Maxence', 'Mortefontaine',
    ],
    // Sud de l'Aisne (choix de Yann, 11/12/2026)
    villesAisne: ['Soissons', 'Villers-Cotterêts'],
    // Zones ciblées (choix de Yann, 29/11/2026) : Oise + Île-de-France
    villesIleDeFrance: [
      // Liste équilibrée : 3 communes par département (choix de Yann, 01/12/2026)
      'Meaux', 'Chelles', 'Melun', // 77
      'Versailles', 'Saint-Germain-en-Laye', 'Poissy', // 78
      'Évry-Courcouronnes', 'Massy', 'Palaiseau', // 91
      'Nanterre', 'Asnières-sur-Seine', 'Issy-les-Moulineaux', // 92
      'Saint-Denis', 'Aulnay-sous-Bois', 'Montreuil', // 93
      'Créteil', 'Vitry-sur-Seine', 'Champigny-sur-Marne', // 94
      'Argenteuil', 'Cergy', 'Gonesse', // 95
    ],
  },

  google: {
    ficheUrl: 'https://maps.google.com/maps?cid=5602050484131230724',
    laisserAvisUrl: 'https://search.google.com/local/writereview?placeid=ChIJz3YCyJfELSQRBHRyADx7vk0',
    /** À revérifier à chaque mise en ligne. Jamais en JSON-LD (aggregateRating interdit). */
    note: 5,
    nombreAvis: 33,
    verifieLe: '2026-12-05',
  },

  reseaux: {
    facebook: null as string | null,
    linkedin: null as string | null,
  },

  legal: {
    exploitant: 'Yann Nkounkou Dongo Adessa',
    forme: 'Entrepreneur individuel (micro-entreprise)',
    nomCommercial: 'Miroiterie du Valois',
    siret: '984 293 639 00014',
    tva: 'TVA non applicable, art. 293 B du CGI',
    directeurPublication: 'Yann Nkounkou',
    adresseSiege: '9 rue Claude Debussy, 60800 Crépy-en-Valois', // validée par Yann le 29/11/2026
    // Source : attestation APRIL / ERGO du 20/02/2026. À RENOUVELER : valable jusqu'au 31/12/2026.
    assurance: {
      type: 'Responsabilité civile professionnelle, dont assurance de responsabilité décennale obligatoire',
      assureur: 'ERGO Versicherung AG, succursale France (ERGO France), 12 bis rue de la Victoire, 75009 Paris, par l’intermédiaire du courtier April Partenaires',
      contrat: '26026590789',
      activite: '4.4 Vitrerie, miroiterie',
      couverture: 'Travaux réalisés en France métropolitaine et dans les départements d’outre-mer',
      validiteJusquau: '2026-12-31',
    },
    mediateur: {
      nom: A_CONFIRMER,
      site: A_CONFIRMER,
    },
    hebergeur: {
      nom: 'Netlify, Inc.',
      adresse: '101 2nd Street, San Francisco, CA 94105, États-Unis', // source : netlify.com/legal/terms-of-use (29/11/2026)
      site: 'https://www.netlify.com',
    },
    conservationDonnees: A_CONFIRMER, // proposition : « 3 ans à compter du dernier contact »
  },

  /** Crédits photo (mentions légales). */
  credits: {
    fondAccueil: {
      description: 'Photo « Texture de verre cannelé avec ombres », en fond des bandeaux du site (accueil, pages services et zones, étapes, appel à l’action)',
      source: 'Unsplash (https://unsplash.com/photos/jNOUEeCVKe4), utilisation gratuite sous la Licence Unsplash',
      auteur: 'Ambitious Studio* | Rick Barrett', // vérifié par Yann sur Unsplash le 29/11/2026 : « Utilisation gratuite sous la Licence Unsplash »
    },
  },

  /** Statistiques sans cookie : à activer en phase 3 (outil à choisir). */
  statistiques: {
    cloudflareToken: null as string | null,
  },
} as const;

export type Site = typeof site;

export const telLien = `tel:${site.contact.telephoneLien}`;
export const mailLien = `mailto:${site.contact.email}`;
export const whatsappLien = site.contact.whatsapp ? `https://wa.me/${site.contact.whatsapp}` : null;
/** Lien d'itinéraire / fiche (pas d'iframe Google Maps). */
export const ficheGoogleLien = site.google.ficheUrl;
