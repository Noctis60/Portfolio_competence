// ====== DONNÉES : pour ajouter un projet ou une compétence, ajoute un objet ici, rien d'autre. ======
const INIT = "Association présente dans l’inventaire initial.";

const families = [
  {
    name: "Réaliser",
    code: "C1",
    description: "Réaliser un développement d’application",
  },
  {
    name: "Optimiser",
    code: "C2",
    description: "Optimiser des applications informatiques",
  },
  {
    name: "Administrer",
    code: "C3",
    description: "Administrer des systèmes et des réseaux ",
  },
  {
    name: "Gérer",
    code: "C4",
    description: "Gérer les données de l’entreprise",
  },
  {
    name: "Conduire",
    code: "C5",
    description: " Conduire un projet informatique",
  },
  {
    name: "Collaborer",
    code: "C6",
    description: "Collaborer au sein d’une équipe informatique",
  },
];

const skills = [
  {
    id: " AC11.01",
    title: "Implémenter des conceptions simples",
    family: "Réaliser",
    explanation:
      "Transformer une conception simple en programme fonctionnel, en écrivant le code qui répond aux besoins décrits.",
    color: "#7C6EF6",
  },
  {
    id: "AC11.02",
    title: "Élaborer des conceptions simples",
    family: "Réaliser",
    explanation:
      "Structurer une solution avant sa réalisation, à partir d’un besoin et d’objectifs clairement identifiés.",
    color: "#7C6EF6",
  },
  {
    id: "AC11.03",
    title:
      "Faire des essais et évaluer leurs résultats en regard des spécifications",
    family: "Réaliser",
    explanation:
      "Vérifier qu’une réalisation répond aux attentes définies et observer les écarts éventuels.",
    color: "#7C6EF6",
  },
  {
    id: "AC11.04",
    title: "Développer des interfaces utilisateurs",
    family: "Réaliser",
    explanation:
      "Concevoir et réaliser les points d’interaction entre une application et ses utilisateurs.",
    color: "#7C6EF6",
  },
  {
    id: "AC12.01",
    title:
      "Analyser un problème avec méthode (découpage en éléments algorithmiques simples, structure de données...)",
    family: "Optimiser",
    explanation:
      "Décomposer méthodiquement un problème pour identifier les traitements et les données utiles.",
    color: "#35B8A0",
  },
  {
    id: "AC12.02",
    title:
      "Comparer des algorithmes pour des problèmes classiques (tris simples, recherche...)",
    family: "Optimiser",
    explanation:
      "Mettre en regard plusieurs approches algorithmiques selon des critères observables.",
    color: "#35B8A0",
  },
  {
    id: "AC12.03",
    title:
      "Formaliser et mettre en œuvre des outils mathématiques pour l’informatique",
    family: "Optimiser",
    explanation:
      "Mobiliser une formalisation mathématique adaptée pour construire une solution informatique.",
    color: "#35B8A0",
  },
  {
    id: "AC13.01",
    title:
      "Identifier les différents composants (matériels et logiciels) d’un système numérique",
    family: "Administrer",
    explanation:
      "Reconnaître les éléments matériels et logiciels qui composent un système informatique et comprendre le rôle de chacun.",
    color: "#E2C458",
  },
  {
    id: "AC13.02",
    title:
      "Utiliser les fonctionnalités de base d’un système multitâches / multiutilisateurs",
    family: "Administrer",
    explanation:
      "Se servir des fonctions essentielles d’un système d’exploitation où plusieurs programmes et plusieurs utilisateurs coexistent.",
    color: "#E2C458",
  },
  {
    id: "AC13.03",
    title:
      "Mettre en place un système d’exploitation et préparer un environnement de travail prêt pour développer.",
    family: "Administrer",
    explanation:
      "Installer et configurer un système d’exploitation et des outils de développemen",
    color: "#E2C458",
  },
  {
    id: "C13.04",
    title: "Configurer un poste de travail dans un réseau d’entreprise",
    family: "Administrer",
    explanation:
      "Paramétrer un poste pour qu’il fonctionne dans un réseau d’entreprise et accède à ses ressources.",
    color: "#E2C458",
  },
  {
    id: "AC14.01",
    title:
      "Mettre à jour et interroger une base de données relationnelle (en requêtes directes ou à travers une application)",
    family: "Gérer",
    explanation:
      "Ajouter, modifier et consulter des données stockées dans une base relationnelle, directement ou depuis une application.",
    color: "#E8719F",
  },
  {
    id: "AC14.02",
    title: " Visualiser des données",
    family: "Gérer",
    explanation:
      "Présenter des données sous une forme lisible, comme un tableau ou un graphique, pour en dégager des informations.",
    color: "#E8719F",
  },
  {
    id: "AC14.03",
    title:
      " Concevoir une base de données relationnelle à partir d’un cahier des charges",
    family: "Gérer",
    explanation:
      "Définir la structure d’une base de données relationnelle à partir des besoins exprimés dans un cahier des charges.",
    color: "#E8719F",
  },
  {
    id: " AC15.01",
    title: "Appréhender les besoins du client et de l'utilisateur",
    family: "Conduire",
    explanation:
      "Comprendre ce qu’attendent le client et les utilisateurs pour orienter les choix de réalisation.",
    color: "#9BCB5B",
  },
  {
    id: " AC15.02",
    title: " Mettre en place les outils de gestion de projet",
    family: "Conduire",
    explanation:
      "Utiliser des outils pour planifier, répartir et suivre le travail d’un projet.",
    color: "#9BCB5B",
  },
  {
    id: "AC15.03",
    title:
      " Identifier les acteurs et les différentes phases d’un cycle de développement",
    family: "Conduire",
    explanation:
      "Repérer les rôles des différents acteurs et les étapes qui structurent le développement d’un logiciel.",
    color: "#9BCB5B",
  },
  {
    id: "AC16.01",
    title: "Appréhender l’écosystème numérique",
    family: "Collaborer",
    explanation:
      "Situer son travail dans l’ensemble du monde numérique : entreprises, métiers, technologies et usages.",
    color: "#CC7FDB",
  },
  {
    id: "AC16.02",
    title:
      " Découvrir les aptitudes requises selon les différents secteurs informatiques",
    family: "Collaborer",
    explanation:
      "Connaître les qualités et les savoir-faire attendus dans les différents secteurs de l’informatique.",
    color: "#CC7FDB",
  },
  {
    id: " AC16.03",
    title:
      "Identifier les statuts, les fonctions et les rôles de chaque membre d’une équipe pluridisciplinaire",
    family: "Collaborer",
    explanation:
      "Distinguer les fonctions et les rôles des membres d’une équipe aux profils variés, et comprendre comment ils collaborent.",
    color: "#CC7FDB",
  },
  {
    id: " AC16.04",
    title:
      " Acquérir les compétences interpersonnelles pour travailler en équipe",
    family: "Collaborer",
    explanation:
      "Développer la communication, l’écoute et la coopération nécessaires pour travailler efficacement en groupe.",
    color: "#CC7FDB",
  },
];

const projects = [
  {
    id: "budgetetu",
    name: "BudgetEtu",
    short: "Gérer simplement ses revenus et dépenses étudiantes.",
    category: "Application web",
    description:
      "Application web destinée aux étudiants permettant de gérer leurs revenus et leurs dépenses.",
    features: [
      "Saisie des revenus",
      "Saisie des dépenses",
      "Calcul automatique du solde",
      "Calcul du total des revenus",
      "Calcul du total des dépenses",
      "Affichage des opérations sous forme de tableau",
      "Filtrage entre revenus, dépenses et toutes les opérations",
    ],
    technologies: [],
    associations: [
      {
        skill: "AC11.02",
        status: "renseignée",
        note: "Association présente dans l’inventaire initial.",
      },
      {
        skill: "AC11.03",
        status: "renseignée",
        note: "Association présente dans l’inventaire initial.",
      },
      {
        skill: "AC11.04",
        status: "renseignée",
        note: "L’application comporte une interface de saisie, de calcul et de filtrage.",
      },
    ],
    accent: "#7C6EF6",
    index: "01",
  },
  {
    id: "database",
    name: "Création d’une base de données",
    short: "Concevoir une base de données à l’aide de MariaDB.",
    category: "Bases de données",
    description: "Création d’une base de données à l’aide de MariaDB.",
    features: [],
    technologies: ["MariaDB"],
    associations: [],
    accent: "#E6A85C",
    index: "02",
  },
  {
    id: "vm",
    name: "Création d’une VM",
    short: "Créer une machine virtuelle utilisant Ubuntu.",
    category: "Systèmes et virtualisation",
    description: "Création d’une machine virtuelle utilisant Ubuntu.",
    features: [],
    technologies: ["Ubuntu"],
    associations: [],
    accent: "#D97860",
    index: "03",
  },
  {
    id: "orderpilot",
    name: "OrderPilot",
    short: "Site vitrine d’un logiciel SaaS B2B de suivi de commande.",
    category: "Développement web / Projet entrepreneurial",
    description:
      "Création d’un site web vitrine destiné à présenter OrderPilot, un logiciel SaaS B2B de suivi de commande client.",
    features: [],
    technologies: [],
    associations: [
      {
        skill: "AC11.02",
        status: "renseignée",
        note: "Association présente dans l’inventaire initial.",
      },
      {
        skill: "AC11.03",
        status: "renseignée",
        note: "Association présente dans l’inventaire initial.",
      },
      {
        skill: "AC11.04",
        status: "renseignée",
        note: "Le projet porte sur la réalisation d’un site vitrine.",
      },
    ],
    accent: "#4B8DFF",
    index: "04",
  },
  {
    id: "calculator",
    name: "Calculatrice en Python",
    short: "Développer une calculatrice en Python.",
    category: "Programmation / Algorithmique",
    description: "Développement d’une calculatrice en Python.",
    features: [],
    technologies: ["Python"],
    associations: [
      {
        skill: "AC12.01",
        status: "renseignée",
        note: "Association présente dans l’inventaire initial.",
      },
      {
        skill: "AC12.02",
        status: "à confirmer",
        note: "Aucun élément ne démontre encore qu’une comparaison d’algorithmes a été effectuée.",
      },
      {
        skill: "AC12.03",
        status: "renseignée",
        note: "Association présente dans l’inventaire initial.",
      },
    ],
    accent: "#35B8A0",
    index: "05",
  },
];
