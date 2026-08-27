// Contenu base uniquement sur les informations confirmees avec toi.

export const projects = [
  {
    slug: "empire-batiment-plus",
    name: "Empire Bâtiment Plus",
    type: "Mission freelance",
    featured: true,
    summary:
      "Site vitrine et devis en ligne pour une entreprise de BTP à Dakar.",
    problem:
      "L'entreprise avait besoin d'une présence en ligne professionnelle et d'un moyen pour ses clients de demander un devis sans se déplacer.",
    role:
      "Développement full-stack solo : frontend React, API Laravel, base de données MySQL, déploiement.",
    stack: ["React", "Laravel", "MySQL", "Laravel Sanctum", "Tailwind CSS"],
    features: [
      "Formulaire de devis en ligne avec envoi automatique par email",
      "Espace admin pour consulter les demandes de devis (actions valider / supprimer)",
    ],
    challenge: "Configuration et hébergement du nom de domaine .sn.",
    liveUrl: "https://empirebatimentplus.sn/",
    githubUrl: null,
  },
  {
    slug: "touba-pescheria",
    name: "Touba Pescheria",
    type: "Projet entrepreneurial (co-fondateur)",
    featured: true,
    summary:
      "Plateforme e-commerce de vente de produits surgelés (poisson, fruits de mer, volaille).",
    problem:
      "Permettre aux clients d'acheter en ligne sans se déplacer en boutique à Touba.",
    role:
      "Développement full-stack solo : frontend React, API Laravel, base de données MySQL, authentification et rôles.",
    stack: ["React", "Laravel", "MySQL", "Laravel Sanctum", "Tailwind CSS"],
    features: [
      "Catalogue de produits",
      "Achat en ligne",
      "Authentification et gestion des rôles (Sanctum)",
    ],
    challenge: "Domaine .sn et hébergement définitif en cours.",
    liveUrl: "https://touba-pescheria.vercel.app/",
    githubUrl: null,
  },
  {
    slug: "ccak-mouridpro",
    name: "Back-office CCAK",
    type: "Bootcamp MouridPro (projet d'équipe, contexte réel)",
    featured: false,
    summary:
      "Refonte de la partie admin de la plateforme du Complexe Universitaire de Touba (CCAK).",
    problem:
      "Moderniser l'interface d'administration existante de la plateforme CCAK.",
    role: "Membre de l'équipe frontend, développement avec Next.js.",
    stack: ["Next.js"],
    features: [],
    challenge: null,
    liveUrl: "http://back-office.ucak.sn/",
    githubUrl: null,
  },
  {
    slug: "marakhib-immobilier",
    name: "Marakhib Immobilier",
    type: "Projet universitaire (équipe, fictif)",
    featured: false,
    summary:
      "Maquette UI/UX pour une entreprise fictive de vente de biens immobiliers.",
    problem:
      "Concevoir une interface claire et professionnelle pour la vente de biens immobiliers.",
    role: "Design UI/UX avec Adobe XD.",
    stack: ["Adobe XD"],
    features: [],
    challenge: null,
    liveUrl: null,
    githubUrl: null,
  },
]