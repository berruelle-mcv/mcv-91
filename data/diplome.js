// ================================================
//   LABORO Sport & Outdoor — Structure du diplôme (Bac Pro MCV)
//   Lot 1 du « modèle de diplôme » (10/12/2026) : PHOTOGRAPHIE EXACTE de ce que
//   le moteur fait aujourd'hui, sans rien inventer. Ce fichier n'est encore lu
//   par AUCUNE fonction de la plateforme : seul js/diplome-verif.js le compare
//   aux données (console du navigateur, préfixe [DIPLOME]).
//
//   Ici : la STRUCTURE (niveaux, options, profils, blocs, compétences, paliers,
//   épreuves). L'HABILLAGE (postes, messages du tuteur, postures, noms) reste
//   dans data/univers.js.
//
//   ⚠️ Les codes de compétences sont ceux déjà enregistrés dans les
//   progressions des élèves : ne jamais les changer.
//   Particularité de cet univers : le bloc 2 est codé C2.1 / C2.1b / C2.2 / C2.3
//   (LABORO Auto : C2.1 / C2.2 / C2.3 / C2.4) — voir « code_officiel ».
// ================================================
const DIPLOME = {
  id: "bacpro-mcv",
  nom: "Bac Pro Métiers du Commerce et de la Vente",
  version: "2026-12-10",

  niveaux: [
    { id: "2nde", label: "Seconde",   ordre: 1 },
    { id: "1ere", label: "Première",  ordre: 2 },
    { id: "term", label: "Terminale", ordre: 3, derniere_annee: true }   // lot 4c (décision de Pascal, 18/12/2026) : dernière année du cursus → accueil des épreuves, messages de fin de parcours
  ],

  // Mêmes identifiants que LABORO_CONFIG.options (data/univers.js)
  options: [
    { id: "AGEC", bloc: "G4A" },
    { id: "PVOC", bloc: "G4B" }
  ],

  // Profils = valeur de la classe de l'élève (CU.classe), attribuée par le serveur
  // (codes_classes) — mêmes identifiants que LABORO_CONFIG.niveaux.
  //   missions   : listes de data/missions.js mises bout à bout (dashboard.js) ;
  //                une liste absente est ignorée
  //   filtres    : menu « compétence » de Mes missions (app.js, updateFiltreComp)
  //   portfolio  : bouton « Générer mon portfolio » (auth.js)
  //   reflexivite: question de réflexivité affichée si la mission en a une (missions.js)
  //   prepa_e2   : espace « Préparation E2 » visible (auth.js)
  // 12/12/2026 (lot « structure des univers », décision de Pascal) : profils 1ere-PVOC et
  // Term-PVOC retirés de MCV — l'option PVOC est portée par LABORO Auto. Les missions PVOC
  // restent dans la banque enseignant.
  profils: [
    { id: "2nde",      niveau: "2nde", option: null,   missions: ["MISSIONS_2NDE"],
      filtres: ["C1", "C2", "C3", "ACC"], portfolio: false, reflexivite: false, prepa_e2: null },
    { id: "1ere-AGEC", niveau: "1ere", option: "AGEC", missions: ["MISSIONS_AGEC_1"],
      filtres: ["C1", "C2", "C3", "C4A"], portfolio: true, reflexivite: true, prepa_e2: null },
    { id: "Term-AGEC", niveau: "term", option: "AGEC", missions: ["MISSIONS_AGEC_T"],
      filtres: ["C1", "C2", "C3", "C4A"], portfolio: true, reflexivite: true, prepa_e2: "AGEC" }
  ],

  // Blocs : « filtre » = préfixe des codes de missions du bloc (menu Mes missions)
  // libelle_menu (lot 4d, 18/12/2026) : intitulé dans le menu « compétence » de Mes missions
  blocs: [
    { id: "G1",  label: "Conseiller et vendre", filtre: "C1", libelle_menu: "Bloc 1 — Conseiller et vendre" },
    { id: "G2",  label: "Suivre les ventes", filtre: "C2", libelle_menu: "Bloc 2 — Suivre les ventes" },
    { id: "G3",  label: "Fidéliser la clientèle et développer la relation client", filtre: "C3", libelle_menu: "Bloc 3 — Fidéliser la clientèle et développer la relation client" },
    { id: "G4A", label: "Animer et gérer l'espace commercial", filtre: "C4A", libelle_menu: "Bloc 4A — Animer et gérer l'espace commercial", option: "AGEC" },
    { id: "G4B", label: "Prospecter et valoriser l'offre commerciale", filtre: "B4", libelle_menu: "Bloc 4B — Prospecter et valoriser l'offre commerciale", option: "PVOC" }
  ],

  // Compétences de la grille (data/competences.js, COMP) et code du référentiel
  competences: [
    { code: "C1.1",  bloc: "G1",  code_officiel: "C1.1" },
    { code: "C1.2",  bloc: "G1",  code_officiel: "C1.2" },
    { code: "C1.3",  bloc: "G1",  code_officiel: "C1.3" },
    { code: "C2.1",  bloc: "G2",  code_officiel: "C2.1" },
    { code: "C2.1b", bloc: "G2",  code_officiel: "C2.2" },
    { code: "C2.2",  bloc: "G2",  code_officiel: "C2.3" },
    { code: "C2.3",  bloc: "G2",  code_officiel: "C2.4" },
    { code: "C3.1",  bloc: "G3",  code_officiel: "C3.1" },
    { code: "C3.2",  bloc: "G3",  code_officiel: "C3.2" },
    { code: "C3.3",  bloc: "G3",  code_officiel: "C3.3" },
    { code: "G4A",   bloc: "G4A", code_officiel: "C4A" },
    { code: "G4B",   bloc: "G4B", code_officiel: "C4B" }
  ],

  // Codes portés par les missions et regroupés dans la grille (app.js, gUD) :
  // la grille garde le meilleur niveau.
  sous_competences: {
    "C2.1b": "C2.1",
    "C4A.1": "G4A", "C4A.2": "G4A", "C4A.3": "G4A",
    "B4.1": "G4B", "B4.2": "G4B", "B4.3": "G4B", "B4.4": "G4B", "B4.5": "G4B"
  },

  // Compétences hors blocs d'épreuve
  transversales: [
    { code: "ACC", label: "Accueil — Seconde", profils: ["2nde"], coef: 1 }   // coef : poids dans le score LABORO (lot 4b)
  ],

  // Paliers des missions. Le palier 4 n'apparaît que dans les listes de Terminale.
  paliers: [1, 2, 3, 4],
  palier_reserve: { 4: "term" },

  // Valeurs du champ « option » des missions
  options_missions: ["commun", "2nde", "AGEC", "PVOC"],

  // Épreuves (portfolio.js). E2 : bloc de l'option de l'élève ; « G4 » = bloc 4
  // sans distinction d'option (univers à option unique).
  // Lot 4b (18/12/2026) : épreuves lues par le moteur (profil.js) pour le SCORE LABORO
  // (poids d'une mission = coef de l'épreuve de son bloc ; compétence transversale : son « coef »),
  // le PORTFOLIO (titre, coef, blocs ; bloc 4 selon l'option via blocs_par_option) et l'ACCUEIL
  // de Terminale (titre_court + contenu, pour les épreuves qui en ont). Un autre diplôme décrit
  // ici SES épreuves : le moteur ne connaît aucun nom d'épreuve ni aucun coefficient.
  //   texte_coef : texte du coefficient dans le portfolio ({coef} remplacé) ; défaut « Coef. {coef} »
  epreuves: [
    { id: "E31", label: "Vente-conseil (bloc 1 · Conseiller et vendre)", coef: 3, mode: "CCF", blocs: ["G1"], titre_court: "Conseiller et vendre", contenu: "Veille commerciale · Réalisation de la vente · Exécution de la vente · Communication" },
    { id: "E32", label: "Suivi des ventes (bloc 2 · Suivre les ventes)", coef: 2, mode: "CCF", blocs: ["G2"], titre_court: "Suivre les ventes", contenu: "Suivi commande · Services associés · Réclamations · Satisfaction client" },
    { id: "E33", label: "Fidélisation de la clientèle et développement de la relation client (bloc 3)", coef: 3, mode: "CCF", blocs: ["G3"], titre_court: "Développer la relation client", contenu: "Information client · Actions de fidélisation · Évaluation" },
    { id: "E2",  label: "Bloc 4 · épreuve écrite ponctuelle (hors CCF)", coef: 4, mode: "ponctuel", texte_coef: "Bloc 4 · coef. {coef} · épreuve écrite ponctuelle (hors CCF)",
      blocs_par_option: { AGEC: ["G4A"], PVOC: ["G4B"] }, blocs: ["G4A", "G4B"] }  // « G4 » retiré le 20/12/2026 (bloc inexistant dans MCV, sans effet)
  ]
};
