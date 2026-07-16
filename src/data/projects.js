export const projects = [
  {
    id: 'agrizeri',
    title: 'AgriZeri',
    shortDescription: 'Système de gestion agricole complet. Permet de gérer les produits, stocks, factures, fournisseurs et paiements avec un tableau de bord intuitif.',
    description: 'AgriZeri est un outil pensé pour les professionnels du domaine agricole. L\'objectif est de remplacer les carnets de notes et les classeurs par une plateforme simple d\'utilisation qui centralise tout : de la gestion des stocks à la facturation des clients, en passant par le suivi des paiements. Cette solution permet aux gérants de gagner un temps précieux au quotidien et de prendre de meilleures décisions grâce à une vue d\'ensemble claire de leur activité financière et matérielle.',
    tags: ['React', 'Laravel', 'Tailwind CSS', 'MySQL'],
    icon: 'tractor', // Can map to Lucide Tractor
    headerLabel: 'Gestion Agricole',
    heroImage: '/assets/agrizeri/banner.png', // L'image de la bannière ajoutée par l'utilisateur
    clientValue: 'Digitalisation complète ayant permis de réduire le temps de gestion administrative de 40% et d\'éviter les erreurs de suivi de stock.',
    gallery: [
      {
        url: '/assets/agrizeri/1.png',
        description: "Page d'authentification pour les administrateurs. Elle offre un accès sécurisé au tableau de bord avec une interface épurée et moderne, mettant en valeur l'identité visuelle d'Agri Zeri et offrant une expérience de connexion simple et sécurisée."
      },
      {
        url: '/assets/agrizeri/2.png',
        description: "Interface de connexion dédiée aux vendeurs (Point de Vente). Un système d'authentification rapide par code PIN numérique permet aux caissiers d'accéder instantanément à leur session sans friction, optimisant ainsi le flux de travail."
      },
      {
        url: '/assets/agrizeri/3.png',
        description: "Tableau de bord complet offrant une vue globale sur l'activité. Il affiche des indicateurs clés (Chiffre d'affaires, Créances, Valeur du stock, Alertes de stock) ainsi que des graphiques interactifs illustrant l'évolution des ventes et la répartition des méthodes de paiement en temps réel."
      },
      {
        url: '/assets/agrizeri/4.png',
        description: "Formulaire de création d'un nouveau produit. L'interface claire et structurée permet de saisir facilement les informations essentielles telles que le nom, le numéro d'homologation, les dates de production/expiration, les prix d'achat et de vente, ainsi que la quantité initiale."
      },
      {
        url: '/assets/agrizeri/5.png',
        description: "Vue détaillée de l'historique des mouvements de stock. Cette liste permet aux gérants de consulter toutes les entrées de marchandises avec des informations précises sur la date, le fournisseur, le type, la quantité d'articles et le montant total pour une traçabilité parfaite et une gestion des stocks optimisée."
      },
      {
        url: '/assets/agrizeri/6.png',
        description: "Gestion des caisses : Vue d'ensemble des différents points de vente et gestion du stock séparé pour chaque vendeur."
      },
      {
        url: '/assets/agrizeri/7.png',
        description: "Interface d'ajout d'un nouveau stock avec module de téléchargement pour joindre directement le scan de la facture."
      },
      {
        url: '/assets/agrizeri/8.png',
        description: "Suivi des bons de commande adressés aux fournisseurs, incluant les statuts d'attente et les montants estimés."
      },
      {
        url: '/assets/agrizeri/9.png',
        description: "Registre des ventes de caisse avec le détail des modes de règlement et actions rapides (retour, reçu, note)."
      },
      {
        url: '/assets/agrizeri/10.png',
        description: "Tableau de bord de la gestion des factures pour suivre facilement les paiements en attente et les jours de retard."
      },
      {
        url: '/assets/agrizeri/11.png',
        description: "Module de gestion des chèques assurant un suivi détaillé des statuts et des dates de couverture."
      },
      {
        url: '/assets/agrizeri/12.png',
        description: "Aperçu détaillé d'une facture générée automatiquement au format A4, prête à être imprimée ou envoyée au client."
      },
      {
        url: '/assets/agrizeri/13.png',
        description: "Fiche de traçabilité d'un chèque, permettant de lier son origine (client) à son utilisation finale (fournisseur)."
      },
      {
        url: '/assets/agrizeri/14.png',
        description: "Annuaire de gestion des fournisseurs regroupant les informations de contact et les adresses des partenaires."
      },
      {
        url: '/assets/agrizeri/15.png',
        description: "Formulaire d'enregistrement d'un nouveau fournisseur incluant les identifiants légaux et fiscaux de la société."
      },
      {
        url: '/assets/agrizeri/16.png',
        description: "Répertoire des clients permettant d'identifier rapidement le nombre de ventes associées à chaque profil."
      },
      {
        url: '/assets/agrizeri/17.png',
        description: "Création rapide d'un nouveau profil client pour fluidifier le processus lors du passage en caisse."
      },
      {
        url: '/assets/agrizeri/18.png',
        description: "Paramétrage du système : Configuration des seuils d'alerte de stock et de la méthode de valorisation (PUMP/FIFO)."
      },
      {
        url: '/assets/agrizeri/19.png',
        description: "Personnalisation des tickets de caisse : Ajout de logo, modification de l'en-tête et aperçu réel de l'impression."
      },
      {
        url: '/assets/agrizeri/20.png',
        description: "Paramétrage avancé du modèle de facture officielle A4 avec personnalisation des coordonnées et activités de l'entreprise."
      }
    ],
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
    clientValue: 'Preuve de concept démontrant comment l\'automatisation par l\'IA peut accélérer les processus internes d\'une entreprise.',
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
    clientValue: 'Amélioration de la communication interne avec une solution sécurisée, rapide et personnalisable, indépendante des plateformes publiques.',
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
    clientValue: 'Automatisation de la gestion des cotisations et des membres, permettant au club de se concentrer à 100% sur le volet sportif.',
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
    clientValue: 'Augmentation du taux de conversion grâce à la fluidité de commande via WhatsApp et gestion centralisée des stocks en temps réel.',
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
    clientValue: 'Centralisation des processus RH, réduisant drastiquement les échanges papier et fluidifiant les validations de congés et plannings.',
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
