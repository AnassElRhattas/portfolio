export const projects = [
  {
    id: 'agrizeri',
    title: 'AgriZeri',
    shortDescription: 'Système de gestion agricole complet. Permet de gérer les produits, stocks, factures, fournisseurs et paiements avec un tableau de bord intuitif.',
    description: 'AgriZeri est un outil pensé pour les professionnels du domaine agricole. L\'objectif est de remplacer les carnets de notes et les classeurs par une plateforme simple d\'utilisation qui centralise tout : de la gestion des stocks à la facturation des clients, en passant par le suivi des paiements. Cette solution permet aux gérants de gagner un temps précieux au quotidien et de prendre de meilleures décisions grâce à une vue d\'ensemble claire de leur activité financière et matérielle.',
    tags: ['React', 'Laravel', 'Tailwind CSS', 'MySQL'],
    icon: 'tractor', // Can map to Lucide Tractor
    headerLabel: 'Gestion Agricole',
    heroImage: '/assets/logo.png', // Fallback or real image
    gallery: [],
    features: [
      { title: 'Gestion des Stocks', desc: 'Suivi en temps réel des produits agricoles et alertes de rupture.' },
      { title: 'Facturation & Chèques', desc: 'Création de factures et suivi précis des paiements par chèque.' },
      { title: 'Tableau de Bord', desc: 'Vue d\'ensemble avec statistiques des ventes et dépenses.' }
    ],
    techStack: {
      frontend: ['React.js', 'Tailwind CSS', 'Axios'],
      backend: ['Laravel 11', 'MySQL', 'Sanctum (Auth)']
    }
  },
  {
    id: 'hackathon',
    title: 'Hackathon Project',
    shortDescription: 'Plateforme innovante développée lors d\'un Hackathon avec intégration d\'Intelligence Artificielle et génération de codes QR.',
    description: 'Ce projet innovant est né lors d\'un Hackathon, démontrant ma capacité à concevoir rapidement des solutions créatives sous pression. L\'application offre aux utilisateurs une expérience enrichie grâce à l\'Intelligence Artificielle, capable d\'analyser des données ou de générer du contenu de manière autonome. Elle inclut également un système de codes QR intelligent pour faciliter l\'accès instantané aux informations depuis n\'importe quel smartphone.',
    tags: ['Laravel', 'Docker', 'AI API', 'MySQL'],
    icon: 'bot', // Can map to Lucide Bot
    headerLabel: 'Innovation & IA',
    heroImage: '/assets/hackathon_hero.jpg', // placeholder
    gallery: [],
    features: [
      { title: 'Assistant IA Intelligent', desc: 'Un service d\'Intelligence Artificielle qui accompagne l\'utilisateur et automatise des tâches complexes.' },
      { title: 'Génération de Codes QR', desc: 'Création instantanée de codes QR scannables pour un partage rapide de l\'information.' },
      { title: 'Plateforme Accessible', desc: 'Une interface facile à prendre en main, rapide et toujours disponible.' }
    ],
    techStack: {
      backend: ['Laravel', 'MySQL', 'Docker'],
      integration: ['API REST', 'Service IA']
    }
  },
  {
    id: 'chatapp',
    title: 'ChatApp',
    shortDescription: 'Application de messagerie instantanée en temps réel utilisant Django Channels et WebSockets.',
    description: 'ChatApp est une application de messagerie instantanée conçue pour connecter les utilisateurs de manière fluide et rapide. L\'objectif de ce projet est d\'offrir une expérience de discussion aussi réactive que les grandes applications du marché. Les utilisateurs peuvent voir instantanément qui est en ligne, envoyer et recevoir des messages sans aucun délai d\'attente, et bénéficier d\'une interface claire et sans distraction pour leurs échanges quotidiens.',
    tags: ['Django', 'WebSockets', 'Redis', 'JS'],
    icon: 'message-circle', 
    headerLabel: 'Real-Time Messaging',
    heroImage: '/assets/chatapp/home.png',
    gallery: [
      '/assets/chatapp/home.png',
      '/assets/chatapp/signup.png',
      '/assets/chatapp/login.png',
      '/assets/chatapp/list_user.png',
      '/assets/chatapp/chat_prive.png',
      '/assets/chatapp/chat_groupe.png',
      '/assets/chatapp/form_creer_salon.png',
      '/assets/chatapp/form_rejoindre.png',
      '/assets/chatapp/send_image.png',
      '/assets/chatapp/mode_sombre.png'
    ],
    features: [
      { title: 'Messagerie Instantanée', desc: 'Échanges en temps réel sans latence.' },
      { title: 'Salons Privés et Groupes', desc: 'Création et gestion de salons de discussion personnalisés.' },
      { title: 'Envoi Multimédia', desc: 'Partage d\'images et de fichiers.' },
      { title: 'Mode Sombre', desc: 'Interface adaptée pour un confort visuel optimal.' }
    ],
    techStack: {
      backend: ['Django', 'Channels', 'Redis', 'WebSockets'],
      frontend: ['JavaScript', 'HTML/CSS']
    }
  },
  {
    id: 'taekwondo',
    title: 'Taekwondo Club Manager',
    shortDescription: 'Application de gestion pour un club de Taekwondo. Suivi des membres, passages de ceintures et paiements mensuels.',
    description: 'Cette application est le partenaire idéal pour les gérants de clubs sportifs souhaitant se libérer de la paperasse. Elle centralise toutes les informations essentielles : la liste des membres inscrits, leur progression (suivi des passages de ceintures) ainsi que le paiement de leurs cotisations. L\'outil génère automatiquement des reçus et des documents prêts à imprimer ou à envoyer par email, permettant au club de se concentrer sur l\'essentiel : l\'entraînement et l\'accompagnement des athlètes.',
    tags: ['Laravel', 'PDF Gen', 'MySQL', 'Bootstrap'],
    icon: 'users',
    headerLabel: 'Gestion Sportive',
    heroImage: '/assets/taekwondo_hero.jpg',
    gallery: [],
    features: [
      { title: 'Gestion des Membres', desc: 'Suivi complet des inscriptions et profils des athlètes.' },
      { title: 'Passage de Ceintures', desc: 'Historique et validation des niveaux de chaque membre.' },
      { title: 'Reçus PDF', desc: 'Génération automatique de reçus de paiement professionnels.' }
    ],
    techStack: {
      backend: ['Laravel', 'MySQL'],
      frontend: ['Bootstrap', 'jQuery', 'DomPDF']
    }
  },
  {
    id: 'hamidstorev2',
    title: 'HamidStoreV2',
    shortDescription: 'Plateforme E-commerce Serverless. Intégration de paiements/commandes via WhatsApp et base de données Firebase.',
    description: 'HamidStoreV2 est une boutique en ligne conçue pour maximiser les ventes et simplifier la vie du commerçant. Du côté client, la navigation est fluide et permet de passer commande en un clic, commande qui est directement transférée sur WhatsApp pour un contact humain et immédiat. Côté commerçant, l\'application offre un tableau de bord puissant et très visuel : gestion simplifiée du catalogue de produits, suivi des commandes en temps réel, outil d\'encaissement direct (caisse tactile POS) et même un module d\'Intelligence Artificielle pour améliorer automatiquement les photos des produits.',
    tags: ['React', 'Firebase', 'WhatsApp API', 'Tailwind'],
    icon: 'shopping-cart',
    headerLabel: 'E-commerce',
    heroImage: '/assets/hamidstore/1.png',
    gallery: [
      '/assets/hamidstore/1.png',
      '/assets/hamidstore/2.png',
      '/assets/hamidstore/3.png',
      '/assets/hamidstore/4.png',
      '/assets/hamidstore/6.png',
      '/assets/hamidstore/5.png',
      '/assets/hamidstore/7.png',
      '/assets/hamidstore/8.png',
      '/assets/hamidstore/9.png',
      '/assets/hamidstore/10.png',
      '/assets/hamidstore/11.png',
      '/assets/hamidstore/12.png'
    ],
    features: [
      { title: 'Commande via WhatsApp', desc: 'Transfert direct du panier vers WhatsApp pour finaliser l\'achat.' },
      { title: 'Point de Vente (POS)', desc: 'Interface de caisse tactile intégrée pour les ventes en magasin.' },
      { title: 'Amélioration IA', desc: 'Module d\'IA pour retoucher automatiquement les photos produits.' },
      { title: 'Gestion des Stocks', desc: 'Suivi en temps réel des inventaires via Firebase.' }
    ],
    techStack: {
      frontend: ['React.js', 'Tailwind CSS'],
      backend: ['Firebase Auth', 'Firestore', 'Firebase Storage']
    }
  },
  {
    id: 'platform-employe',
    title: 'Platform Employé',
    shortDescription: 'Application interne de gestion des ressources humaines pour le suivi et l\'administration des employés.',
    description: 'Cette plateforme a été pensée comme un véritable portail dédié aux ressources humaines. Elle permet aux entreprises de digitaliser et de centraliser toute la gestion de leur personnel. Fini les plannings papier complexes et les demandes de congés égarées : l\'outil offre un espace clair où la direction peut suivre les présences, valider les absences et organiser les emplois du temps. Les employés disposent, eux, d\'un accès simplifié pour consulter leurs plannings et interagir avec l\'administration en toute transparence.',
    tags: ['Laravel', 'Tailwind CSS', 'MySQL'],
    icon: 'briefcase',
    headerLabel: 'Ressources Humaines',
    heroImage: '/assets/platform_hero.jpg',
    gallery: [],
    features: [
      { title: 'Portail RH Centralisé', desc: 'Espace unique pour toute l\'administration du personnel.' },
      { title: 'Gestion des Plannings', desc: 'Outil de création et suivi des emplois du temps.' },
      { title: 'Demandes de Congés', desc: 'Circuit de validation simplifié pour les absences.' }
    ],
    techStack: {
      backend: ['Laravel 11', 'MySQL'],
      frontend: ['Blade', 'Tailwind CSS', 'Alpine.js']
    }
  }
];
