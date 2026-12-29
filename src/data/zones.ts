/**
 * Pages locales : départements d'Île-de-France et villes de l'Oise (choix de Yann, 29/11/2026).
 *
 * Règle anti « doorway » : chaque page a un texte réellement différent
 * (situation, lien avec la base de Crépy-en-Valois, communes, particularités locales
 * vérifiables). Ne jamais dupliquer un texte en changeant seulement le nom.
 * Aucune promesse de délai, aucun chantier inventé : les réalisations et avis
 * s'affichent automatiquement quand leur `ville` correspond à `communes` ou `nom`.
 */

export interface QuestionReponse { q: string; r: string }

export interface Lieu {
  slug: string;
  /** Région parente : détermine l'URL /zone-intervention/<parent>/<slug>/ */
  parent: 'oise' | 'ile-de-france' | 'aisne';
  type: 'departement' | 'ville';
  nom: string;
  /** « dans le Val-d’Oise », « à Compiègne »… */
  article: string;
  /** Numéro de département ou code postal */
  code: string;
  /** Libellé court des boutons */
  bouton: string;
  titre: string; // <title> ≤ 60
  description: string; // ≤ 155
  h1: string;
  intro: string[];
  /** Paragraphe propre au lieu (bâti, activité, accès…) */
  local: { titre: string; texte: string };
  /** Communes citées (départements) ou communes voisines (villes) */
  communes: string[];
  titreCommunes: string;
  /** Chantiers réels réalisés dans le lieu (source : posts de la fiche Google). Jamais inventés. */
  chantiers?: { lieu: string; titre: string; texte: string; photo?: string; alt?: string }[];
  faq: QuestionReponse[];
}

export const departementsIdf: Lieu[] = [
  {
    slug: 'seine-et-marne-77',
    parent: 'ile-de-france',
    type: 'departement',
    nom: 'Seine-et-Marne',
    article: 'en Seine-et-Marne',
    code: '77',
    bouton: 'Seine-et-Marne (77)',
    titre: 'Vitrier Seine-et-Marne (77) : urgence 7j/7 | Miroiterie',
    description: 'Vitrier miroitier en Seine-et-Marne (77), de Dammartin-en-Goële à Meaux et Melun : bris de glace, double vitrage, miroirs. Devis gratuit.',
    h1: 'Vitrier miroitier en Seine-et-Marne (77)',
    intro: [
      'La Seine-et-Marne est le plus vaste département d’Île-de-France, et sa partie nord touche directement l’Oise. Depuis notre base de Crépy-en-Valois, le nord du département (Dammartin-en-Goële, Mitry-Mory, Claye-Souilly) est à portée immédiate.',
      'Nous intervenons dans toute la Seine-et-Marne, jusqu’à Meaux, Chelles ou Melun, pour les dépannages d’urgence comme pour les projets sur mesure.',
    ],
    local: {
      titre: 'Maisons, pavillons et commerces du 77',
      texte: 'Entre villes et villages, la Seine-et-Marne compte beaucoup de maisons individuelles : remplacement de double vitrage, chatière sur baie vitrée, pare-douche ou crédence lors d’une rénovation. Pour les commerces des centres-villes, nous sécurisons et remplaçons les vitrines après un bris.',
    },
    communes: ['Dammartin-en-Goële', 'Mitry-Mory', 'Claye-Souilly', 'Meaux', 'Chelles', 'Melun'],
    titreCommunes: 'Quelques communes de Seine-et-Marne où nous intervenons',
    faq: [
      { q: 'Intervenez-vous dans le sud de la Seine-et-Marne ?', r: 'Oui, nous intervenons dans tout le département, du nord (Dammartin-en-Goële, Mitry-Mory) jusqu’à Melun. Indiquez votre commune lors de votre appel.' },
      { q: 'Vous êtes basés dans l’Oise : est-ce loin du 77 ?', r: 'Non. Crépy-en-Valois est située tout près de la limite nord de la Seine-et-Marne, ce qui facilite nos déplacements dans le département.' },
    ],
  },
  {
    slug: 'yvelines-78',
    parent: 'ile-de-france',
    type: 'departement',
    nom: 'Yvelines',
    article: 'dans les Yvelines',
    code: '78',
    bouton: 'Yvelines (78)',
    titre: 'Vitrier Yvelines (78) : urgence 7j/7 | Miroiterie du Valois',
    description: 'Vitrier miroitier dans les Yvelines (78) : Versailles, Saint-Germain-en-Laye, Sartrouville. Vitrage, miroirs, vitrines. Devis gratuit.',
    h1: 'Vitrier miroitier dans les Yvelines (78)',
    intro: [
      'À l’ouest de Paris, les Yvelines mêlent villes historiques, communes résidentielles et vallée de la Seine. La Miroiterie du Valois y intervient pour tous vos travaux de vitrerie et de miroiterie.',
      'Versailles, Saint-Germain-en-Laye, Sartrouville, Poissy ou Mantes-la-Jolie : nous nous déplaçons dans tout le département.',
    ],
    local: {
      titre: 'Fenêtres anciennes et maisons de caractère',
      texte: 'Le département compte de nombreuses maisons et immeubles anciens. Pour les menuiseries en bois d’origine, nous posons du verre antique ou cathédrale sur mastic, et nous remplaçons les simples vitrages par du double vitrage quand la menuiserie le permet.',
    },
    communes: ['Versailles', 'Saint-Germain-en-Laye', 'Sartrouville', 'Poissy', 'Mantes-la-Jolie'],
    titreCommunes: 'Quelques communes des Yvelines où nous intervenons',
    chantiers: [
      { lieu: 'Sartrouville', titre: 'Verre cathédrale en copropriété', texte: 'Pose d’un verre cathédrale dans les parties communes d’une copropriété : un vitrage décoratif qui laisse passer la lumière.' },
      { lieu: 'Maisons-Laffitte', titre: 'Verre 4 mm au mastic', texte: 'Remplacement d’un verre de 4 mm sur une menuiserie en bois, avec une finition traditionnelle au mastic.', photo: 'maisons-laffitte-porte', alt: 'Avant et après : vitre cassée d’une porte à petits carreaux remplacée à Maisons-Laffitte' },
    ],
    faq: [
      { q: 'Pouvez-vous conserver mes fenêtres anciennes en bois ?', r: 'Oui, si la menuiserie est saine : nous remplaçons seulement le verre, y compris en verre antique ou cathédrale posé sur mastic.' },
      { q: 'Intervenez-vous à Versailles ?', r: 'Oui, nous intervenons à Versailles et dans toutes les communes des Yvelines.' },
    ],
  },
  {
    slug: 'essonne-91',
    parent: 'ile-de-france',
    type: 'departement',
    nom: 'Essonne',
    article: 'en Essonne',
    code: '91',
    bouton: 'Essonne (91)',
    titre: 'Vitrier Essonne (91) : urgence 7j/7 | Miroiterie du Valois',
    description: 'Vitrier miroitier en Essonne (91) : Évry-Courcouronnes, Massy, Palaiseau, Corbeil-Essonnes. Bris de glace, vitrage, miroirs. Devis gratuit.',
    h1: 'Vitrier miroitier en Essonne (91)',
    intro: [
      'Au sud de Paris, l’Essonne réunit des villes très actives comme Évry-Courcouronnes, Massy ou Palaiseau et de nombreuses communes résidentielles. La Miroiterie du Valois y assure dépannages et travaux de verre sur mesure.',
      'Envoyez-nous une photo de votre vitre, de votre miroir ou de votre mur : vous recevez votre devis gratuit.',
    ],
    local: {
      titre: 'Résidences, copropriétés et commerces',
      texte: 'En Essonne, nous intervenons aussi bien chez les particuliers que pour les syndics de copropriété (portes vitrées d’immeuble, marquises) et les commerçants (vitrines de magasin brisées ou vandalisées).',
    },
    communes: ['Évry-Courcouronnes', 'Massy', 'Palaiseau', 'Corbeil-Essonnes', 'Savigny-sur-Orge'],
    titreCommunes: 'Quelques communes de l’Essonne où nous intervenons',
    chantiers: [
      { lieu: 'Corbeil-Essonnes', titre: 'Doubles vitrages remis en place', texte: 'Remise en jeu de doubles vitrages tombés après de fortes tempêtes et reprise des joints sur l’ensemble des fenêtres.' },
    ],
    faq: [
      { q: 'Travaillez-vous avec les syndics en Essonne ?', r: 'Oui. Nous intervenons pour les portes vitrées d’immeuble, les marquises et les parties communes, à la demande du syndic ou du gestionnaire.' },
      { q: 'Comment obtenir un devis rapidement ?', r: 'Envoyez une photo et des dimensions approximatives via le formulaire de devis ou appelez-nous : le devis est gratuit.' },
    ],
  },
  {
    slug: 'hauts-de-seine-92',
    parent: 'ile-de-france',
    type: 'departement',
    nom: 'Hauts-de-Seine',
    article: 'dans les Hauts-de-Seine',
    code: '92',
    bouton: 'Hauts-de-Seine (92)',
    titre: 'Vitrier Hauts-de-Seine (92) : urgence 7j/7 | Miroiterie',
    description: 'Vitrier miroitier dans les Hauts-de-Seine (92) : Boulogne, Nanterre, Asnières, Issy-les-Moulineaux. Vitrines, miroirs, vitrage. Devis gratuit.',
    h1: 'Vitrier miroitier dans les Hauts-de-Seine (92)',
    intro: [
      'Aux portes de Paris, les Hauts-de-Seine concentrent appartements, immeubles de bureaux et commerces, de Boulogne-Billancourt à Nanterre. La Miroiterie du Valois y intervient pour la vitrerie, la miroiterie et le dépannage d’urgence.',
      'Asnières-sur-Seine, Issy-les-Moulineaux, Châtillon, Colombes : nous nous déplaçons dans tout le département.',
    ],
    local: {
      titre: 'Appartements et commerces en milieu urbain',
      texte: 'En appartement, les demandes les plus courantes sont le remplacement d’un double vitrage, d’un miroir de porte ou de placard, ou la pose d’une crédence. Pour les commerces, nous sécurisons puis remplaçons les vitrines endommagées.',
    },
    communes: ['Boulogne-Billancourt', 'Nanterre', 'Asnières-sur-Seine', 'Issy-les-Moulineaux', 'Châtillon', 'Colombes'],
    titreCommunes: 'Quelques communes des Hauts-de-Seine où nous intervenons',
    chantiers: [
      { lieu: 'Issy-les-Moulineaux', titre: 'Miroir sur mesure', texte: 'Miroir découpé sur mesure, percé pour laisser passer la poignée et la serrure.' },
      { lieu: 'Châtillon', titre: 'Chatière sur double vitrage', texte: 'Perçage sur mesure du double vitrage et pose d’une chatière, pour le confort de l’animal.', photo: 'chatillon-chatiere', alt: 'Avant et après : chatière posée dans un double vitrage à Châtillon' },
    ],
    faq: [
      { q: 'Pouvez-vous remplacer le miroir d’une porte de placard en appartement ?', r: 'Oui. Nous prenons les mesures et remplaçons le miroir cassé ou abîmé, sur porte de placard comme de dressing.' },
      { q: 'Intervenez-vous pour les commerces du 92 ?', r: 'Oui, nous intervenons pour les vitrines de magasin brisées ou vandalisées : mise en sécurité puis remplacement.' },
    ],
  },
  {
    slug: 'seine-saint-denis-93',
    parent: 'ile-de-france',
    type: 'departement',
    nom: 'Seine-Saint-Denis',
    article: 'en Seine-Saint-Denis',
    code: '93',
    bouton: 'Seine-Saint-Denis (93)',
    titre: 'Vitrier Seine-Saint-Denis (93) : urgence 7j/7 | Miroiterie',
    description: 'Vitrier miroitier en Seine-Saint-Denis (93) : Saint-Denis, Aulnay-sous-Bois, Tremblay, Drancy. Bris de glace et vitrines 7j/7. Devis gratuit.',
    h1: 'Vitrier miroitier en Seine-Saint-Denis (93)',
    intro: [
      'Entre Paris et l’aéroport Roissy-Charles-de-Gaulle, la Seine-Saint-Denis est facilement accessible depuis notre base de Crépy-en-Valois, par le nord.',
      'Saint-Denis, Aulnay-sous-Bois, Tremblay-en-France, Villepinte, Le Bourget, Drancy ou Le Raincy : vitrerie, miroiterie et dépannage d’urgence 7 j/7.',
    ],
    local: {
      titre: 'Commerces, locaux d’activité et logements',
      texte: 'Le département compte de nombreux commerces et locaux d’activité : en cas d’effraction ou de vandalisme, nous mettons la vitrine en sécurité puis remplaçons le vitrage. Chez les particuliers, nous remplaçons vitres cassées et doubles vitrages.',
    },
    communes: ['Saint-Denis', 'Aulnay-sous-Bois', 'Tremblay-en-France', 'Villepinte', 'Le Bourget', 'Drancy', 'Le Raincy', 'Bobigny'],
    titreCommunes: 'Quelques communes de Seine-Saint-Denis où nous intervenons',
    chantiers: [
      { lieu: 'Épinay-sur-Seine', titre: 'Verre 4 mm pour un local vélo', texte: 'Pose d’un verre clair de 4 mm pour un local vélo.' },
      { lieu: 'Montreuil', titre: 'Vitre de porte remplacée', texte: 'Vitre cassée d’une porte remplacée par un verre clair de 4 mm.', photo: 'montreuil-porte', alt: 'Avant et après : vitre cassée d’une porte remplacée par un verre clair à Montreuil' },
      { lieu: 'Le Raincy', titre: 'Verre clair sur fenêtre en bois', texte: 'Remplacement d’un verre clair de 4 mm sur une fenêtre en bois.', photo: 'le-raincy-vitre', alt: 'Avant et après : vitre cassée remplacée sur une fenêtre en bois au Raincy' },
    ],
    faq: [
      { q: 'Ma vitrine a été vandalisée la nuit, pouvez-vous intervenir ?', r: 'Nous sommes joignables 24 h/24 et le dépannage d’urgence est assuré 7 j/7. Appelez-nous dès le constat : nous vous indiquons quand nous pouvons intervenir pour sécuriser la vitrine.' },
      { q: 'Intervenez-vous à Saint-Denis et à Aulnay-sous-Bois ?', r: 'Oui, ainsi que dans toutes les communes de la Seine-Saint-Denis.' },
    ],
  },
  {
    slug: 'val-de-marne-94',
    parent: 'ile-de-france',
    type: 'departement',
    nom: 'Val-de-Marne',
    article: 'dans le Val-de-Marne',
    code: '94',
    bouton: 'Val-de-Marne (94)',
    titre: 'Vitrier Val-de-Marne (94) : urgence 7j/7 | Miroiterie',
    description: 'Vitrier miroitier dans le Val-de-Marne (94) : Créteil, Vincennes, Saint-Maur-des-Fossés. Double vitrage, miroirs, crédences. Devis gratuit.',
    h1: 'Vitrier miroitier dans le Val-de-Marne (94)',
    intro: [
      'Au sud-est de Paris, le Val-de-Marne s’étend de Vincennes à Créteil et le long de la Marne. La Miroiterie du Valois y intervient pour la vitrerie, la miroiterie et le verre sur mesure.',
      'Créteil, Vincennes, Saint-Maur-des-Fossés, Vitry-sur-Seine, Champigny-sur-Marne : nous nous déplaçons dans tout le département.',
    ],
    local: {
      titre: 'Rénovation de cuisines et salles de bain',
      texte: 'Dans le Val-de-Marne comme ailleurs, beaucoup de demandes accompagnent une rénovation : crédence en verre laqué ou miroir, pare-douche sur mesure, miroir de salle de bain. Nous prenons les cotes sur place pour un ajustement précis.',
    },
    communes: ['Créteil', 'Vincennes', 'Saint-Maur-des-Fossés', 'Vitry-sur-Seine', 'Champigny-sur-Marne'],
    titreCommunes: 'Quelques communes du Val-de-Marne où nous intervenons',
    faq: [
      { q: 'Posez-vous des crédences et pare-douches dans le Val-de-Marne ?', r: 'Oui. Crédences en verre laqué ou miroir, pare-douches et parois sur mesure : nous prenons les mesures chez vous puis posons.' },
      { q: 'Intervenez-vous à Créteil ?', r: 'Oui, nous intervenons à Créteil et dans toutes les communes du Val-de-Marne.' },
    ],
  },
  {
    slug: 'val-d-oise-95',
    parent: 'ile-de-france',
    type: 'departement',
    nom: 'Val-d’Oise',
    article: 'dans le Val-d’Oise',
    code: '95',
    bouton: 'Val-d’Oise (95)',
    titre: 'Vitrier Val-d’Oise (95) : urgence 7j/7 | Miroiterie',
    description: 'Vitrier miroitier dans le Val-d’Oise (95) : Argenteuil, Cergy, Gonesse, Roissy, L’Isle-Adam. Bris de glace, vitrage, miroirs. Devis gratuit.',
    h1: 'Vitrier miroitier dans le Val-d’Oise (95)',
    intro: [
      'Voisin direct de l’Oise, le Val-d’Oise est l’un de nos secteurs naturels depuis Crépy-en-Valois. Nous y intervenons de Roissy-en-France et Gonesse à l’est jusqu’à Cergy, Argenteuil et L’Isle-Adam.',
      'Vitre cassée, double vitrage, vitrine de magasin, miroir ou crédence sur mesure : un seul artisan pour vos travaux de verre dans le 95.',
    ],
    local: {
      titre: 'De la plaine de France à la vallée de l’Oise',
      texte: 'Pavillons, maisons anciennes des bords de l’Oise, commerces et locaux autour de Roissy : nous adaptons le vitrage à chaque situation, du verre feuilleté pour une vitrine au verre antique sur mastic pour une fenêtre ancienne.',
    },
    communes: ['Argenteuil', 'Cergy', 'Pontoise', 'Gonesse', 'Roissy-en-France', 'Deuil-la-Barre', 'L’Isle-Adam', 'Enghien-les-Bains'],
    titreCommunes: 'Quelques communes du Val-d’Oise où nous intervenons',
    chantiers: [
      { lieu: 'Cormeilles-en-Parisis', titre: 'Verre antique jaune sur une porte à petits carreaux', texte: 'Carreau cassé d’une porte en bois remplacé par un verre antique jaune, assorti aux autres carreaux : la porte garde tout son cachet.', photo: 'cormeilles-verre-antique-jaune', alt: 'Avant et après : carreau cassé remplacé par un verre antique jaune sur une porte en bois à Cormeilles-en-Parisis' },
      { lieu: 'Pontoise', titre: 'Double vitrage en partie basse', texte: 'Pose d’un double vitrage en partie basse pour une meilleure isolation thermique et phonique.', photo: 'pontoise-fenetre', alt: 'Avant et après : vitrage cassé remplacé sur une fenêtre à Pontoise' },
    ],
    faq: [
      { q: 'Couvrez-vous tout le Val-d’Oise ?', r: 'Oui, nous intervenons dans tout le département, de l’est (Roissy-en-France, Gonesse) à l’ouest (Cergy, L’Isle-Adam).' },
      { q: 'Intervenez-vous à Argenteuil ?', r: 'Oui, nous intervenons à Argenteuil et dans les communes voisines comme Deuil-la-Barre ou Enghien-les-Bains.' },
    ],
  },
];

export const villesOise: Lieu[] = [
  {
    slug: 'crepy-en-valois',
    parent: 'oise',
    type: 'ville',
    nom: 'Crépy-en-Valois',
    article: 'à Crépy-en-Valois',
    code: '60800',
    bouton: 'Crépy-en-Valois',
    titre: 'Vitrier à Crépy-en-Valois : urgence 7j/7 | Miroiterie',
    description: 'La Miroiterie du Valois est basée à Crépy-en-Valois : vitrier miroitier de proximité, dépannage 7j/7, double vitrage, miroirs. Devis gratuit.',
    h1: 'Vitrier miroitier à Crépy-en-Valois',
    intro: [
      'C’est à Crépy-en-Valois qu’est basée la Miroiterie du Valois. Pour les habitants et les commerces de la ville, c’est l’assurance d’un vitrier de proximité, joignable 24 h/24.',
      'Vitre cassée, double vitrage embué, miroir ou crédence sur mesure, marquise à nettoyer : nous intervenons dans toute la ville et dans les communes du Valois.',
    ],
    local: {
      titre: 'Un artisan du Valois',
      texte: 'Crépy-en-Valois, capitale historique du Valois, compte de nombreuses maisons anciennes en pierre comme des pavillons récents. Nous travaillons sur les deux : verre antique sur mastic pour les menuiseries anciennes, double vitrage et chatière pour les maisons plus récentes.',
    },
    communes: ['Nanteuil-le-Haudouin', 'Le Plessis-Belleville', 'Betz', 'Senlis', 'Compiègne'],
    titreCommunes: 'Autour de Crépy-en-Valois',
    faq: [
      { q: 'Où êtes-vous situés ?', r: 'La Miroiterie du Valois est basée à Crépy-en-Valois. Nous nous déplaçons chez vous pour la prise de mesures et la pose.' },
      { q: 'Intervenez-vous dans les villages autour de Crépy-en-Valois ?', r: 'Oui, dans tout le Valois et au-delà : Nanteuil-le-Haudouin, Le Plessis-Belleville, Betz et l’ensemble de l’Oise.' },
    ],
  },
  {
    slug: 'compiegne',
    parent: 'oise',
    type: 'ville',
    nom: 'Compiègne',
    article: 'à Compiègne',
    code: '60200',
    bouton: 'Compiègne',
    titre: 'Vitrier à Compiègne (60200) : urgence 7j/7 | Miroiterie',
    description: 'Vitrier miroitier à Compiègne et alentours (Margny-lès-Compiègne, Verberie) : bris de glace, double vitrage, vitrines, miroirs. Devis gratuit.',
    h1: 'Vitrier miroitier à Compiègne (60200)',
    intro: [
      'Sous-préfecture de l’Oise, au bord de l’Oise et de sa grande forêt, Compiègne est une ville commerçante et résidentielle où la Miroiterie du Valois intervient depuis Crépy-en-Valois.',
      'Particuliers, commerçants du centre-ville et syndics : vitrerie, miroiterie et dépannage d’urgence 7 j/7 à Compiègne et dans les communes voisines.',
    ],
    local: {
      titre: 'Centre-ville commerçant et quartiers résidentiels',
      texte: 'Dans le centre-ville, nous intervenons pour les vitrines de magasin et les portes vitrées d’immeuble. Dans les quartiers résidentiels, pour le remplacement de vitrages, les miroirs sur mesure, les crédences et les pare-douches.',
    },
    communes: ['Margny-lès-Compiègne', 'Venette', 'Verberie', 'Pont-Sainte-Maxence', 'Crépy-en-Valois'],
    titreCommunes: 'Autour de Compiègne',
    faq: [
      { q: 'Intervenez-vous pour les commerces du centre de Compiègne ?', r: 'Oui : mise en sécurité et remplacement de vitrines brisées ou vandalisées, et remplacement de portes vitrées.' },
      { q: 'Vous déplacez-vous à Margny-lès-Compiègne ?', r: 'Oui, ainsi qu’à Venette, Verberie, Pont-Sainte-Maxence et dans tout l’Oise.' },
    ],
  },
  {
    slug: 'chantilly',
    parent: 'oise',
    type: 'ville',
    nom: 'Chantilly',
    article: 'à Chantilly',
    code: '60500',
    bouton: 'Chantilly',
    titre: 'Vitrier à Chantilly (60500) : urgence 7j/7 | Miroiterie',
    description: 'Vitrier miroitier à Chantilly, Gouvieux, Lamorlaye : miroirs sur mesure, double vitrage, crédences, bris de glace 7j/7. Devis gratuit.',
    h1: 'Vitrier miroitier à Chantilly (60500)',
    intro: [
      'Ville du château et du célèbre hippodrome, Chantilly est entourée de communes résidentielles comme Gouvieux et Lamorlaye. La Miroiterie du Valois y intervient pour tous vos travaux de verre.',
      'Miroir sur mesure pour une entrée, crédence pour une cuisine rénovée, double vitrage à changer ou vitre cassée à remplacer en urgence : un seul artisan.',
    ],
    local: {
      titre: 'Belles demeures et intérieurs soignés',
      texte: 'Autour de Chantilly, beaucoup de demandes portent sur la décoration et la rénovation : grands miroirs sur mesure, crédences en verre laqué ou miroir, pare-douches. Nous prenons les cotes sur place pour un résultat précis.',
    },
    communes: ['Gouvieux', 'Lamorlaye', 'Coye-la-Forêt', 'Orry-la-Ville', 'Creil', 'Senlis'],
    titreCommunes: 'Autour de Chantilly',
    faq: [
      { q: 'Réalisez-vous de grands miroirs sur mesure à Chantilly ?', r: 'Oui : prise de mesures, découpe, façonnage et pose de miroirs sur mesure, pour une entrée, une salle de bain ou un dressing.' },
      { q: 'Intervenez-vous à Lamorlaye et Gouvieux ?', r: 'Oui, ainsi qu’à Saint-Maximin, Senlis et dans tout l’Oise.' },
    ],
  },
  {
    slug: 'senlis',
    parent: 'oise',
    type: 'ville',
    nom: 'Senlis',
    article: 'à Senlis',
    code: '60300',
    bouton: 'Senlis',
    titre: 'Vitrier à Senlis (60300) : urgence 7j/7 | Miroiterie',
    description: 'Vitrier miroitier à Senlis : verre antique sur mastic pour fenêtres anciennes, double vitrage, miroirs, bris de glace 7j/7. Devis gratuit.',
    h1: 'Vitrier miroitier à Senlis (60300)',
    intro: [
      'Cité médiévale réputée pour sa cathédrale et ses rues anciennes, Senlis demande un vitrier qui respecte le caractère du bâti. La Miroiterie du Valois y intervient depuis Crépy-en-Valois.',
      'Remplacement de vitres sur menuiseries anciennes, double vitrage, miroirs, crédences, vitrines du centre historique : nous nous adaptons à chaque chantier.',
    ],
    local: {
      titre: 'Fenêtres anciennes du centre historique',
      texte: 'Dans les maisons anciennes de Senlis, les menuiseries en bois d’origine méritent d’être conservées. Nous remplaçons le verre en posant du verre antique ou cathédrale sur mastic, pour garder l’aspect d’époque.',
    },
    communes: ['Chantilly', 'Mortefontaine', 'Pont-Sainte-Maxence', 'Crépy-en-Valois'],
    titreCommunes: 'Autour de Senlis',
    faq: [
      { q: 'Pouvez-vous remplacer une vitre sur une fenêtre ancienne à Senlis ?', r: 'Oui. Nous posons du verre antique ou cathédrale sur mastic, adapté aux menuiseries anciennes en bois.' },
      { q: 'Intervenez-vous pour les commerces du centre historique ?', r: 'Oui, pour le remplacement de vitrines et de portes vitrées, y compris en urgence après un bris.' },
    ],
  },
  {
    slug: 'le-plessis-belleville',
    parent: 'oise',
    type: 'ville',
    nom: 'Le Plessis-Belleville',
    article: 'au Plessis-Belleville',
    code: '60330',
    bouton: 'Le Plessis-Belleville',
    titre: 'Vitrier au Plessis-Belleville (60330) | Miroiterie du Valois',
    description: 'Vitrier miroitier au Plessis-Belleville et alentours (Nanteuil-le-Haudouin, Dammartin-en-Goële) : vitrage, miroirs, urgence 7j/7. Devis gratuit.',
    h1: 'Vitrier miroitier au Plessis-Belleville (60330)',
    intro: [
      'Entre Crépy-en-Valois et Roissy, le long de la N2, Le Plessis-Belleville est tout proche de notre base. La Miroiterie du Valois y intervient pour les particuliers comme pour les entreprises et commerces du secteur.',
      'Bris de glace, remplacement de double vitrage, vitrine, miroir ou crédence sur mesure : devis gratuit.',
    ],
    local: {
      titre: 'Maisons, zones d’activité et commerces',
      texte: 'Au Plessis-Belleville et dans les communes voisines, nous intervenons aussi bien dans les maisons individuelles (vitrages, chatières, pare-douches) que pour les locaux professionnels et commerces (vitrines, portes vitrées).',
    },
    communes: ['Nanteuil-le-Haudouin', 'Crépy-en-Valois', 'Dammartin-en-Goële'],
    titreCommunes: 'Autour du Plessis-Belleville',
    faq: [
      { q: 'Êtes-vous loin du Plessis-Belleville ?', r: 'Non : nous sommes basés à Crépy-en-Valois, tout proche, ce qui facilite nos interventions au Plessis-Belleville et alentour.' },
      { q: 'Intervenez-vous pour les entreprises du secteur ?', r: 'Oui, pour les vitrines, portes vitrées et vitrages des commerces et locaux professionnels.' },
    ],
  },
  {
    slug: 'coye-la-foret',
    parent: 'oise',
    type: 'ville',
    nom: 'Coye-la-Forêt',
    article: 'à Coye-la-Forêt',
    code: '60580',
    bouton: 'Coye-la-Forêt',
    titre: 'Vitrier à Coye-la-Forêt (60580) | Miroiterie du Valois',
    description: 'Vitrier miroitier à Coye-la-Forêt : vitres anciennes au mastic, vitre de poêle Neoceram, miroirs sur mesure, dépannage 7j/7. Devis gratuit.',
    h1: 'Vitrier miroitier à Coye-la-Forêt (60580)',
    intro: [
      'Village entouré par la forêt de Chantilly et les étangs de Commelles, Coye-la-Forêt compte beaucoup de maisons anciennes qui ont gardé leurs fenêtres en bois. La Miroiterie du Valois y intervient depuis Crépy-en-Valois.',
      'Vitres au mastic, double vitrage, vitre de poêle, miroirs sur mesure : devis gratuit, dépannage 7 j/7.',
    ],
    local: {
      titre: 'Maisons anciennes et chauffage au bois',
      texte: 'Nous remplaçons les vitres des fenêtres anciennes au mastic, en verre clair, antique ou cathédrale, pour garder leur charme. Pour les poêles et inserts, nous découpons sur mesure des vitres Neoceram qui résistent à la chaleur.',
    },
    communes: ['Orry-la-Ville', 'Lamorlaye', 'Chantilly', 'Gouvieux'],
    titreCommunes: 'Autour de Coye-la-Forêt',
    chantiers: [
      { lieu: 'Coye-la-Forêt', titre: 'Réglage de portes', texte: 'Réglage de portes qui frottaient en partie basse : elles s’ouvrent et se ferment de nouveau sans forcer.', photo: 'coye-la-foret-porte', alt: 'Portes réglées sur un module en bois à Coye-la-Forêt' },
    ],
    faq: [
      { q: 'Remplacez-vous la vitre d’un poêle à bois ?', r: 'Oui, nous découpons une vitre Neoceram aux mesures de votre poêle ou de votre insert.' },
      { q: 'Pouvez-vous garder le verre ancien d’une fenêtre en bois ?', r: 'Nous remplaçons la vitre cassée par un verre d’aspect proche (clair, antique ou cathédrale), posé au mastic.' },
    ],
  },
  {
    slug: 'orry-la-ville',
    parent: 'oise',
    type: 'ville',
    nom: 'Orry-la-Ville',
    article: 'à Orry-la-Ville',
    code: '60560',
    bouton: 'Orry-la-Ville',
    titre: 'Vitrier à Orry-la-Ville (60560) | Miroiterie du Valois',
    description: 'Vitrier miroitier à Orry-la-Ville : double vitrage, chatière, miroirs de placard, crédences et plateaux en verre sur mesure. Devis gratuit.',
    h1: 'Vitrier miroitier à Orry-la-Ville (60560)',
    intro: [
      'Commune résidentielle entre la forêt de Chantilly et la vallée de la Thève, Orry-la-Ville compte surtout des maisons individuelles. La Miroiterie du Valois y intervient pour tous les travaux de verre de la maison.',
      'Double vitrage, chatière, miroirs et crédences sur mesure : devis gratuit, dépannage 7 j/7.',
    ],
    local: {
      titre: 'Des travaux de verre pour toute la maison',
      texte: 'Double vitrage cassé ou embué remplacé sans changer la fenêtre, chatière posée dans le vitrage, miroirs de portes de placard, crédences de cuisine : nous prenons les mesures chez vous et tout est fabriqué à vos dimensions.',
    },
    communes: ['Coye-la-Forêt', 'La Chapelle-en-Serval', 'Chantilly', 'Lamorlaye'],
    titreCommunes: 'Autour d’Orry-la-Ville',
    faq: [
      { q: 'Pouvez-vous poser une chatière dans un double vitrage ?', r: 'Oui, nous fabriquons un double vitrage percé et posons la chatière, sans perte d’isolation.' },
      { q: 'Faites-vous des miroirs pour des portes de placard ?', r: 'Oui, découpés sur mesure et posés chez vous.' },
    ],
  },
  {
    slug: 'creil',
    parent: 'oise',
    type: 'ville',
    nom: 'Creil',
    article: 'à Creil',
    code: '60100',
    bouton: 'Creil',
    titre: 'Vitrier à Creil (60100) : urgence 7j/7 | Miroiterie',
    description: 'Vitrier miroitier à Creil : bris de glace, vitrines, vitrages d’immeubles, vitre de poêle Neoceram. Dépannage 7j/7, devis gratuit.',
    h1: 'Vitrier à Creil (60100)',
    intro: [
      'Au bord de l’Oise, Creil et ses voisines Nogent-sur-Oise et Montataire forment la plus grande agglomération du sud de l’Oise, avec beaucoup d’immeubles et de commerces. La Miroiterie du Valois y intervient pour les bris de glace et tous les travaux de verre.',
      'Mise en sécurité après une casse ou une effraction, puis remplacement du vitrage : nous sommes joignables 24 h/24.',
    ],
    local: {
      titre: 'Immeubles, commerces et logements',
      texte: 'Pour les commerces, nous remplaçons les vitrines en verre feuilleté de sécurité. Pour les logements, nous changeons simple et double vitrage, et nous remplaçons aussi les vitres de poêles à bois en verre Neoceram.',
    },
    communes: ['Nogent-sur-Oise', 'Montataire', 'Saint-Maximin', 'Chantilly'],
    titreCommunes: 'Autour de Creil',
    chantiers: [
      { lieu: 'Creil', titre: 'Vitre de poêle en verre Neoceram', texte: 'Remplacement de la vitre d’un poêle par un verre Neoceram, qui résiste à la chaleur, découpé sur mesure.' },
    ],
    faq: [
      { q: 'Intervenez-vous pour une vitrine cassée à Creil ?', r: 'Oui : mise en sécurité, puis remplacement du vitrage de la vitrine.' },
      { q: 'Remplacez-vous les vitres de poêle ?', r: 'Oui, en verre Neoceram découpé aux mesures de votre appareil.' },
    ],
  },
];


/** Villes d'Île-de-France avec leur propre page (choix de Yann, 01/12/2026). Texte propre à chaque ville. */
export const villesIdf: Lieu[] = [
  {
    slug: 'paris',
    parent: 'ile-de-france',
    type: 'ville',
    nom: 'Paris',
    article: 'à Paris',
    code: '75',
    bouton: 'Paris',
    titre: 'Vitrier à Paris : urgence 7j/7 | Miroiterie du Valois',
    description: 'Vitrier miroitier à Paris : bris de glace, vitrines de commerces, double vitrage, miroirs sur mesure, crédences. Joignable 24h/24, devis gratuit.',
    h1: 'Vitrier miroitier à Paris',
    intro: [
      'Appartements haussmanniens, immeubles anciens, boutiques et restaurants : à Paris, le verre est partout et les besoins sont variés. La Miroiterie du Valois intervient dans tous les arrondissements.',
      'Vitre cassée, vitrine de commerce vandalisée, double vitrage embué, miroir de porte ou de salle de bain, crédence : un seul artisan, joignable 24 h/24.',
    ],
    local: {
      titre: 'Immeubles anciens, commerces et syndics',
      texte: 'Dans les immeubles parisiens, nous intervenons pour les particuliers (fenêtres anciennes, miroirs, crédences), pour les commerçants (vitrines, portes vitrées) et pour les syndics (portes d’immeuble, verrières et parties communes).',
    },
    communes: ['Boulogne-Billancourt', 'Vincennes', 'Saint-Denis', 'Issy-les-Moulineaux'],
    titreCommunes: 'Autour de Paris',
    chantiers: [
      { lieu: 'Paris 12e', titre: 'Remplacement d’un verre imprimé 77', texte: 'Vitre en verre imprimé 77 remplacée à l’identique : la pièce garde sa lumière et son intimité.', photo: 'paris-12-imprime', alt: 'Avant et après : verre imprimé fissuré remplacé à Paris 12e' },
      { lieu: 'Paris 12e', titre: 'Verre clair 4 mm posé au mastic', texte: 'Vitre cassée remplacée par un verre clair de 4 mm, posé au mastic sur une menuiserie en bois.', photo: 'paris-12-fenetre', alt: 'Avant et après : grande vitre cassée remplacée sur une menuiserie en bois à Paris 12e' },
      { lieu: 'Paris 17e', titre: 'Carreau de porte remplacé', texte: 'Carreau cassé d’une porte en bois remplacé par un verre de 4 mm.' },
      { lieu: 'Paris 20e', titre: 'Double vitrage avec chatière', texte: 'Double vitrage fabriqué sur mesure avec une chatière intégrée : le chat entre et sort, l’isolation est conservée.', photo: 'paris-20-chatiere', alt: 'Avant et après : chatière intégrée dans le double vitrage d’une porte-fenêtre à Paris 20e' },
      { lieu: 'Issy-les-Moulineaux', titre: 'Miroir sur mesure', texte: 'Miroir découpé sur mesure, percé pour laisser passer la poignée et la serrure.' },
    ],
    faq: [
      { q: 'Intervenez-vous dans tous les arrondissements de Paris ?', r: 'Oui, nous intervenons dans tout Paris. Indiquez votre arrondissement lors de votre appel ou dans le formulaire de devis.' },
      { q: 'Pouvez-vous intervenir pour une vitrine de boutique à Paris ?', r: 'Oui : mise en sécurité après un bris ou un acte de vandalisme, puis remplacement du vitrage de la vitrine.' },
    ],
  },
  {
    slug: 'boulogne-billancourt',
    parent: 'ile-de-france',
    type: 'ville',
    nom: 'Boulogne-Billancourt',
    article: 'à Boulogne-Billancourt',
    code: '92100',
    bouton: 'Boulogne-Billancourt',
    titre: 'Vitrier à Boulogne-Billancourt (92100) | Miroiterie',
    description: 'Vitrier miroitier à Boulogne-Billancourt : double vitrage, miroirs sur mesure, crédences, vitrines, bris de glace 7j/7. Devis gratuit.',
    h1: 'Vitrier miroitier à Boulogne-Billancourt (92100)',
    intro: [
      'Ville la plus peuplée des Hauts-de-Seine, entre la Seine et le bois de Boulogne, Boulogne-Billancourt compte de nombreux appartements, immeubles de bureaux et commerces. La Miroiterie du Valois y intervient pour tous vos travaux de verre.',
      'Remplacement de vitrage, miroirs et crédences sur mesure, vitrines, dépannage d’urgence : nous nous déplaçons dans tous les quartiers.',
    ],
    local: {
      titre: 'Appartements, bureaux et commerces',
      texte: 'À Boulogne-Billancourt, beaucoup de demandes concernent des appartements : remplacement d’un double vitrage, miroir de dressing ou de salle de bain, crédence de cuisine. Pour les bureaux et commerces, nous remplaçons portes vitrées et vitrines.',
    },
    communes: ['Issy-les-Moulineaux', 'Paris'],
    titreCommunes: 'Autour de Boulogne-Billancourt',
    faq: [
      { q: 'Posez-vous des miroirs sur mesure en appartement ?', r: 'Oui : prise de mesures, découpe et pose de miroirs pour salle de bain, entrée ou dressing.' },
      { q: 'Intervenez-vous pour les bureaux à Boulogne-Billancourt ?', r: 'Oui, pour le remplacement de portes vitrées, cloisons et vitrages de locaux professionnels.' },
    ],
  },
  {
    slug: 'vincennes',
    parent: 'ile-de-france',
    type: 'ville',
    nom: 'Vincennes',
    article: 'à Vincennes',
    code: '94300',
    bouton: 'Vincennes',
    titre: 'Vitrier à Vincennes (94300) : urgence 7j/7 | Miroiterie',
    description: 'Vitrier miroitier à Vincennes : fenêtres anciennes, double vitrage, miroirs, crédences, vitrines, bris de glace 7j/7. Devis gratuit.',
    h1: 'Vitrier miroitier à Vincennes (94300)',
    intro: [
      'Aux portes de Paris, entre son château et son bois, Vincennes est une ville résidentielle aux nombreux immeubles anciens et commerces de centre-ville. La Miroiterie du Valois y intervient pour la vitrerie et la miroiterie.',
      'Vitre cassée, double vitrage, miroir ou crédence sur mesure, vitrine de commerce : devis gratuit et dépannage d’urgence 7 j/7.',
    ],
    local: {
      titre: 'Immeubles anciens et commerces de centre-ville',
      texte: 'Dans les immeubles anciens de Vincennes, nous remplaçons les vitrages en respectant les menuiseries d’origine, y compris en verre antique sur mastic. Pour les commerces, nous intervenons sur les vitrines et portes vitrées.',
    },
    communes: ['Saint-Mandé', 'Montreuil', 'Fontenay-sous-Bois', 'Paris'],
    titreCommunes: 'Autour de Vincennes',
    chantiers: [
      { lieu: 'Montreuil', titre: 'Vitre de porte remplacée', texte: 'Vitre cassée d’une porte remplacée par un verre clair de 4 mm.', photo: 'montreuil-porte', alt: 'Avant et après : vitre cassée d’une porte remplacée par un verre clair à Montreuil' },
    ],
    faq: [
      { q: 'Pouvez-vous conserver mes fenêtres anciennes à Vincennes ?', r: 'Oui, si la menuiserie est saine : nous remplaçons seulement le verre, y compris en verre antique sur mastic.' },
      { q: 'Intervenez-vous à Saint-Mandé et Fontenay-sous-Bois ?', r: 'Oui, ainsi que dans tout le Val-de-Marne et à Paris.' },
    ],
  },
  {
    slug: 'saint-maur-des-fosses',
    parent: 'ile-de-france',
    type: 'ville',
    nom: 'Saint-Maur-des-Fossés',
    article: 'à Saint-Maur-des-Fossés',
    code: '94',
    bouton: 'Saint-Maur-des-Fossés',
    titre: 'Vitrier à Saint-Maur-des-Fossés (94) | Miroiterie',
    description: 'Vitrier miroitier à Saint-Maur-des-Fossés : double vitrage, chatière, pare-douche, miroirs, volets roulants, bris de glace 7j/7. Devis gratuit.',
    h1: 'Vitrier miroitier à Saint-Maur-des-Fossés',
    intro: [
      'Nichée dans une boucle de la Marne, Saint-Maur-des-Fossés est une ville très résidentielle, faite de maisons et de pavillons autant que d’immeubles. La Miroiterie du Valois y intervient dans tous les quartiers.',
      'Double vitrage, chatière sur baie vitrée, pare-douche, miroirs, menuiseries et volets roulants : un seul artisan pour la maison.',
    ],
    local: {
      titre: 'Maisons et pavillons des bords de Marne',
      texte: 'Dans les maisons de Saint-Maur, les demandes portent souvent sur la rénovation : remplacement de doubles vitrages, chatière sur porte-fenêtre ou baie vitrée, pare-douche sur mesure, volets roulants à réparer ou à motoriser.',
    },
    communes: ['Joinville-le-Pont', 'Créteil', 'Champigny-sur-Marne', 'Bonneuil-sur-Marne'],
    titreCommunes: 'Autour de Saint-Maur-des-Fossés',
    faq: [
      { q: 'Posez-vous des chatières sur baie vitrée à Saint-Maur ?', r: 'Oui : nous fournissons un double vitrage neuf percé à la bonne dimension, puis posons le vitrage et la chatière.' },
      { q: 'Réparez-vous les volets roulants ?', r: 'Oui, nous installons, réglons et dépannons les volets roulants manuels, électriques et solaires.' },
    ],
  },
  {
    slug: 'le-raincy',
    parent: 'ile-de-france',
    type: 'ville',
    nom: 'Le Raincy',
    article: 'au Raincy',
    code: '93340',
    bouton: 'Le Raincy',
    titre: 'Vitrier au Raincy (93340) : urgence 7j/7 | Miroiterie',
    description: 'Vitrier miroitier au Raincy et alentours (Villemomble, Gagny, Livry-Gargan) : vitrage, miroirs, crédences, bris de glace 7j/7. Devis gratuit.',
    h1: 'Vitrier miroitier au Raincy (93340)',
    intro: [
      'Petite ville résidentielle de Seine-Saint-Denis, connue pour son église Notre-Dame et ses célèbres vitraux, Le Raincy compte de belles maisons et des immeubles de caractère. La Miroiterie du Valois y intervient pour tous vos travaux de verre.',
      'Vitrage, miroirs, crédences, pare-douches, dépannage d’urgence : nous intervenons au Raincy et dans les communes voisines.',
    ],
    local: {
      titre: 'Maisons de caractère et rénovation',
      texte: 'Au Raincy, beaucoup de maisons anciennes conservent leurs menuiseries d’origine : nous y remplaçons les vitrages avec soin. Lors des rénovations, nous posons aussi crédences, miroirs et pare-douches sur mesure.',
    },
    communes: ['Villemomble', 'Gagny', 'Livry-Gargan', 'Clichy-sous-Bois'],
    titreCommunes: 'Autour du Raincy',
    chantiers: [
      { lieu: 'Le Raincy', titre: 'Verre clair sur fenêtre en bois', texte: 'Remplacement d’un verre clair de 4 mm sur une fenêtre en bois.', photo: 'le-raincy-vitre', alt: 'Avant et après : vitre cassée remplacée sur une fenêtre en bois au Raincy' },
    ],
    faq: [
      { q: 'Intervenez-vous sur des maisons anciennes au Raincy ?', r: 'Oui, nous remplaçons les vitrages des menuiseries anciennes, y compris en verre antique sur mastic.' },
      { q: 'Vous déplacez-vous à Villemomble et Gagny ?', r: 'Oui, ainsi que dans toute la Seine-Saint-Denis.' },
    ],
  },
  {
    slug: 'enghien-les-bains',
    parent: 'ile-de-france',
    type: 'ville',
    nom: 'Enghien-les-Bains',
    article: 'à Enghien-les-Bains',
    code: '95880',
    bouton: 'Enghien-les-Bains',
    titre: 'Vitrier à Enghien-les-Bains (95880) | Miroiterie du Valois',
    description: 'Vitrier miroitier à Enghien-les-Bains et alentours (Deuil-la-Barre, Montmorency) : vitrage, miroirs, vitrines, bris de glace 7j/7. Devis gratuit.',
    h1: 'Vitrier miroitier à Enghien-les-Bains (95880)',
    intro: [
      'Ville thermale du Val-d’Oise, au bord de son lac, Enghien-les-Bains mêle villas anciennes, immeubles et commerces animés. La Miroiterie du Valois y intervient pour la vitrerie, la miroiterie et le dépannage d’urgence.',
      'Remplacement de vitrage, miroirs et crédences sur mesure, vitrines de commerces : devis gratuit, joignable 24 h/24.',
    ],
    local: {
      titre: 'Villas, immeubles et commerces du centre',
      texte: 'Entre les villas anciennes des bords du lac et les commerces du centre-ville, nous adaptons chaque intervention : verre antique sur mastic pour les menuiseries d’époque, double vitrage pour l’isolation, verre feuilleté pour les vitrines.',
    },
    communes: ['Deuil-la-Barre', 'Montmorency', 'Saint-Gratien', 'Soisy-sous-Montmorency', 'Argenteuil'],
    titreCommunes: 'Autour d’Enghien-les-Bains',
    faq: [
      { q: 'Intervenez-vous pour les commerces d’Enghien-les-Bains ?', r: 'Oui, pour les vitrines et portes vitrées, y compris en urgence après un bris ou un acte de vandalisme.' },
      { q: 'Vous déplacez-vous à Deuil-la-Barre et Montmorency ?', r: 'Oui, ainsi que dans tout le Val-d’Oise.' },
    ],
  },
  {
    slug: 'deuil-la-barre',
    parent: 'ile-de-france',
    type: 'ville',
    nom: 'Deuil-la-Barre',
    article: 'à Deuil-la-Barre',
    code: '95170',
    bouton: 'Deuil-la-Barre',
    titre: 'Vitrier à Deuil-la-Barre (95170) | Miroiterie du Valois',
    description: 'Vitrier miroitier à Deuil-la-Barre : vitre cassée, double vitrage, miroirs et crédences sur mesure, dépannage 7j/7. Devis gratuit.',
    h1: 'Vitrier miroitier à Deuil-la-Barre (95170)',
    intro: [
      'Entre la vallée de Montmorency et le lac d’Enghien, Deuil-la-Barre mêle immeubles du centre, quartiers pavillonnaires et commerces. La Miroiterie du Valois y intervient pour les particuliers, les commerçants et les copropriétés.',
      'Vitre cassée en pleine nuit ou un dimanche : nous sommes joignables 24 h/24, avec mise en sécurité puis remplacement du simple ou du double vitrage à l’identique.',
    ],
    local: {
      titre: 'Pavillons, immeubles et copropriétés',
      texte: 'Dans les pavillons comme dans les immeubles, nous remplaçons le vitrage seul, sans toucher à la menuiserie. Pour vos projets, nous posons aussi miroirs sur mesure, crédences en verre, pare-douches et chatières sur double vitrage.',
    },
    communes: ['Enghien-les-Bains', 'Montmorency', 'Saint-Gratien', 'Soisy-sous-Montmorency', 'Argenteuil'],
    titreCommunes: 'Autour de Deuil-la-Barre',
    chantiers: [
      { lieu: 'Deuil-la-Barre', titre: 'Verre 4 mm sur une porte en bois', texte: 'Pose d’un verre de 4 mm sur une porte en bois.' },
    ],
    faq: [
      { q: 'Vous déplacez-vous à domicile à Deuil-la-Barre ?', r: 'Oui : nous venons prendre les mesures chez vous, puis nous revenons pour la pose. Le devis est gratuit.' },
      { q: 'Pouvez-vous remplacer seulement la vitre d’une fenêtre ?', r: 'Oui, nous changeons le vitrage seul, en simple ou en double vitrage, sans remplacer votre fenêtre.' },
    ],
  },
  {
    slug: 'pontoise',
    parent: 'ile-de-france',
    type: 'ville',
    nom: 'Pontoise',
    article: 'à Pontoise',
    code: '95000',
    bouton: 'Pontoise',
    titre: 'Vitrier à Pontoise (95000) : double vitrage | Miroiterie',
    description: 'Vitrier miroitier à Pontoise : double vitrage, vitres anciennes au mastic, miroirs sur mesure, bris de glace 7j/7. Devis gratuit.',
    h1: 'Vitrier miroitier à Pontoise (95000)',
    intro: [
      'Ville d’art et d’histoire perchée au-dessus de l’Oise, Pontoise compte un centre ancien aux maisons de pierre et de nombreux quartiers résidentiels. La Miroiterie du Valois y intervient pour tous les travaux de verre.',
      'Double vitrage, vitre cassée, miroir ou crédence sur mesure : devis gratuit, dépannage 7 j/7.',
    ],
    local: {
      titre: 'Maisons anciennes du centre et quartiers récents',
      texte: 'Dans le centre historique, nous remplaçons les vitres des menuiseries en bois à l’identique, au mastic. Dans les logements plus récents, nous changeons le double vitrage cassé ou embué sans changer la fenêtre.',
    },
    communes: ['Cergy', 'Saint-Ouen-l’Aumône', 'Osny', 'Éragny'],
    titreCommunes: 'Autour de Pontoise',
    chantiers: [
      { lieu: 'Pontoise', titre: 'Double vitrage en partie basse', texte: 'Pose d’un double vitrage en partie basse pour une meilleure isolation thermique et phonique.', photo: 'pontoise-fenetre', alt: 'Avant et après : vitrage cassé remplacé sur une fenêtre à Pontoise' },
    ],
    faq: [
      { q: 'Pouvez-vous poser un double vitrage sur une partie seulement de la fenêtre ?', r: 'Oui, comme récemment à Pontoise : nous fabriquons le double vitrage aux mesures de la partie à remplacer.' },
      { q: 'Intervenez-vous à Cergy et Saint-Ouen-l’Aumône ?', r: 'Oui, ainsi que dans tout le Val-d’Oise.' },
    ],
  },
  {
    slug: 'sartrouville',
    parent: 'ile-de-france',
    type: 'ville',
    nom: 'Sartrouville',
    article: 'à Sartrouville',
    code: '78500',
    bouton: 'Sartrouville',
    titre: 'Vitrier à Sartrouville (78500) | Miroiterie du Valois',
    description: 'Vitrier miroitier à Sartrouville : vitrages de copropriété, verres décoratifs, double vitrage, miroirs sur mesure. Urgence 7j/7, devis gratuit.',
    h1: 'Vitrier miroitier à Sartrouville (78500)',
    intro: [
      'Dans une boucle de la Seine, Sartrouville est l’une des villes les plus peuplées des Yvelines, avec beaucoup de résidences et de copropriétés. La Miroiterie du Valois y intervient pour les syndics comme pour les particuliers.',
      'Vitrages des parties communes, verres décoratifs, double vitrage, miroirs sur mesure : un seul artisan, joignable 24 h/24.',
    ],
    local: {
      titre: 'Copropriétés et parties communes',
      texte: 'Portes de hall, impostes et vitrages des cages d’escalier : nous remplaçons les verres des parties communes, y compris les verres décoratifs comme le verre cathédrale, pour garder l’aspect d’origine de l’immeuble.',
    },
    communes: ['Maisons-Laffitte', 'Houilles', 'Montesson', 'Le Mesnil-le-Roi'],
    titreCommunes: 'Autour de Sartrouville',
    chantiers: [
      { lieu: 'Sartrouville', titre: 'Verre cathédrale en copropriété', texte: 'Pose d’un verre cathédrale dans les parties communes d’une copropriété : un vitrage décoratif qui laisse passer la lumière.' },
      { lieu: 'Maisons-Laffitte', titre: 'Verre 4 mm au mastic', texte: 'Remplacement d’un verre de 4 mm sur une menuiserie en bois, avec une finition traditionnelle au mastic.', photo: 'maisons-laffitte-porte', alt: 'Avant et après : vitre cassée d’une porte à petits carreaux remplacée à Maisons-Laffitte' },
    ],
    faq: [
      { q: 'Travaillez-vous pour les syndics de copropriété ?', r: 'Oui, nous intervenons dans les parties communes : portes de hall, impostes, vitrages de cage d’escalier.' },
      { q: 'Pouvez-vous retrouver un verre décoratif ancien ?', r: 'Oui, nous posons des verres cathédrale, imprimés ou antiques pour remplacer un verre d’origine.' },
    ],
  },
  {
    slug: 'issy-les-moulineaux',
    parent: 'ile-de-france',
    type: 'ville',
    nom: 'Issy-les-Moulineaux',
    article: 'à Issy-les-Moulineaux',
    code: '92130',
    bouton: 'Issy-les-Moulineaux',
    titre: 'Vitrier à Issy-les-Moulineaux (92130) | Miroiterie',
    description: 'Vitrier miroitier à Issy-les-Moulineaux : miroirs sur mesure, double vitrage, chatières, crédences, bris de glace 7j/7. Devis gratuit.',
    h1: 'Vitrier miroitier à Issy-les-Moulineaux (92130)',
    intro: [
      'Aux portes de Paris, entre la Seine et les coteaux, Issy-les-Moulineaux réunit appartements, immeubles de bureaux et maisons de ville. La Miroiterie du Valois y intervient régulièrement.',
      'Miroirs sur mesure, double vitrage, chatière, crédence : nous fabriquons et posons à vos mesures. Dépannage 7 j/7.',
    ],
    local: {
      titre: 'Miroirs et vitrages sur mesure',
      texte: 'Dans les appartements, la place compte : un miroir découpé sur mesure agrandit une entrée ou habille une porte, avec les perçages nécessaires pour la poignée et la serrure. Nous adaptons aussi les vitrages : double vitrage, verre feuilleté, chatière.',
    },
    communes: ['Paris', 'Boulogne-Billancourt', 'Vanves', 'Meudon', 'Châtillon'],
    titreCommunes: 'Autour d’Issy-les-Moulineaux',
    chantiers: [
      { lieu: 'Issy-les-Moulineaux', titre: 'Miroir sur mesure', texte: 'Miroir découpé sur mesure, percé pour laisser passer la poignée et la serrure.' },
      { lieu: 'Châtillon', titre: 'Chatière sur double vitrage', texte: 'Perçage sur mesure du double vitrage et pose d’une chatière, pour le confort de l’animal.', photo: 'chatillon-chatiere', alt: 'Avant et après : chatière posée dans un double vitrage à Châtillon' },
    ],
    faq: [
      { q: 'Pouvez-vous poser un miroir sur une porte ?', r: 'Oui : nous découpons le miroir aux dimensions de la porte et le perçons pour la poignée et la serrure.' },
      { q: 'Intervenez-vous aussi à Boulogne-Billancourt et Vanves ?', r: 'Oui, ainsi que dans tout Paris et les Hauts-de-Seine.' },
    ],
  },
];

export const villesAisne: Lieu[] = [
  {
    slug: 'soissons',
    parent: 'aisne',
    type: 'ville',
    nom: 'Soissons',
    article: 'à Soissons',
    code: '02200',
    bouton: 'Soissons',
    titre: 'Vitrier à Soissons (02200) | Miroiterie du Valois',
    description: 'Vitrier miroitier à Soissons : vitres au mastic, double vitrage, portes en verre trempé, miroirs sur mesure. Dépannage 7j/7, devis gratuit.',
    h1: 'Vitrier miroitier à Soissons (02200)',
    intro: [
      'Au bord de l’Aisne, Soissons garde un centre ancien autour de sa cathédrale, avec beaucoup d’immeubles et de maisons aux menuiseries en bois. La Miroiterie du Valois y intervient depuis Crépy-en-Valois.',
      'Vitre cassée, double vitrage, porte en verre trempé, miroir sur mesure : devis gratuit, dépannage 7 j/7.',
    ],
    local: {
      titre: 'Centre ancien, commerces et professionnels',
      texte: 'Nous remplaçons à l’identique les vitres des menuiseries anciennes, au mastic, et posons des doubles vitrages sur mesure sans changer la fenêtre. Pour les commerces et les professionnels, nous intervenons aussi sur les portes et parois en verre trempé.',
    },
    communes: ['Villers-Cotterêts', 'Belleu', 'Crouy', 'Cuffies'],
    titreCommunes: 'Autour de Soissons',
    chantiers: [
      { lieu: 'Soissons', titre: 'Réglage d’une porte Sécurit', texte: 'Réglage d’une porte en verre trempé Sécurit, pour qu’elle s’ouvre et se ferme correctement.' },
    ],
    faq: [
      { q: 'Intervenez-vous à Soissons depuis Crépy-en-Valois ?', r: 'Oui, nous nous déplaçons à Soissons et dans les communes voisines.' },
      { q: 'Travaillez-vous sur les portes en verre trempé ?', r: 'Oui, sur les portes et parois en verre trempé Sécurit, pour les commerces comme pour les particuliers.' },
    ],
  },
  {
    slug: 'villers-cotterets',
    parent: 'aisne',
    type: 'ville',
    nom: 'Villers-Cotterêts',
    article: 'à Villers-Cotterêts',
    code: '02600',
    bouton: 'Villers-Cotterêts',
    titre: 'Vitrier à Villers-Cotterêts (02600) | Miroiterie',
    description: 'Vitrier à Villers-Cotterêts, voisin de Crépy-en-Valois : bris de glace 7j/7, double vitrage, chatière, vitre de poêle, miroirs. Devis gratuit.',
    h1: 'Vitrier miroitier à Villers-Cotterêts (02600)',
    intro: [
      'Villers-Cotterêts est la ville voisine de Crépy-en-Valois, où est installée la Miroiterie du Valois : c’est l’une des communes où nous arrivons le plus vite, en particulier pour un bris de glace.',
      'Vitre cassée, double vitrage, chatière, vitre de poêle, miroir sur mesure : devis gratuit, dépannage 7 j/7.',
    ],
    local: {
      titre: 'Entre la forêt de Retz et le château',
      texte: 'Autour du château et dans les maisons anciennes, nous remplaçons les vitres au mastic. Dans les pavillons plus récents, nous changeons le double vitrage cassé ou embué, posons des chatières dans le vitrage et remplaçons les vitres Neoceram de poêles et d’inserts.',
    },
    communes: ['Crépy-en-Valois', 'Soissons', 'La Ferté-Milon', 'Vivières'],
    titreCommunes: 'Autour de Villers-Cotterêts',
    faq: [
      { q: 'Êtes-vous loin de Villers-Cotterêts ?', r: 'Non, nous sommes installés à Crépy-en-Valois, la ville voisine.' },
      { q: 'Prenez-vous les mesures à domicile ?', r: 'Oui, pour les miroirs, crédences, parois de douche et vitrages, nous venons prendre les mesures chez vous.' },
    ],
  },
];

export const lieux: Lieu[] = [...departementsIdf, ...villesIdf, ...villesOise, ...villesAisne];
export const urlLieu = (l: Lieu) => `/zone-intervention/${l.parent}/${l.slug}/`;
