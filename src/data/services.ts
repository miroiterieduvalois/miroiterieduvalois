/**
 * Contenu des pages services.
 * Règle : uniquement des prestations, matériaux et options confirmés par Yann
 * (flyer, fiche Google, maquette validée). Aucun prix, aucun délai chiffré
 * autre que ceux de src/config/site.ts.
 */

export interface QuestionReponse {
  q: string;
  r: string;
}

export type CategorieId = 'vitrerie' | 'miroiterie' | 'menuiserie';

export interface Service {
  slug: string;
  nom: string;
  /** Nom court pour les cartes et le menu */
  court: string;
  /** <title> ≤ 60 caractères */
  titre: string;
  /** meta description ≤ 155 caractères */
  description: string;
  h1: string;
  resume: string;
  icone: 'urgence' | 'vitrage' | 'vitrine' | 'miroir' | 'credence' | 'marquise' | 'chatiere' | 'douche' | 'fenetre' | 'verre';
  urgence?: boolean;
  /** Catégorie d'affichage (3 blocs : Vitrerie, Miroiterie, Menuiserie et volets roulants) */
  categorie: CategorieId;
  /** Service mis en avant (bloc « À la une » sur l'accueil et la page Services) */
  focus?: boolean;
  /** Contenu éditorial supplémentaire (pages travaillées pour le SEO) */
  sections?: { titre: string; texte: string[] }[];
  intro: string[];
  inclus: string[];
  quandAppeler: string[];
  deroule: string[];
  options?: { titre: string; texte: string }[];
  pourQui?: string;
  faq: QuestionReponse[];
}

export const services: Service[] = [
  {
    slug: 'depannage-urgence',
    nom: 'Dépannage vitrerie d’urgence 24h/24, 7j/7',
    court: 'Dépannage d’urgence',
    titre: 'Vitrier d’urgence 24h/24, 7j/7 : Oise et Île-de-France',
    description:
      'Vitrier d’urgence joignable 24h/24, 7j/7 : vitre cassée, effraction, vitrine vandalisée. Mise en sécurité et remplacement, Oise et Île-de-France.',
    h1: 'Vitrier d’urgence 24h/24 dans l’Oise et en Île-de-France',
    resume: 'Vitre cassée, effraction, vitrine vandalisée : mise en sécurité 7j/7, joignable 24h/24.',
    icone: 'urgence',
    categorie: 'vitrerie',
    focus: true,
    urgence: true,
    intro: [
      'Une fenêtre brisée en pleine nuit, une vitrine vandalisée un dimanche, une porte vitrée cassée après une effraction : ces situations ne peuvent pas attendre le lundi matin. Le logement ou le commerce reste ouvert, et les éclats sont dangereux.',
      'La Miroiterie du Valois est joignable 24 h/24 et assure le dépannage d’urgence 7 jours sur 7 dans l’Oise et en Île-de-France : mise en sécurité de l’ouverture, puis remplacement du vitrage.',
    ],
    inclus: [
      'Un interlocuteur joignable 24 h/24 au téléphone, qui évalue la situation avec vous.',
      'La mise en sécurité : retrait des éclats, pose provisoire pour refermer l’ouverture si le vitrage définitif doit être fabriqué sur mesure.',
      'Le remplacement du vitrage : fenêtre, porte vitrée, baie vitrée, vitrine, simple ou double vitrage, verre feuilleté ou trempé.',
      'Le nettoyage du chantier et l’évacuation du verre cassé.',
    ],
    quandAppeler: [
      'Après un cambriolage ou une tentative d’effraction.',
      'Après un acte de vandalisme sur une vitrine, une porte d’immeuble ou une fenêtre.',
      'Après un coup de vent, une chute d’objet ou un accident qui a brisé une vitre.',
      'Quand un vitrage fêlé menace de céder.',
    ],
    deroule: [
      'Vous appelez : nous évaluons l’urgence avec vous, une photo aide beaucoup.',
      'Nous vous indiquons quand nous pouvons intervenir et vous recevez un devis gratuit.',
      'Nous mettons l’ouverture en sécurité, puis nous remplaçons le vitrage.',
      'Le solde est réglé à la fin de l’intervention.',
    ],
    sections: [
      {
        titre: 'Particuliers : sécuriser votre logement',
        texte: [
          'Une vitre cassée laisse entrer le froid, la pluie et parfois les intrus. Notre priorité est de refermer l’ouverture rapidement, puis de poser un vitrage définitif adapté : double vitrage pour garder l’isolation, verre feuilleté pour les vitrages exposés.',
        ],
      },
      {
        titre: 'Commerçants et syndics : rouvrir au plus vite',
        texte: [
          'Pour une vitrine de magasin ou une porte d’immeuble, chaque heure compte. Nous sécurisons la devanture ou l’entrée, puis nous remplaçons le vitrage, avec une facture détaillée à transmettre à votre assurance.',
        ],
      },
    ],
    faq: [
      {
        q: 'Êtes-vous joignables la nuit et le week-end ?',
        r: 'Oui. Nous sommes joignables 24 h/24, et le dépannage d’urgence est assuré 7 jours sur 7, week-ends et jours fériés compris.',
      },
      {
        q: 'Combien coûte un dépannage d’urgence ?',
        r: 'Le prix dépend du vitrage, de ses dimensions et de l’intervention nécessaire. Vous recevez un devis gratuit avant les travaux.',
      },
      {
        q: 'Que se passe-t-il si le vitrage doit être fabriqué sur mesure ?',
        r: 'Nous mettons d’abord l’ouverture en sécurité avec une pose provisoire, puis nous revenons poser le vitrage définitif dès qu’il est prêt.',
      },
      {
        q: 'Mon assurance peut-elle prendre en charge l’intervention ?',
        r: 'Cela dépend de votre contrat. Nous vous remettons un devis puis une facture détaillés à transmettre à votre assureur.',
      },
    ],
  },
  {
    slug: 'bris-de-glace',
    nom: 'Bris de glace : remplacement de vitre cassée',
    court: 'Bris de glace',
    titre: 'Bris de glace : remplacement de vitre cassée, Oise et IDF',
    description:
      'Vitre cassée, effraction, vandalisme : mise en sécurité et remplacement du vitrage 7j/7 dans l’Oise et en Île-de-France. Devis gratuit.',
    h1: 'Bris de glace dans l’Oise et en Île-de-France',
    resume: 'Vitre cassée, effraction ou vandalisme : mise en sécurité puis remplacement, 7 j/7.',
    icone: 'urgence',
    categorie: 'vitrerie',
    urgence: true,
    intro: [
      'Une vitre brisée ne peut pas attendre. Le logement ou le commerce n’est plus fermé, le froid et la pluie entrent, et les éclats représentent un danger pour toute la maison.',
      'La Miroiterie du Valois intervient en urgence, 7 jours sur 7, pour sécuriser l’ouverture puis remplacer le vitrage cassé : fenêtre, porte vitrée, baie vitrée, vitrine ou porte d’entrée.',
    ],
    inclus: [
      'La mise en sécurité de l’ouverture : retrait des éclats et pose provisoire si le vitrage définitif doit être fabriqué sur mesure.',
      'La prise de mesures exacte du vitrage à remplacer.',
      'Le remplacement par un vitrage adapté : simple, feuilleté, trempé ou double vitrage, toutes dimensions.',
      'Le nettoyage du chantier et l’évacuation des débris de verre.',
    ],
    quandAppeler: [
      'Après un cambriolage ou une tentative d’effraction.',
      'Après un acte de vandalisme sur une vitrine ou une porte d’immeuble.',
      'Après un choc, une chute d’objet ou un coup de vent qui a fissuré ou cassé une vitre.',
      'Lorsqu’un vitrage fêlé menace de céder.',
    ],
    deroule: [
      'Vous nous appelez et décrivez la situation (une photo aide beaucoup).',
      'Vous recevez un devis gratuit.',
      'Après validation du devis et versement de l’acompte, nous intervenons pour mettre en sécurité puis remplacer le vitrage.',
      'Le solde est réglé à la fin de l’intervention, avant le départ du chantier.',
    ],
    options: [
      { titre: 'Verre feuilleté', texte: 'Il reste en place en cas de choc : recommandé pour les vitrines, portes et rez-de-chaussée.' },
      { titre: 'Verre trempé', texte: 'Plus résistant, il se fragmente en petits morceaux non coupants s’il casse.' },
      { titre: 'Double vitrage', texte: 'Remplacement à l’identique pour conserver l’isolation thermique et phonique.' },
    ],
    faq: [
      {
        q: 'Intervenez-vous le week-end et les jours fériés ?',
        r: 'Oui. Le dépannage d’urgence est assuré 7 jours sur 7, et vous pouvez nous joindre 24 h/24.',
      },
      {
        q: 'Que faire en attendant votre arrivée ?',
        r: 'Éloignez les enfants et les animaux, ne touchez pas aux éclats à mains nues et, si possible, prenez une photo de la vitre et de son cadre : elle nous aidera à préparer l’intervention.',
      },
      {
        q: 'Mon assurance peut-elle prendre en charge le remplacement ?',
        r: 'Cela dépend de votre contrat. Nous vous remettons un devis puis une facture détaillés, que vous pouvez transmettre à votre assureur. Renseignez-vous auprès de lui sur les conditions de prise en charge.',
      },
    ],
  },
  {
    slug: 'vitrine-de-magasin',
    nom: 'Vitrine de magasin',
    court: 'Vitrine de magasin',
    titre: 'Vitrine de magasin cassée : remplacement, Oise et IDF',
    description:
      'Vitrine brisée ou vandalisée : mise en sécurité et remplacement pour commerces, syndics et copropriétés dans l’Oise et en Île-de-France. 7j/7.',
    h1: 'Vitrine de magasin dans l’Oise et en Île-de-France',
    resume: 'Vitrines brisées ou vandalisées : sécurisation et remplacement pour les commerces.',
    icone: 'vitrine',
    categorie: 'vitrerie',
    urgence: true,
    pourQui: 'Commerçants, restaurateurs, syndics, gestionnaires et copropriétés.',
    intro: [
      'Pour un commerce, une vitrine cassée, c’est un local ouvert, une image dégradée et parfois une fermeture forcée. Il faut sécuriser vite, puis remplacer proprement.',
      'La Miroiterie du Valois intervient pour les commerçants, les syndics et les copropriétés : vitrines de magasin, portes d’entrée vitrées de boutique ou d’immeuble, après effraction, vandalisme ou accident.',
    ],
    inclus: [
      'La mise en sécurité après effraction ou vandalisme, avec pose provisoire si nécessaire.',
      'Le remplacement du vitrage de la vitrine ou de la porte, toutes dimensions.',
      'Le choix d’un verre adapté à un local recevant du public, comme le verre feuilleté.',
      'Le nettoyage du chantier pour une réouverture rapide.',
    ],
    quandAppeler: [
      'Votre vitrine a été brisée lors d’un cambriolage ou d’une tentative d’effraction.',
      'Un acte de vandalisme a fissuré ou étoilé le vitrage.',
      'Un véhicule ou un objet a heurté la devanture.',
      'Une porte d’entrée vitrée d’immeuble est cassée.',
    ],
    deroule: [
      'Appelez-nous : nous évaluons l’urgence par téléphone et sur photo.',
      'Vous recevez votre devis gratuit.',
      'Nous sécurisons la devanture, puis posons le vitrage définitif.',
      'Le solde est réglé à la fin de l’intervention, facture détaillée à l’appui.',
    ],
    faq: [
      {
        q: 'Intervenez-vous pour les syndics et les copropriétés ?',
        r: 'Oui. Nous intervenons pour les portes vitrées d’immeuble, les marquises et les parties communes, à la demande du syndic ou du gestionnaire.',
      },
      {
        q: 'Pouvez-vous sécuriser la vitrine le jour même ?',
        r: 'Le dépannage d’urgence est assuré 7 j/7. Appelez-nous dès le constat : nous vous indiquons au téléphone quand nous pouvons intervenir.',
      },
      {
        q: 'Quel verre choisir pour une vitrine ?',
        r: 'Le verre feuilleté est le plus courant pour les vitrines : en cas de choc, il reste en place. Nous vous conseillons selon la taille et l’exposition de votre devanture.',
      },
    ],
  },
  {
    slug: 'vitrage',
    nom: 'Remplacement de simple et double vitrage',
    court: 'Simple & double vitrage',
    titre: 'Remplacement double vitrage et vitre, Oise et Île-de-France',
    description:
      'Remplacement de vitre et de double vitrage, toutes dimensions : fenêtres, portes, baies vitrées. Vitrier dans l’Oise et en Île-de-France. Devis gratuit.',
    h1: 'Simple et double vitrage dans l’Oise et en Île-de-France',
    resume: 'Remplacement et pose de vitres et de doubles vitrages, toutes dimensions.',
    icone: 'vitrage',
    categorie: 'vitrerie',
    intro: [
      'Un double vitrage embué, une vitre fêlée ou un vieux simple vitrage qui laisse passer le froid : changer le verre suffit souvent, sans remplacer toute la fenêtre.',
      'La Miroiterie du Valois remplace et installe les vitrages de vos fenêtres, portes, baies vitrées, vérandas et cloisons vitrées, en conservant vos menuiseries quand elles sont en bon état.',
    ],
    inclus: [
      'Le diagnostic du vitrage et de la menuiserie existante.',
      'La prise de mesures précise sur place.',
      'La fourniture d’un vitrage sur mesure, toutes dimensions.',
      'La dépose de l’ancien verre, la pose du nouveau et les joints.',
      'Le nettoyage et l’évacuation de l’ancien vitrage.',
    ],
    quandAppeler: [
      'De la buée ou de l’humidité apparaît entre les deux verres d’un double vitrage.',
      'Une vitre est fêlée, rayée ou cassée.',
      'Vous voulez remplacer un simple vitrage pour gagner en confort thermique et phonique.',
      'Vous rénovez une fenêtre ancienne en bois et souhaitez garder son caractère.',
    ],
    deroule: [
      'Vous nous envoyez une photo et les dimensions approximatives, ou vous nous appelez.',
      'Vous recevez votre devis gratuit.',
      'Nous prenons les cotes exactes et faisons fabriquer le vitrage sur mesure.',
      'Nous posons le vitrage ; le solde est réglé en fin d’intervention.',
    ],
    options: [
      { titre: 'Double vitrage', texte: 'Pour améliorer l’isolation thermique et phonique de votre logement.' },
      { titre: 'Verre feuilleté ou trempé', texte: 'Pour les portes, les vitrages bas et les zones exposées aux chocs.' },
      { titre: 'Verre antique ou cathédrale sur mastic', texte: 'Pour les menuiseries anciennes en bois, posé à l’ancienne sur mastic.' },
    ],
    faq: [
      {
        q: 'Peut-on changer uniquement le vitrage sans changer la fenêtre ?',
        r: 'Oui, dans la plupart des cas. Si la menuiserie est saine, nous remplaçons seulement le verre. Nous vous le confirmons au moment du devis.',
      },
      {
        q: 'Mon double vitrage a de la buée à l’intérieur, est-ce réparable ?',
        r: 'La buée entre les deux verres indique que le vitrage n’est plus étanche. La solution est de remplacer le double vitrage ; la menuiserie peut généralement être conservée.',
      },
      {
        q: 'Travaillez-vous sur des fenêtres anciennes en bois ?',
        r: 'Oui. Nous posons notamment du verre antique ou cathédrale sur mastic, adapté aux menuiseries anciennes.',
      },
    ],
  },
  {
    slug: 'miroirs-sur-mesure',
    nom: 'Miroirs sur mesure',
    court: 'Miroirs sur mesure',
    titre: 'Miroir sur mesure : découpe et pose, Oise et Île-de-France',
    description:
      'Miroirs sur mesure pour salle de bain, entrée, dressing, porte ou salle de sport : découpe, façonnage et pose dans l’Oise et en Île-de-France.',
    h1: 'Miroirs sur mesure dans l’Oise et en Île-de-France',
    resume: 'Découpe, façonnage et pose de miroirs à vos dimensions, du placard à la salle de sport.',
    icone: 'miroir',
    categorie: 'miroiterie',
    intro: [
      'Un miroir bien posé agrandit une pièce et apporte de la lumière. Encore faut-il qu’il soit coupé aux bonnes dimensions et fixé solidement.',
      'La Miroiterie du Valois prend les mesures, fait découper et façonner le miroir, puis le pose chez vous : salle de bain, entrée, dressing, porte de placard ou grand mur de salle de sport.',
    ],
    inclus: [
      'La prise de mesures sur place.',
      'La découpe et le façonnage du miroir à vos dimensions.',
      'La pose et la fixation adaptées au support.',
      'Le remplacement d’un miroir cassé ou abîmé.',
    ],
    quandAppeler: [
      'Vous voulez un miroir qui occupe exactement un pan de mur ou une niche.',
      'Le miroir d’une porte ou d’un placard est cassé.',
      'Vous équipez une salle de sport, un studio de danse ou un espace de coaching.',
      'Vous rénovez une salle de bain ou une entrée.',
    ],
    deroule: [
      'Vous nous décrivez votre projet avec une photo et des dimensions approximatives.',
      'Vous recevez votre devis gratuit.',
      'Nous prenons les cotes exactes et faisons réaliser le miroir sur mesure.',
      'Nous posons le miroir ; le solde est réglé en fin d’intervention.',
    ],
    options: [
      { titre: 'Salle de bain et entrée', texte: 'Miroirs muraux sur mesure, ajustés à l’espace disponible.' },
      { titre: 'Portes et dressings', texte: 'Pose ou remplacement de miroirs sur portes de placard et de dressing.' },
      { titre: 'Salles de sport et de danse', texte: 'Grands miroirs muraux pour salles de sport, studios de danse et de fitness.' },
    ],
    faq: [
      {
        q: 'Pouvez-vous remplacer le miroir d’une porte de placard ?',
        r: 'Oui, c’est une demande fréquente. Nous prenons les mesures et remplaçons le miroir cassé ou abîmé.',
      },
      {
        q: 'Posez-vous de grands miroirs pour salle de sport ?',
        r: 'Oui. Nous posons de grands miroirs muraux pour les salles de sport, les studios de danse et les espaces de fitness.',
      },
      {
        q: 'Faut-il fournir les dimensions exactes ?',
        r: 'Non. Des dimensions approximatives suffisent pour le devis ; nous prenons les cotes exactes sur place avant la fabrication.',
      },
    ],
  },
  {
    slug: 'credence-pare-douche',
    nom: 'Crédence et pare-douche sur mesure',
    court: 'Crédence & pare-douche',
    titre: 'Crédence en verre et pare-douche sur mesure, Oise et IDF',
    description:
      'Crédences en verre laqué ou miroir, pare-douches et parois vitrées sur mesure pour cuisine et salle de bain, dans l’Oise et en Île-de-France.',
    h1: 'Crédence et pare-douche dans l’Oise et en Île-de-France',
    resume: 'Crédences en verre laqué ou miroir, parois et pare-douches sur mesure.',
    icone: 'credence',
    categorie: 'miroiterie',
    intro: [
      'Dans la cuisine comme dans la salle de bain, le verre protège les murs, se nettoie d’un coup d’éponge et apporte de la lumière. Encore faut-il qu’il soit taillé exactement à vos dimensions.',
      'La Miroiterie du Valois réalise et pose des crédences sur mesure en verre laqué ou en miroir, ainsi que des pare-douches et parois vitrées sur mesure. Nous remplaçons aussi les portes et parois de douche cassées ou abîmées.',
    ],
    inclus: [
      'La prise de mesures, y compris l’emplacement des prises et interrupteurs pour une crédence.',
      'La fabrication de la crédence, du pare-douche ou de la paroi sur mesure.',
      'La pose, les finitions et l’étanchéité.',
      'Le remplacement d’une porte ou d’une paroi de douche cassée.',
    ],
    quandAppeler: [
      'Vous installez ou rénovez une cuisine ou une salle de bain.',
      'Vous voulez remplacer une crédence en faïence difficile à entretenir.',
      'Vous créez une douche à l’italienne aux dimensions non standard.',
      'Votre paroi ou porte de douche est cassée, fendue ou abîmée.',
    ],
    deroule: [
      'Vous nous envoyez une photo et les dimensions approximatives.',
      'Vous recevez votre devis gratuit.',
      'Nous prenons les cotes exactes, puis la pièce est fabriquée sur mesure.',
      'Nous la posons ; le solde est réglé en fin d’intervention.',
    ],
    options: [
      { titre: 'Crédence en verre laqué', texte: 'Une surface lisse et colorée, facile à entretenir.' },
      { titre: 'Crédence miroir', texte: 'Pour agrandir visuellement la pièce et refléter la lumière.' },
      { titre: 'Pare-douche et paroi', texte: 'Fabriqués à vos dimensions, pour une douche bien protégée.' },
    ],
    faq: [
      {
        q: 'Quels matériaux proposez-vous pour une crédence ?',
        r: 'Nous posons des crédences en verre laqué et en miroir, réalisées sur mesure, pour la cuisine comme pour la salle de bain.',
      },
      {
        q: 'Pouvez-vous remplacer uniquement la porte de douche ?',
        r: 'Oui. Nous remplaçons les portes et parois de douche cassées ou abîmées.',
      },
      {
        q: 'Quand faut-il vous appeler pendant une rénovation ?',
        r: 'Dès que le carrelage ou le plan de travail est posé : nous prenons alors les cotes exactes avant la fabrication.',
      },
    ],
  },
  {
    slug: 'marquise',
    nom: 'Remplacement et nettoyage de marquise',
    court: 'Marquise',
    titre: 'Marquise vitrée : remplacement et nettoyage, Oise et IDF',
    description:
      'Remplacement de vitrage et nettoyage de marquise vitrée au-dessus de votre porte d’entrée, dans l’Oise et en Île-de-France. Devis gratuit.',
    h1: 'Marquise vitrée dans l’Oise et en Île-de-France',
    resume: 'Remplacement du vitrage et nettoyage des marquises au-dessus des entrées.',
    icone: 'marquise',
    categorie: 'vitrerie',
    intro: [
      'La marquise protège votre porte d’entrée de la pluie et donne du cachet à la façade. Avec le temps, son vitrage se casse, se fend ou se couvre de mousse et de saleté.',
      'La Miroiterie du Valois remplace les vitrages abîmés et nettoie les marquises vitrées de maisons et d’immeubles, pour leur rendre leur fonction et leur aspect.',
    ],
    inclus: [
      'Le remplacement des vitrages cassés ou fendus de la marquise.',
      'Le nettoyage complet de la marquise.',
      'Un travail soigné en hauteur, adapté à la structure existante.',
    ],
    quandAppeler: [
      'Un vitrage de la marquise est cassé ou fendu.',
      'La marquise est encrassée, couverte de mousse ou de feuilles.',
      'Vous rénovez la façade ou l’entrée de votre maison ou de votre immeuble.',
    ],
    deroule: [
      'Vous nous envoyez une photo de la marquise.',
      'Vous recevez votre devis gratuit.',
      'Nous intervenons pour le remplacement et/ou le nettoyage.',
      'Le solde est réglé en fin d’intervention.',
    ],
    faq: [
      {
        q: 'Pouvez-vous remplacer un seul vitrage de la marquise ?',
        r: 'Oui. Nous remplaçons uniquement les vitrages abîmés lorsque la structure de la marquise est en bon état.',
      },
      {
        q: 'Proposez-vous seulement le nettoyage ?',
        r: 'Oui, le nettoyage de marquise fait partie de nos prestations, avec ou sans remplacement de vitrage.',
      },
      {
        q: 'Intervenez-vous sur les marquises d’immeuble ?',
        r: 'Oui, pour les particuliers comme pour les syndics et les copropriétés.',
      },
    ],
  },
  {
    slug: 'chatiere-double-vitrage',
    nom: 'Pose de chatière sur double vitrage',
    court: 'Chatière sur vitrage',
    titre: 'Chatière sur double vitrage et baie vitrée | Oise et IDF',
    description:
      'Pose de chatière sur double vitrage, baie vitrée ou porte-fenêtre : vitrage neuf percé sur mesure, sans perdre en isolation. Oise et Île-de-France.',
    h1: 'Chatière sur double vitrage dans l’Oise et en Île-de-France',
    resume: 'Fabrication d’un double vitrage percé et pose de la chatière, sans perdre en isolation.',
    icone: 'chatiere',
    categorie: 'vitrerie',
    focus: true,
    intro: [
      'Votre chat veut sortir quand il le souhaite, mais votre porte ou votre fenêtre est vitrée ? On ne perce pas un double vitrage existant : il faut un vitrage neuf, fabriqué avec l’ouverture prévue.',
      'La Miroiterie du Valois s’occupe de tout : fourniture d’un double vitrage neuf percé à la bonne dimension, puis pose du vitrage et de la chatière dans votre menuiserie.',
    ],
    inclus: [
      'La prise de mesures du vitrage et le choix de l’emplacement de la chatière.',
      'La fourniture d’un double vitrage neuf percé, toutes dimensions.',
      'La pose du vitrage et de la chatière.',
      'L’évacuation de l’ancien vitrage.',
    ],
    quandAppeler: [
      'Vous adoptez un chat et votre accès extérieur est une porte-fenêtre ou une baie vitrée.',
      'Vous voulez éviter de laisser une fenêtre entrouverte pour votre animal.',
      'Votre chatière actuelle est abîmée ou mal isolée.',
    ],
    deroule: [
      'Vous nous envoyez une photo de la porte ou de la fenêtre et le modèle de chatière, si vous l’avez déjà.',
      'Vous recevez votre devis gratuit.',
      'Nous prenons les cotes, puis le double vitrage percé est fabriqué sur mesure.',
      'Nous posons le vitrage et la chatière ; le solde est réglé en fin d’intervention.',
    ],
    sections: [
      {
        titre: 'Pourquoi un vitrage neuf pour poser une chatière ?',
        texte: [
          'Un double vitrage est composé de deux verres scellés autour d’une lame d’air ou de gaz isolant. Le percer sur place le détruirait : le verre se briserait et l’étanchéité serait perdue.',
          'La seule solution fiable est de fabriquer un double vitrage neuf, aux dimensions exactes de votre menuiserie, avec l’ouverture de la chatière prévue dès la fabrication. Le vitrage garde ainsi ses qualités d’isolation, et la chatière est posée proprement.',
        ],
      },
      {
        titre: 'Baie vitrée, porte-fenêtre ou fenêtre : où poser la chatière ?',
        texte: [
          'La chatière se pose sur la partie vitrée d’une porte-fenêtre, d’une baie vitrée (coulissante ou non) ou d’une fenêtre accessible à votre animal. Nous vérifions avec vous la menuiserie, la dimension du vitrage et l’accès extérieur avant le devis.',
          'L’emplacement est choisi avec vous : la chatière doit être à une hauteur confortable pour l’animal, en général à hauteur de son ventre, avec un passage dégagé de chaque côté.',
        ],
      },
      {
        titre: 'Quelle chatière choisir ?',
        texte: [
          'Il existe des chatières adaptées à la pose sur vitrage, de tailles différentes selon le gabarit de l’animal (chat ou petit chien), avec ou sans verrouillage et avec ou sans lecture de puce électronique. Dites-nous si vous avez déjà un modèle : le vitrage sera percé à ses dimensions.',
        ],
      },
    ],
    faq: [
      {
        q: 'Pouvez-vous percer mon double vitrage actuel ?',
        r: 'Non : un double vitrage existant ne peut pas être percé sans être détruit. Nous fournissons un double vitrage neuf, fabriqué avec l’ouverture pour la chatière.',
      },
      {
        q: 'Est-ce que je perds en isolation ?',
        r: 'Le vitrage reste un double vitrage. La chatière elle-même est la seule zone moins isolée ; son modèle compte aussi.',
      },
      {
        q: 'Peut-on poser une chatière sur une baie vitrée coulissante ?',
        r: 'Oui, sur la partie vitrée de la baie, avec un double vitrage neuf percé à la bonne dimension. Nous vérifions la menuiserie lors du devis.',
      },
      {
        q: 'Ma chatière convient-elle aussi à un petit chien ?',
        r: 'Oui, à condition de choisir un modèle adapté à son gabarit. Le vitrage est percé aux dimensions de la chatière retenue.',
      },
      {
        q: 'Sur quelles menuiseries posez-vous une chatière ?',
        r: 'Sur les portes, portes-fenêtres et fenêtres équipées de double vitrage, toutes dimensions. Nous le vérifions avec vous lors du devis.',
      },
    ],
  },
  {
    slug: 'menuiseries-volets-roulants',
    nom: 'Menuiseries et volets roulants',
    court: 'Menuiseries & volets roulants',
    titre: 'Menuiseries et volets roulants : pose, dépannage, Oise, IDF',
    description:
      'Menuiseries PVC, alu et bois (fenêtres, portes-fenêtres, portes) et volets roulants manuels, électriques ou solaires, dans l’Oise et en Île-de-France.',
    h1: 'Menuiseries et volets roulants dans l’Oise et en Île-de-France',
    resume: 'Fenêtres, portes-fenêtres et portes ; pose, réglage et dépannage de volets roulants.',
    icone: 'fenetre',
    categorie: 'menuiserie',
    intro: [
      'Une fenêtre qui ferme mal laisse passer l’air et le bruit ; un volet roulant bloqué empêche de fermer correctement la maison. Ces problèmes se règlent souvent vite, à condition d’intervenir au bon moment.',
      'La Miroiterie du Valois fournit et pose des menuiseries en PVC, aluminium et bois (fenêtres, portes-fenêtres, portes), règle et répare les menuiseries existantes, et installe ou dépanne les volets roulants manuels, électriques et solaires.',
    ],
    inclus: [
      'La fourniture et la pose de menuiseries en PVC, aluminium ou bois : fenêtres, portes-fenêtres et portes.',
      'Le réglage et la réparation de fenêtres qui ferment mal, sont bloquées ou laissent passer l’air.',
      'L’installation, le réglage et le dépannage de volets roulants manuels, électriques et solaires.',
    ],
    quandAppeler: [
      'Votre fenêtre frotte, ferme mal ou ne s’ouvre plus.',
      'Vous sentez de l’air passer autour d’une fenêtre fermée.',
      'Votre volet roulant est bloqué, descend de travers ou ne répond plus.',
      'Vous voulez remplacer d’anciennes fenêtres.',
    ],
    deroule: [
      'Vous nous décrivez le problème par téléphone ou avec une photo.',
      'Vous recevez votre devis gratuit.',
      'Nous intervenons pour le réglage, la réparation ou la pose.',
      'Le solde est réglé en fin d’intervention.',
    ],
    options: [
      { titre: 'PVC', texte: 'Économique et facile à entretenir.' },
      { titre: 'Aluminium', texte: 'Profilés fins, pour de grandes surfaces vitrées.' },
      { titre: 'Bois', texte: 'Pour le charme et l’harmonie avec une maison ancienne.' },
    ],
    faq: [
      {
        q: 'Faut-il toujours remplacer une fenêtre qui ferme mal ?',
        r: 'Pas forcément. Un réglage ou une réparation suffit souvent. Nous vous le disons lors du devis.',
      },
      {
        q: 'Dépannez-vous les volets roulants électriques ?',
        r: 'Oui, nous intervenons sur les volets roulants manuels, électriques et solaires : installation, réglage et dépannage.',
      },
      {
        q: 'Quelles menuiseries posez-vous ?',
        r: 'Nous posons des fenêtres, portes-fenêtres et portes en PVC, aluminium et bois.',
      },
    ],
  },
  {
    slug: 'verre-sur-mesure',
    nom: 'Verre sur mesure : plateaux, étagères, vitres d’insert',
    court: 'Verre sur mesure',
    titre: 'Verre sur mesure : plateau, étagère, insert, Oise et IDF',
    description:
      'Découpe de verre sur mesure : plateaux de table, dessus de meuble, étagères, vitres céramiques d’insert et de poêle. Oise et Île-de-France.',
    h1: 'Verre sur mesure dans l’Oise et en Île-de-France',
    resume: 'Plateaux de table, étagères, dessus de meuble et vitres d’insert à vos dimensions.',
    icone: 'verre',
    categorie: 'vitrerie',
    intro: [
      'Un plateau pour protéger une table, une étagère pour une niche de salle de bain, une vitre d’insert fêlée : tous ces besoins demandent un verre découpé exactement à la bonne dimension.',
      'La Miroiterie du Valois découpe et façonne le verre à vos dimensions, avec des bords polis, et remplace les vitres céramiques d’insert et de poêle.',
    ],
    inclus: [
      'La découpe et le façonnage du verre à vos dimensions.',
      'Les bords polis pour les plateaux et dessus de meuble.',
      'Les étagères en verre pour salle de bain, vitrine ou salon.',
      'Le remplacement des vitres céramiques d’insert et de poêle.',
    ],
    quandAppeler: [
      'Vous voulez protéger une table, un bureau ou un meuble.',
      'Vous cherchez des étagères en verre aux dimensions d’une niche.',
      'La vitre de votre insert ou de votre poêle est fêlée ou cassée.',
    ],
    deroule: [
      'Vous nous transmettez les dimensions et la forme souhaitée (une photo aide).',
      'Vous recevez votre devis gratuit.',
      'Le verre est découpé et façonné à vos dimensions.',
      'Nous livrons et posons ; le solde est réglé en fin d’intervention.',
    ],
    faq: [
      {
        q: 'Remplacez-vous la vitre d’un insert de cheminée ?',
        r: 'Oui. Nous remplaçons les vitres céramiques d’insert et de poêle, qui résistent à la chaleur.',
      },
      {
        q: 'Les bords du plateau sont-ils coupants ?',
        r: 'Non. Les plateaux de table et dessus de meuble sont livrés avec des bords polis.',
      },
      {
        q: 'Pouvez-vous découper du verre à une forme particulière ?',
        r: 'Indiquez-nous la forme et les dimensions souhaitées : nous vous confirmons la faisabilité dans le devis.',
      },
    ],
  },
];

export const servicesParSlug = Object.fromEntries(services.map((s) => [s.slug, s]));

export interface Categorie { id: CategorieId; nom: string; icone: Service['icone']; description: string }
export const categories: Categorie[] = [
  { id: 'vitrerie', nom: 'Vitrerie', icone: 'vitrage', description: 'Dépannage d’urgence, bris de glace, simple et double vitrage, vitrines, marquises, chatières et verre sur mesure.' },
  { id: 'miroiterie', nom: 'Miroiterie', icone: 'miroir', description: 'Miroirs sur mesure, crédences en verre laqué ou miroir, pare-douches et parois vitrées.' },
  { id: 'menuiserie', nom: 'Menuiseries et volets roulants', icone: 'fenetre', description: 'Fenêtres, portes-fenêtres et portes en PVC, alu ou bois ; volets roulants manuels, électriques et solaires.' },
];
export const servicesDe = (c: CategorieId) => services.filter((s) => s.categorie === c);
