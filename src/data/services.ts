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
    slug: 'bris-de-glace',
    nom: 'Bris de glace et dépannage vitrerie d’urgence',
    court: 'Bris de glace',
    titre: 'Bris de glace et vitrier d’urgence 7j/7 | Oise & 95',
    description:
      'Vitre cassée, effraction, vandalisme : mise en sécurité et remplacement du vitrage 7j/7 dans l’Oise et le Val-d’Oise. Devis gratuit sous 1 h.',
    h1: 'Bris de glace dans l’Oise et le Val-d’Oise',
    resume: 'Vitre cassée, effraction ou vandalisme : mise en sécurité puis remplacement, 7 j/7.',
    icone: 'urgence',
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
      'Vous appelez Yann au téléphone et décrivez la situation (une photo aide beaucoup).',
      'Vous recevez un devis gratuit, envoyé sous 1 h.',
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
    slug: 'vitrage',
    nom: 'Remplacement de simple et double vitrage',
    court: 'Simple & double vitrage',
    titre: 'Remplacement simple et double vitrage | Oise & 95',
    description:
      'Remplacement de vitre et de double vitrage, toutes dimensions : fenêtres, portes, baies vitrées. Vitrier dans l’Oise et le Val-d’Oise. Devis gratuit.',
    h1: 'Simple et double vitrage dans l’Oise et le Val-d’Oise',
    resume: 'Remplacement et pose de vitres et de doubles vitrages, toutes dimensions.',
    icone: 'vitrage',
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
      'Vous recevez votre devis gratuit sous 1 h.',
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
    slug: 'vitrine-de-magasin',
    nom: 'Vitrine de magasin',
    court: 'Vitrine de magasin',
    titre: 'Remplacement de vitrine de magasin | Oise & Val-d’Oise',
    description:
      'Vitrine brisée ou vandalisée : mise en sécurité et remplacement pour commerces, syndics et copropriétés dans l’Oise et le Val-d’Oise. 7j/7.',
    h1: 'Vitrine de magasin dans l’Oise et le Val-d’Oise',
    resume: 'Vitrines brisées ou vandalisées : sécurisation et remplacement pour les commerces.',
    icone: 'vitrine',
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
      'Vous recevez votre devis gratuit sous 1 h.',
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
    slug: 'miroirs-sur-mesure',
    nom: 'Miroirs sur mesure',
    court: 'Miroirs sur mesure',
    titre: 'Miroir sur mesure : découpe et pose | Oise & Val-d’Oise',
    description:
      'Miroirs sur mesure pour salle de bain, entrée, dressing, porte ou salle de sport : découpe, façonnage et pose dans l’Oise et le Val-d’Oise.',
    h1: 'Miroirs sur mesure dans l’Oise et le Val-d’Oise',
    resume: 'Découpe, façonnage et pose de miroirs à vos dimensions, du placard à la salle de sport.',
    icone: 'miroir',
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
      'Vous recevez votre devis gratuit sous 1 h.',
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
    slug: 'credence',
    nom: 'Installation de crédence',
    court: 'Crédence',
    titre: 'Crédence en verre ou miroir sur mesure | Oise & 95',
    description:
      'Pose de crédence sur mesure en verre laqué ou miroir pour cuisine et salle de bain, dans l’Oise et le Val-d’Oise. Devis gratuit sous 1 h.',
    h1: 'Crédence sur mesure dans l’Oise et le Val-d’Oise',
    resume: 'Crédences en verre laqué ou miroir, sur mesure, pour cuisine et salle de bain.',
    icone: 'credence',
    intro: [
      'La crédence protège le mur derrière le plan de travail ou le lavabo. En verre, elle se nettoie d’un coup d’éponge et donne un aspect net et lumineux.',
      'La Miroiterie du Valois réalise et pose des crédences sur mesure pour la cuisine et la salle de bain, ajustées à votre plan de travail et à vos prises électriques.',
    ],
    inclus: [
      'La prise de mesures, y compris l’emplacement des prises et interrupteurs.',
      'La fabrication de la crédence sur mesure.',
      'La pose et les finitions.',
    ],
    quandAppeler: [
      'Vous installez ou rénovez une cuisine.',
      'Vous voulez remplacer une crédence en faïence difficile à entretenir.',
      'Vous cherchez une finition facile à nettoyer derrière un lavabo ou une baignoire.',
    ],
    deroule: [
      'Vous nous envoyez une photo de votre mur et les dimensions approximatives.',
      'Vous recevez votre devis gratuit sous 1 h.',
      'Nous prenons les cotes exactes, puis la crédence est fabriquée sur mesure.',
      'Nous la posons ; le solde est réglé en fin d’intervention.',
    ],
    options: [
      { titre: 'Verre laqué', texte: 'Une surface lisse et colorée, facile à entretenir.' },
      { titre: 'Miroir', texte: 'Pour agrandir visuellement la pièce et refléter la lumière.' },
    ],
    faq: [
      {
        q: 'Quels matériaux proposez-vous pour une crédence ?',
        r: 'Nous posons des crédences en verre laqué et en miroir, réalisées sur mesure.',
      },
      {
        q: 'Les prises électriques sont-elles prises en compte ?',
        r: 'Oui. Leur emplacement est relevé lors de la prise de mesures pour que la crédence soit fabriquée aux bonnes cotes.',
      },
      {
        q: 'Posez-vous aussi des crédences dans la salle de bain ?',
        r: 'Oui, nous posons des crédences sur mesure dans la cuisine comme dans la salle de bain.',
      },
    ],
  },
  {
    slug: 'marquise',
    nom: 'Remplacement et nettoyage de marquise',
    court: 'Marquise',
    titre: 'Remplacement et nettoyage de marquise | Oise & 95',
    description:
      'Remplacement de vitrage et nettoyage de marquise vitrée au-dessus de votre porte d’entrée, dans l’Oise et le Val-d’Oise. Devis gratuit.',
    h1: 'Marquise vitrée dans l’Oise et le Val-d’Oise',
    resume: 'Remplacement du vitrage et nettoyage des marquises au-dessus des entrées.',
    icone: 'marquise',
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
      'Vous recevez votre devis gratuit sous 1 h.',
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
    titre: 'Chatière sur double vitrage : pose | Oise & Val-d’Oise',
    description:
      'Double vitrage percé et pose de chatière pour votre chat ou petit chien, sans perdre en isolation. Oise et Val-d’Oise. Devis gratuit sous 1 h.',
    h1: 'Chatière sur double vitrage dans l’Oise et le Val-d’Oise',
    resume: 'Fabrication d’un double vitrage percé et pose de la chatière, sans perdre en isolation.',
    icone: 'chatiere',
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
      'Vous recevez votre devis gratuit sous 1 h.',
      'Nous prenons les cotes, puis le double vitrage percé est fabriqué sur mesure.',
      'Nous posons le vitrage et la chatière ; le solde est réglé en fin d’intervention.',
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
        q: 'Sur quelles menuiseries posez-vous une chatière ?',
        r: 'Sur les portes, portes-fenêtres et fenêtres équipées de double vitrage, toutes dimensions. Nous le vérifions avec vous lors du devis.',
      },
    ],
  },
  {
    slug: 'pare-douche',
    nom: 'Pare-douche et paroi de douche sur mesure',
    court: 'Pare-douche',
    titre: 'Pare-douche et paroi vitrée sur mesure | Oise & 95',
    description:
      'Fabrication et pose de pare-douche et de parois vitrées sur mesure, remplacement de porte de douche cassée. Oise et Val-d’Oise. Devis gratuit.',
    h1: 'Pare-douche sur mesure dans l’Oise et le Val-d’Oise',
    resume: 'Pare-douches et parois vitrées sur mesure, remplacement de portes de douche.',
    icone: 'douche',
    intro: [
      'Les douches modernes sont rarement aux dimensions standard : une paroi sur mesure épouse exactement votre espace et évite les éclaboussures.',
      'La Miroiterie du Valois fabrique et pose des pare-douches et des parois vitrées sur mesure, et remplace les portes et parois de douche cassées ou abîmées.',
    ],
    inclus: [
      'La prise de mesures dans votre salle de bain.',
      'La fabrication du pare-douche ou de la paroi sur mesure.',
      'La pose et les finitions d’étanchéité.',
      'Le remplacement d’une porte ou d’une paroi de douche cassée.',
    ],
    quandAppeler: [
      'Vous créez une douche à l’italienne ou rénovez votre salle de bain.',
      'Votre paroi ou porte de douche est cassée, fendue ou abîmée.',
      'Les dimensions de votre douche ne correspondent à aucun modèle standard.',
    ],
    deroule: [
      'Vous nous envoyez une photo de votre douche et ses dimensions approximatives.',
      'Vous recevez votre devis gratuit sous 1 h.',
      'Nous prenons les cotes exactes, puis la paroi est fabriquée sur mesure.',
      'Nous la posons ; le solde est réglé en fin d’intervention.',
    ],
    faq: [
      {
        q: 'Pouvez-vous remplacer uniquement la porte de douche ?',
        r: 'Oui. Nous remplaçons les portes et parois de douche cassées ou abîmées.',
      },
      {
        q: 'Le pare-douche est-il fait sur mesure ?',
        r: 'Oui. Nous prenons les cotes exactes chez vous et le pare-douche est fabriqué à vos dimensions.',
      },
      {
        q: 'Intervenez-vous pendant une rénovation de salle de bain ?',
        r: 'Oui. Contactez-nous dès que le carrelage est posé pour programmer la prise de mesures.',
      },
    ],
  },
  {
    slug: 'fenetres-volets-roulants',
    nom: 'Fenêtres et volets roulants',
    court: 'Fenêtres & volets',
    titre: 'Fenêtres PVC, alu, bois et volets roulants | Oise & 95',
    description:
      'Pose et remplacement de fenêtres PVC, aluminium et bois, réglage de fenêtres, dépannage de volets roulants dans l’Oise et le Val-d’Oise.',
    h1: 'Fenêtres et volets roulants dans l’Oise et le Val-d’Oise',
    resume: 'Pose et remplacement de fenêtres, réglage, dépannage de volets roulants.',
    icone: 'fenetre',
    intro: [
      'Une fenêtre qui ferme mal laisse passer l’air et le bruit ; un volet roulant bloqué empêche de fermer correctement la maison. Ces problèmes se règlent souvent vite, à condition d’intervenir au bon moment.',
      'La Miroiterie du Valois fournit et pose des fenêtres et portes-fenêtres en PVC, aluminium et bois, règle et répare les fenêtres existantes, et installe ou dépanne les volets roulants manuels et électriques.',
    ],
    inclus: [
      'La fourniture et la pose de fenêtres et de portes-fenêtres en PVC, aluminium ou bois.',
      'Le réglage et la réparation de fenêtres qui ferment mal, sont bloquées ou laissent passer l’air.',
      'L’installation, le réglage et le dépannage de volets roulants manuels et électriques.',
    ],
    quandAppeler: [
      'Votre fenêtre frotte, ferme mal ou ne s’ouvre plus.',
      'Vous sentez de l’air passer autour d’une fenêtre fermée.',
      'Votre volet roulant est bloqué, descend de travers ou ne répond plus.',
      'Vous voulez remplacer d’anciennes fenêtres.',
    ],
    deroule: [
      'Vous nous décrivez le problème par téléphone ou avec une photo.',
      'Vous recevez votre devis gratuit sous 1 h.',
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
        r: 'Oui, nous intervenons sur les volets roulants manuels et électriques : installation, réglage et dépannage.',
      },
      {
        q: 'Quels matériaux de fenêtres posez-vous ?',
        r: 'Nous posons des fenêtres et portes-fenêtres en PVC, aluminium et bois.',
      },
    ],
  },
  {
    slug: 'verre-sur-mesure',
    nom: 'Verre sur mesure : plateaux, étagères, vitres d’insert',
    court: 'Verre sur mesure',
    titre: 'Verre sur mesure : plateau, étagère, insert | Oise & 95',
    description:
      'Découpe de verre sur mesure : plateaux de table, dessus de meuble, étagères, vitres céramiques d’insert et de poêle. Oise et Val-d’Oise.',
    h1: 'Verre sur mesure dans l’Oise et le Val-d’Oise',
    resume: 'Plateaux de table, étagères, dessus de meuble et vitres d’insert à vos dimensions.',
    icone: 'verre',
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
      'Vous recevez votre devis gratuit sous 1 h.',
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
