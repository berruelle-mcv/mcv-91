// ================================================================
//   LABORO Sport & Outdoor (MCV) — Réglages de l'univers
//   Seul fichier (avec data/*.js, index.html et style.css) propre à cet
//   univers : le moteur commun (js/*.js) est identique pour tous les LABORO.
//   Chargé en tout premier dans index.html (avant le moteur).
//   Contenu = config.json + l'adresse du serveur (api) + le nom court.
//   Les contenus non listés ici (actualités, postes, agenda…) sont les
//   valeurs d'origine de LABORO Sport & Outdoor, intégrées au moteur.
// ================================================================
var LABORO_CONFIG = {
  "filiere": "mcv",
  "version": "1.0.0",
  "nom_plateforme": "LABORO MCV",
  "slogan": "Votre espace professionnel immersif",
  "entreprise": {
    "nom": "LABORO Sport & Outdoor",
    "ville": "Évry-Courcouronnes",
    "departement": "91",
    "secteur": "Sport & Outdoor",
    "description": "Enseigne spécialisée dans la vente d'équipements sportifs",
    "nom_court": "LABORO"
  },
  "personnages": {
    "responsable": {
      "prenom": "Romain",
      "nom": "Sauzet",
      "poste": "Responsable showroom & commercial",
      "avatar": "RS"
    },
    "tutrice": {
      "prenom": "Nina",
      "nom": "Chevalier",
      "poste": "Responsable commerciale B2B",
      "avatar": "NC"
    },
    "createur": {
      "prenom": "Pascal",
      "nom": "Berruelle",
      "poste": "Formateur LABORO"
    }
  },
  "niveaux": [
    {
      "id": "2nde",
      "label": "2nde",
      "badge": "2nde Pro",
      "couleur": "#2E7D32",
      "ordre": 1
    },
    {
      "id": "1ere-AGEC",
      "label": "1ère AGEC",
      "couleur": "#1565C0",
      "ordre": 2
    },
    {
      "id": "Term-AGEC",
      "label": "Term. AGEC",
      "couleur": "#6A1B4D",
      "ordre": 4
    }
  ],
  "options": [
    {
      "id": "AGEC",
      "label": "Animation et Gestion de l'Espace Commercial"
    },
    {
      "id": "PVOC",
      "label": "Prospection clientèle et valorisation de l'offre commerciale"
    }
  ],
  "couleurs": {
    "primaire": "#1A2E4A",
    "secondaire": "#0F5B8A",
    "accent_2nde": "#2E7D32",
    "accent_1ere": "#1565C0",
    "accent_term": "#6A1B4D"
  },
  "fichiers_data": {
    "missions": "data/missions.js",
    "competences": "data/competences.js",
    "catalogue": "data/catalogue.js",
    "e2_agec": "data/e2-agec.js",
    "e2_pvoc": "data/e2-pvoc.js"
  },
  "api": "https://mcv.laboro-edu.fr",
  "api_secours": "https://laboro-pi.tail0da51c.ts.net",
  "_codes_note": "Numéros de compétences AFFICHÉS selon le référentiel officiel (code interne → code affiché). Les codes internes des missions ne changent pas.",
  "codes_competences": {
    "C2.1b": "C2.2",
    "C2.2": "C2.3",
    "C2.3": "C2.4",
    "B4.1": "C4B.1",
    "B4.2": "C4B.2",
    "B4.3": "C4B.3",
    "B4.4": "C4B.4",
    "B4.5": "C4B.5",
    "G4A": "Bloc 4A",
    "G4B": "Bloc 4B"
  },
  "demo": {
    "eleve": {
      "mail": "demo@laboro-demo.fr",
      "nom": "Léa Martin",
      "classe": "Term-AGEC",
      "poste": "Conseiller de vente — Showroom & E-commerce",
      "missions": {
        "M001": {
          "status": "done",
          "score": 13,
          "comp": "C1.2",
          "progression": 0,
          "date_validation": "2025-09-25T10:00:00.000Z"
        },
        "M002": {
          "status": "done",
          "score": 14,
          "comp": "C1.1",
          "progression": 0,
          "date_validation": "2025-10-09T10:00:00.000Z"
        },
        "M003": {
          "status": "done",
          "score": 12,
          "comp": "C2.2",
          "progression": 0,
          "date_validation": "2025-11-13T10:00:00.000Z"
        },
        "M007": {
          "status": "done",
          "score": 15,
          "comp": "C1.3",
          "progression": 0,
          "date_validation": "2025-11-27T10:00:00.000Z"
        },
        "M010": {
          "status": "done",
          "score": 13,
          "comp": "C2.3",
          "progression": 0,
          "date_validation": "2026-01-08T10:00:00.000Z"
        },
        "M011": {
          "status": "done",
          "score": 14,
          "comp": "C3.1",
          "progression": 0,
          "date_validation": "2026-01-22T10:00:00.000Z"
        },
        "M013": {
          "status": "done",
          "score": 15,
          "comp": "C3.2",
          "progression": 0,
          "date_validation": "2026-02-05T10:00:00.000Z"
        },
        "M016": {
          "status": "done",
          "score": 16,
          "comp": "C4A.3",
          "progression": 0,
          "date_validation": "2026-03-12T10:00:00.000Z"
        },
        "M004": {
          "status": "done",
          "score": 14,
          "comp": "C1.2",
          "progression": 0,
          "date_validation": "2026-03-26T10:00:00.000Z"
        },
        "M052": {
          "status": "done",
          "score": 13,
          "comp": "C2.2",
          "progression": 0,
          "date_validation": "2026-04-02T10:00:00.000Z"
        },
        "M051": {
          "status": "done",
          "score": 15,
          "comp": "C1.3",
          "progression": 0,
          "date_validation": "2026-04-30T10:00:00.000Z"
        },
        "M006": {
          "status": "done",
          "score": 14,
          "comp": "C3.2",
          "progression": 0,
          "date_validation": "2026-05-14T10:00:00.000Z"
        },
        "M054": {
          "status": "done",
          "score": 15,
          "comp": "C3.1",
          "progression": 0,
          "date_validation": "2026-05-28T10:00:00.000Z"
        },
        "M070": {
          "status": "done",
          "score": 15,
          "comp": "C1.1",
          "progression": 0,
          "date_validation": "2026-09-08T10:00:00.000Z"
        },
        "M055": {
          "status": "done",
          "score": 14,
          "comp": "C3.3",
          "progression": 0,
          "date_validation": "2026-09-10T10:00:00.000Z"
        },
        "M056": {
          "status": "done",
          "score": 16,
          "comp": "C3.3",
          "progression": 0,
          "date_validation": "2026-09-17T10:00:00.000Z"
        },
        "M023": {
          "status": "done",
          "score": 16,
          "comp": "C1.1",
          "progression": 0,
          "date_validation": "2026-09-22T10:00:00.000Z"
        },
        "M024": {
          "status": "done",
          "score": 15,
          "comp": "C1.2",
          "progression": 0,
          "date_validation": "2026-09-29T10:00:00.000Z"
        },
        "M073": {
          "status": "done",
          "score": 14,
          "comp": "C2.3",
          "progression": 0,
          "date_validation": "2026-10-01T10:00:00.000Z"
        },
        "M026": {
          "status": "done",
          "score": 17,
          "comp": "C1.3",
          "progression": 0,
          "date_validation": "2026-10-06T10:00:00.000Z"
        },
        "M032": {
          "status": "done",
          "score": 18,
          "comp": "C4A.3",
          "progression": 0,
          "date_validation": "2026-10-13T10:00:00.000Z"
        },
        "M027": {
          "status": "att",
          "score": 0,
          "comp": "C2.2",
          "progression": 0,
          "tentatives": 1
        }
      },
      "competences": {}
    },
    "camarades": [
      {
        "mail": "camille.demo@laboro-demo.fr",
        "nom": "Camille Bernard",
        "classe": "Term-AGEC",
        "missions": {
          "M001": {
            "status": "done",
            "score": 15,
            "comp": "C1.2",
            "progression": 0,
            "date_validation": "2025-09-25T10:00:00.000Z"
          },
          "M002": {
            "status": "done",
            "score": 16,
            "comp": "C1.1",
            "progression": 0,
            "date_validation": "2025-10-09T10:00:00.000Z"
          },
          "M007": {
            "status": "done",
            "score": 14,
            "comp": "C1.3",
            "progression": 0,
            "date_validation": "2025-11-27T10:00:00.000Z"
          },
          "M013": {
            "status": "done",
            "score": 15,
            "comp": "C3.2",
            "progression": 0,
            "date_validation": "2026-02-05T10:00:00.000Z"
          },
          "M016": {
            "status": "done",
            "score": 17,
            "comp": "C4A.3",
            "progression": 0,
            "date_validation": "2026-03-12T10:00:00.000Z"
          },
          "M004": {
            "status": "done",
            "score": 15,
            "comp": "C1.2",
            "progression": 0,
            "date_validation": "2026-03-26T10:00:00.000Z"
          },
          "M051": {
            "status": "done",
            "score": 14,
            "comp": "C1.3",
            "progression": 0,
            "date_validation": "2026-04-30T10:00:00.000Z"
          },
          "M006": {
            "status": "done",
            "score": 15,
            "comp": "C3.2",
            "progression": 0,
            "date_validation": "2026-05-14T10:00:00.000Z"
          },
          "M070": {
            "status": "done",
            "score": 16,
            "comp": "C1.1",
            "progression": 0,
            "date_validation": "2026-09-08T10:00:00.000Z"
          },
          "M023": {
            "status": "done",
            "score": 18,
            "comp": "C1.1",
            "progression": 0,
            "date_validation": "2026-09-22T10:00:00.000Z"
          },
          "M024": {
            "status": "done",
            "score": 17,
            "comp": "C1.2",
            "progression": 0,
            "date_validation": "2026-09-29T10:00:00.000Z"
          },
          "M026": {
            "status": "done",
            "score": 16,
            "comp": "C1.3",
            "progression": 0,
            "date_validation": "2026-10-06T10:00:00.000Z"
          },
          "M029": {
            "status": "done",
            "score": 15,
            "comp": "C3.2",
            "progression": 0,
            "date_validation": "2026-10-08T10:00:00.000Z"
          },
          "M032": {
            "status": "done",
            "score": 17,
            "comp": "C4A.3",
            "progression": 0,
            "date_validation": "2026-10-13T10:00:00.000Z"
          }
        }
      },
      {
        "mail": "hugo.demo@laboro-demo.fr",
        "nom": "Hugo Lefèvre",
        "classe": "Term-AGEC",
        "missions": {
          "M001": {
            "status": "done",
            "score": 11,
            "comp": "C1.2",
            "progression": 0,
            "date_validation": "2025-09-25T10:00:00.000Z"
          },
          "M002": {
            "status": "done",
            "score": 12,
            "comp": "C1.1",
            "progression": 0,
            "date_validation": "2025-10-09T10:00:00.000Z"
          },
          "M003": {
            "status": "done",
            "score": 10,
            "comp": "C2.2",
            "progression": 0,
            "date_validation": "2025-11-13T10:00:00.000Z"
          },
          "M004": {
            "status": "done",
            "score": 11,
            "comp": "C1.2",
            "progression": 0,
            "date_validation": "2026-03-26T10:00:00.000Z"
          },
          "M052": {
            "status": "done",
            "score": 12,
            "comp": "C2.2",
            "progression": 0,
            "date_validation": "2026-04-02T10:00:00.000Z"
          },
          "M070": {
            "status": "done",
            "score": 12,
            "comp": "C1.1",
            "progression": 0,
            "date_validation": "2026-09-08T10:00:00.000Z"
          },
          "M023": {
            "status": "done",
            "score": 12,
            "comp": "C1.1",
            "progression": 0,
            "date_validation": "2026-09-22T10:00:00.000Z"
          },
          "M024": {
            "status": "done",
            "score": 13,
            "comp": "C1.2",
            "progression": 0,
            "date_validation": "2026-09-29T10:00:00.000Z"
          },
          "M025": {
            "status": "done",
            "score": 11,
            "comp": "C2.2",
            "progression": 0,
            "date_validation": "2026-10-08T10:00:00.000Z"
          }
        }
      }
    ]
  },
  "recherche_synonymes": [
    [
      "chaussure",
      "chaussures",
      "running",
      "trail"
    ],
    [
      "vélo",
      "cyclisme"
    ],
    [
      "randonnée",
      "outdoor"
    ],
    [
      "club",
      "association sportive",
      "licencié"
    ],
    [
      "textile",
      "maillot",
      "vêtement",
      "tenue"
    ]
  ]
};

// ================================================================
//  Contenus propres à LABORO Sport & Outdoor (déplacés du moteur commun
//  le 10/12/2026 : le moteur ne contient plus aucun contenu d'univers).
// ================================================================
LABORO_CONFIG.textes = {
  lieu_vente: "Tu travailles au showroom d'Évry et sur laboro-sport.fr.",
  argument_marque: "Marque LABORO — 100% Sport & Outdoor",
  exemple_secteur: "Sport"
};
LABORO_CONFIG.actus = [
  {date:'Lun',icon:'📦',titre:'Réception commande',txt:'50 ballons de football LABORO T5 et 30 chasubles LABORO Pro reçus en entrepôt. Mise en rayon prévue demain.'},
  {date:'Lun',icon:'📞',titre:'Prospect à rappeler',txt:'M. Dubois (CSE Renault Évry) a demandé un devis pour 20 maillots personnalisés. Romain Sauzet prend en charge.'},
  {date:'Mar',icon:'🎯',titre:'Objectif semaine',txt:'Objectif : 8 500 € de CA cette semaine. À J+1 : 3 240 € réalisés. Bonne dynamique sur le rayon chaussures.'},
  {date:'Mar',icon:'⚠️',titre:'Stock critique',txt:'Chaussures running LABORO EasyRun taille 42 : 2 unités restantes. Commande fournisseur en cours — délai 5 jours.'},
  {date:'Mer',icon:'🤝',titre:'Visite client B2B',txt:'Isabelle Faure (CSE PSA Stellantis) visite le showroom à 14h. Préparer la salle de réunion et le catalogue B2B.'},
  {date:'Mer',icon:'📊',titre:'Bilan mi-semaine',txt:'4 réclamations traitées, taux de satisfaction 94%. Bravo a tous !'},
  {date:'Jeu',icon:'🚀',titre:'Nouvelle collection',txt:'Arrivée de la collection été : shorts 2en1, t-shirts techniques et coupe-vents légers. Étiquetage en cours.'},
  {date:'Jeu',icon:'📱',titre:'Avis Google',txt:'3 nouveaux avis cette semaine : 2 × 5 étoiles, 1 × 3 étoiles. Sophie Blanc gère les réponses.'},
  {date:'Ven',icon:'🏆',titre:'Résultats semaine',txt:'CA semaine : 9 120 € — objectif dépassé ! Top vendeur : Marco Pellini avec 2 340 € de ventes perso.'},
  {date:'Ven',icon:'📅',titre:'Planning semaine prochaine',txt:'Réunion équipe lundi 9h. Formation e-commerce mercredi. Inventaire partiel vendredi après-midi.'},
  {date:'Sam',icon:'🎉',titre:'Soirée fidélisation',txt:'La soirée clients du mois dernier a généré 4 200 € de commandes. 18 clients présents, 12 ont repassé commande.'},
  {date:'Sam',icon:'💡',titre:'Idée du moment',txt:'Nina Chevalier propose un pack rentrée sportive : basket + t-shirt + gourde. Réflexion en cours.'},
];
// Lot 3a (18/12/2026, décision de Pascal) : « titre » = intitulé de poste UNIQUE du profil,
// affiché partout (barre latérale, en-tête, fiche de poste, organigramme). Clés : profil,
// option ou niveau (règle de js/habillage.js : profil → option → niveau → defaut).
LABORO_CONFIG.postes = {
  '2NDE': {
    titre: 'Stagiaire découverte des métiers de la relation client',
    dept: 'Découverte — Showroom & Prospection B2B',
    manager: {nom:'Romain Sauzet', role:'Responsable Showroom & Commercial', couleur:'#6B4FA0', initiales:'RS'},
    pdg: {nom:'Pascal Berruelle', role:'PDG — LABORO Sport & Outdoor', couleur:'var(--th-principal)', initiales:'PB'},
    autre_dir: {nom:'Nina Chevalier', role:'Commerciale B2B — Prospection', couleur:'#0891B2', initiales:'NC'},
    autre_dir2: {nom:'Marco Pellini', role:'Responsable Satisfaction Client', couleur:'#1D9E75', initiales:'MP'},
    pairs: ['Léo Girard','Manon Lefèvre'],
    missions_principales: [
      "Découvrir les métiers de la vente et de la relation client en showroom",
      "Observer les techniques d'accueil et de prospection B2B",
      "Participer aux tâches simples du quotidien commercial",
      "Se familiariser avec les outils LABORO (LABORO Connect, catalogue)",
      "Construire son projet d'orientation entre les options AGEC et PVOC",
    ],
    competences_cles: [
      "Posture professionnelle de base (ponctualité, tenue, communication)",
      "Techniques d'accueil et d'écoute active",
      "Repérage des différents métiers de l'entreprise",
      "Utilisation simple des outils numériques LABORO",
      "Travail en équipe et respect des consignes",
    ],
    conditions: "Stage d'observation et de découverte · Showroom Évry-Courcouronnes (91) · Rattaché(e) à Romain Sauzet"
  },
  'AGEC': {
    titre: 'Conseiller(ère) de vente — Showroom & E-commerce',
    couleur_vous: '#1D9E75',   // lot 6b : couleur de « Vous » dans l'organigramme
    dept: 'Showroom & E-commerce',
    manager: {nom:'Romain Sauzet', role:'Responsable Showroom & Commercial', couleur:'#6B4FA0', initiales:'RS'},
    pdg: {nom:'Pascal Berruelle', role:'PDG — LABORO Sport & Outdoor', couleur:'var(--th-principal)', initiales:'PB'},
    autre_dir: {nom:'Nina Chevalier', role:'Commerciale B2B — Prospection', couleur:'#0891B2', initiales:'NC'},
    autre_dir2: {nom:'Marco Pellini', role:'Responsable Satisfaction Client', couleur:'#1D9E75', initiales:'MP'},
    pairs: ['Alex Moreau','Jade Fontaine'],
    missions_principales: [
      "Accueillir et conseiller les clients au showroom d'Évry",
      "Assurer les ventes en ligne sur laboro-sport.fr",
      "Gérer et optimiser l'espace commercial (merchandising, stocks)",
      "Participer aux opérations commerciales et animations",
      "Contribuer à la fidélisation de la clientèle",
    ],
    competences_cles: [
      "Maîtrise des techniques de vente et de découverte des besoins",
      "Gestion des stocks et approvisionnements",
      "Merchandising et implantation des produits",
      "Utilisation des outils digitaux (site e-commerce, réseaux sociaux)",
      "Traitement des réclamations et suivi SAV",
    ],
    conditions: "CDI · Temps plein · Showroom Évry-Courcouronnes (91) · Rattaché(e) à Romain Sauzet"
  },
  'PVOC': {
    titre: 'Commercial(e) terrain',
    couleur_vous: '#0891B2',   // lot 6b : couleur de « Vous » dans l'organigramme
    dept: 'Prospection & Vente B2B',
    manager: {nom:'Nina Chevalier', role:'Responsable Commercial B2B', couleur:'#0891B2', initiales:'NC'},
    pdg: {nom:'Pascal Berruelle', role:'PDG — LABORO Sport & Outdoor', couleur:'var(--th-principal)', initiales:'PB'},
    autre_dir: {nom:'Romain Sauzet', role:'Responsable Showroom & Commercial', couleur:'#6B4FA0', initiales:'RS'},
    autre_dir2: {nom:'Marco Pellini', role:'Responsable Satisfaction Client', couleur:'#1D9E75', initiales:'MP'},
    pairs: ['Théo Vasseur','Camille Dumas'],
    missions_principales: [
      "Prospecter et développer un portefeuille de clients professionnels (CSE, clubs, mairies)",
      "Conduire des entretiens de vente en face-à-face et par téléphone",
      "Élaborer et suivre les devis et propositions commerciales",
      "Fidéliser les clients existants et détecter de nouvelles opportunités",
      "Alimenter et mettre à jour LABORO Connect",
    ],
    competences_cles: [
      "Techniques de prospection multicanale (phoning, e-mailing, LinkedIn)",
      "Négociation et traitement des objections",
      "Élaboration de propositions commerciales",
      "Gestion du portefeuille clients et suivi des relances",
      "Reporting et analyse des performances commerciales",
    ],
    conditions: "CDI · Terrain + télétravail · Secteur Essonne (91) · Véhicule fourni · Rattaché(e) à Nina Chevalier"
  }
};
LABORO_CONFIG.agenda = [
    'Inventaire annuel du showroom cette semaine.',
    'Salon ISPO Munich — LABORO y participe.',
    'Operation Printemps — -15% sur les chaussures trail.',
    'Semaine du sport scolaire — LABORO partenaire.',
    'Collections ete Running et Fitness disponibles.',
    'Forum associations sportives de l Essonne.',
    'Bilan semestriel LABORO — resultats communiques.',
    'Rentree sportive — promotions clubs en cours.',
    'Rentree scolaire — LABORO equipe les lycees pro.',
    'Salon Mondial du Sport Paris — octobre.',
    'Black Friday LABORO — -20% sur tout le catalogue.',
    'Cadeaux entreprise et CSE — commandes ouvertes.'
  ];

// ═══ Messages du tuteur (lot 3b du « modèle de diplôme », 18/12/2026) ═══
// Textes du bloc « Message de ton responsable » du tableau de bord élève, recopiés à
// l'identique depuis js/app.js. Rangés par SITUATION, puis par PROFIL, OPTION ou NIVEAU (règle de
// js/habillage.js : profil exact → option → niveau → defaut), À L'INTÉRIEUR de chaque
// situation. Situations, dans l'ordre
// où le moteur les teste (la première qui s'applique ET qui a un texte l'emporte) :
//   premiere_connexion  : aucune mission faite ni en attente
//   missions_en_attente : au moins 2 missions en attente de correction
//   moyenne_faible      : au moins 3 missions validées, moyenne < 10
//   moyenne_forte       : au moins 3 missions validées, moyenne ≥ 15
//   sprint_final        : Terminale, de mars à décembre
//   periodes            : sinon, message selon le mois de l'ANNÉE SCOLAIRE (0 = septembre)
// « de » : qui parle — "responsable" ou "tutrice" (LABORO_CONFIG.personnages).
// Variables remplacées par le moteur : {nom_court} {resp_nom} {resp_poste}
// {tutrice_nom} {tutrice_poste} {att} (missions en attente) {moy} (moyenne) {done} (validées).
// 18/12/2026 : message « missions_en_attente » de la 2nde ajouté (texte choisi par Pascal).
LABORO_CONFIG.messages_tuteur = {
  premiere_connexion: {
    "2nde": { de: "responsable", texte: "Bienvenue chez {nom_court} ! Je suis {resp_nom}, {resp_poste}. Cette année tu vas découvrir nos métiers — la vente, la relation client, la gestion commerciale. Commence par explorer — lis bien la ressource avant chaque mission." },
    "AGEC": { de: "responsable", texte: "Bienvenue dans l'équipe {nom_court} ! Je suis {resp_nom}, {resp_poste}. Ta première mission t'attend — lis bien la ressource avant de te lancer. C'est comme ça qu'on progresse ici." }
  },
  missions_en_attente: {
    "2nde": { de: "responsable", texte: "{att} missions envoyées, en attente de correction — c'est du bon travail ! Pendant que je les regarde, tu peux commencer la mission suivante. Pense à bien lire la ressource avant de te lancer." },
    "AGEC": { de: "responsable", texte: "Tu as {att} mission(s) en attente de correction — c'est bien, tu avances ! En attendant les retours, profite pour relire tes réponses et voir ce que tu ferais différemment. C'est comme ça qu'on devient meilleur." }
  },
  moyenne_faible: {
    "2nde": { de: "responsable", texte: "Ta moyenne est à {moy}/20. Ce n'est pas une catastrophe, mais il faut se retrousser les manches. Lis bien les ressources avant chaque mission — elles contiennent les clés pour progresser." },
    "AGEC": { de: "responsable", texte: "Ta moyenne est à {moy}/20 pour l'instant. Ce n'est pas là où on veut être. Je te conseille de relire les ressources avant de répondre — elles contiennent tout ce qu'il faut. Tu peux le faire, j'en suis sûr(e)." }
  },
  moyenne_forte: {
    "2nde": { de: "responsable", texte: "Moyenne à {moy}/20 — félicitations ! Tu montres déjà de vraies qualités professionnelles. Continue à t'investir comme ça." },
    "AGEC": { de: "responsable", texte: "Excellente moyenne à {moy}/20 ! C'est exactement le niveau qu'on attend d'un(e) conseiller(ère) de vente chez {nom_court}. Continue comme ça — les meilleures opportunités vont aux meilleurs. Bravo." }
  },
  sprint_final: {
    "AGEC": { de: "responsable", texte: "On entre dans la dernière ligne droite ! Tes épreuves approchent. Tout ce qu'on a travaillé sur LABORO — merchandising, gestion des stocks, animation commerciale — c'est exactement ce qui sera évalué. Donne tout ce que tu as." }
  },
  periodes: {
    "2nde": { de: "responsable", textes: [
      { debut: 0, fin: 1, texte: "Bienvenue chez {nom_court} ! Commence par explorer — lis bien la ressource avant chaque mission." },
      { debut: 2, fin: 4, texte: "Tu pars bientôt en stage. Sois curieux(se), observe comment l'entreprise fonctionne. Compare avec ce qu'on fait ici." },
      { debut: 5, fin: 7, texte: "Bienvenue de retour ! Reprends LABORO avec ton nouveau regard professionnel." },
      { debut: 8, fin: 11, texte: "Belle première année ! Tu repars avec de vraies bases professionnelles. Bonnes vacances !" }
    ] },
    "AGEC": { de: "responsable", textes: [
      { debut: 0, fin: 2, texte: "Bonne semaine ! Chaque mission que tu fais sur LABORO te rapproche du niveau attendu en épreuve. Continue." },
      { debut: 3, fin: 5, texte: "Tu pars bientôt en stage. Observe comment le conseil et la vente se passent dans ton entreprise — compare avec LABORO." },
      { debut: 6, fin: 8, texte: "Content(e) de te retrouver ! Reprends LABORO là où tu t'étais arrêté(e)." },
      { debut: 9, fin: 11, texte: "{done} missions validées cette année — du bon travail. Profite de l'été pour consolider." }
    ] }
  }
};

// ═══ Postures (lot 3c du « modèle de diplôme », 18/12/2026) ═══
// Libellé affiché selon le SCORE LABORO de l'élève (/100) : tableau de bord de l'élève
// (sous son nom) et Vue classe de l'enseignant (colonne Posture, export). UNE SEULE SOURCE.
// Rangées par profil, option ou niveau (règle de js/habillage.js : profil exact → option →
// niveau → defaut). Chaque liste : 5 paliers { min, max, label, emoji } couvrant 0 à 100.
// Remplace l'ancienne rubrique « score » de ce fichier, qui n'était lue par aucune ligne du moteur.
// « defaut » : 2nde et tout profil sans liste propre.
LABORO_CONFIG.postures = {
  "defaut": [
    { min: 0, max: 24, label: "Nouveau collaborateur", emoji: "🌱" },
    { min: 25, max: 49, label: "Équipier commercial", emoji: "📋" },
    { min: 50, max: 74, label: "Conseiller de vente", emoji: "💼" },
    { min: 75, max: 89, label: "Commercial confirmé", emoji: "🏆" },
    { min: 90, max: 100, label: "Expert LABORO", emoji: "⭐" }
  ],
  "AGEC": [
    { min: 0, max: 24, label: "Nouveau collaborateur", emoji: "🌱" },
    { min: 25, max: 49, label: "Équipier commercial", emoji: "📋" },
    { min: 50, max: 74, label: "Conseiller de vente", emoji: "💼" },
    { min: 75, max: 89, label: "Animateur commercial", emoji: "🏆" },
    { min: 90, max: 100, label: "Expert LABORO", emoji: "⭐" }
  ]
};

// ═══ Accueil de l'élève, écran 3 (lot 4d du « modèle de diplôme », 18/12/2026) ═══
// Textes recopiés à l'identique depuis js/auth.js. Rangés par profil / option / niveau / defaut
// (règle de js/habillage.js). « modele » choisit la mise en page du moteur :
//   decouverte : 3 étapes illustrées (surtitre, titre, sous_titre, etapes[{titre, texte}])
//   etapes     : 3 étapes numérotées (titre, sous_titre, etapes)
//   epreuves   : les épreuves du diplôme (data/diplome.js, titre_court/contenu) — titre, sous_titre,
//                prefixe_epreuve, conseil_portfolio (affiché seulement si le profil a un portfolio)
// Variable : {nom_court}. Sans entrée pour un profil, le moteur utilise des textes neutres.
LABORO_CONFIG.accueil = {
  "2nde": {
    "modele": "decouverte",
    "surtitre": "Mode d'emploi",
    "titre": "Comment ça fonctionne ?",
    "sous_titre": "3 étapes simples pour chaque mission.",
    "etapes": [
      {
        "titre": "📚 Tu apprends la notion",
        "texte": "Chaque mission commence par une ressource courte. Lis-la — elle contient tout ce qu'il faut savoir."
      },
      {
        "titre": "✍️ Tu réponds aux questions",
        "texte": "Des situations réelles chez {nom_court} — tu observes, tu identifies, tu complètes. C'est guidé."
      },
      {
        "titre": "⭐ Tu progresses",
        "texte": "Ton enseignant valide tes réponses. Tu montes en compétences et tu débloques de nouvelles missions."
      }
    ]
  },
  "1ere": {
    "modele": "etapes",
    "titre": "Comment ça fonctionne ?",
    "sous_titre": "Tu connais déjà les bases. Cette année on va plus loin — missions plus complexes, contextes B2B, gestion de la relation client.",
    "etapes": [
      {
        "titre": "📚 Lis la ressource",
        "texte": "Chaque mission inclut la méthode. Lis-la avant d'agir — même si tu penses connaître."
      },
      {
        "titre": "✍️ Produis en autonomie",
        "texte": "Les questions de 1ère demandent de vrais arguments, des calculs, des analyses. Pas de QCM."
      },
      {
        "titre": "⭐ Progresse et monte en compétences",
        "texte": "Ton score et ton niveau de maîtrise sont suivis par ton enseignant. Vise le niveau Professionnel compétent ou Professionnel performant."
      }
    ]
  },
  "term": {
    "modele": "epreuves",
    "titre": "Prêt(e) pour les CCF ?",
    "sous_titre": "Cette année, tu passes tes épreuves de certification. LABORO t'y prépare directement.",
    "prefixe_epreuve": "Sous-épreuve",
    "conseil_portfolio": "<strong>Ton portfolio LABORO</strong> reprend exactement les compétences et critères des grilles CCF. Génère-le depuis ton espace avant chaque épreuve."
  }
};

// ═══ Message à un élève dont le profil n'a pas de portfolio (lot 4d, 18/12/2026) ═══
// Texte recopié à l'identique depuis js/portfolio.js. Même règle de recherche. Sans entrée :
// texte neutre du moteur (« Le portfolio n'est pas prévu à ton niveau… »).
LABORO_CONFIG.portfolio_indisponible = {
  "2nde": "Le portfolio CCF sera disponible à partir de la 1ère. En 2nde, tu découvres les trois univers (accueil, vente, prospection) : ta progression est enregistrée et nourrira ton portfolio plus tard."
};
// « badge » des niveaux (lot 4d) : texte du badge en haut de l'écran, s'il diffère du « label ».
