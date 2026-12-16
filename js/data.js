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
];

const skills = [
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
