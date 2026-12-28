import type { Company, PageContent } from "./types";

const section = (title: string, body: string) => ({ title, body });
const pages: PageContent[] = [
  {
    slug: "solutions",
    title: "Des enjeux métier aux solutions concrètes.",
    eyebrow: "IA et solutions d’entreprise",
    intro:
      "Associer intelligence artificielle, logiciels et mise en œuvre à vos priorités européennes.",
    sections: [
      section(
        "Partir des usages",
        "Identifier les tâches, les décisions et les échanges qui pourraient bénéficier d’une automatisation. Définir les objectifs avant de sélectionner un outil.",
      ),
      section(
        "Connecter les bonnes capacités",
        "Associer les outils de recrutement, la voix ou les logiciels sur mesure aux systèmes existants. Préciser les accès et les responsabilités.",
      ),
      section(
        "Du pilote aux opérations",
        "Préparer le déploiement, la formation et le support. Convenir des critères d’acceptation et des interventions humaines nécessaires.",
      ),
    ],
  },
  {
    slug: "technology",
    title: "Une technologie qui relie l’ensemble.",
    eyebrow: "Services technologiques",
    intro:
      "La valeur d’un logiciel vient de son adéquation avec vos équipes, vos processus et vos systèmes.",
    sections: [
      section(
        "Logiciels et intégration",
        "Étudier les applications web, les processus métier, les API et les intégrations à partir d’un périmètre défini.",
      ),
      section(
        "Mise en œuvre de l’IA",
        "Évaluer la qualité des données, les limites des modèles et les besoins de contrôle humain avant le déploiement.",
      ),
      section(
        "Cloud et opérations",
        "Définir les environnements, les mises en production et le support. Les lieux d’hébergement et les engagements sont précisés pour chaque mission.",
      ),
    ],
  },
  {
    slug: "industries",
    title: "Comprendre votre métier pour mieux construire.",
    eyebrow: "Secteurs",
    intro:
      "Les décisions technologiques commencent par une compréhension des équipes et des processus.",
    sections: [
      section(
        "Recrutement et RH",
        "Relier la présélection et les entretiens tout en définissant le contrôle humain, l’information des candidats et l’accessibilité.",
      ),
      section(
        "Services professionnels",
        "Explorer la gestion des appels, la prise de rendez-vous et les tâches administratives liées à la relation client.",
      ),
      section(
        "Ventes et opérations client",
        "Définir la qualification des prospects, les transferts et la gestion des données avant toute automatisation.",
      ),
      section(
        "Gestion d’entreprise",
        "Étudier les intégrations et les futurs outils CRM, ERP et comptabilité. Ces produits sont en développement.",
      ),
    ],
  },
  {
    slug: "about",
    title: "Une perspective européenne. Des expertises connectées.",
    eyebrow: "À propos d’Aryvart",
    intro:
      "Aryvart est l’entreprise française d’un écosystème technologique reliant la France, les États-Unis et l’Inde.",
    sections: [
      section(
        "Une présence européenne",
        "Aryvart accompagne les échanges commerciaux européens autour de l’IA, des logiciels et des solutions d’entreprise.",
      ),
      section(
        "Des produits indépendants",
        "Easy Interviewer, Email Validation, AI Sales Calling et AI Receptionist conservent leur identité propre.",
      ),
      section(
        "Des responsabilités explicites",
        "L’entité contractante, l’hébergement, la réalisation et le support sont confirmés dans chaque proposition. La présence régionale ne détermine pas le lieu d’hébergement.",
      ),
    ],
  },
  {
    slug: "partners",
    title: "Construisons un écosystème utile.",
    eyebrow: "Partenariats",
    intro:
      "Explorer les collaborations commerciales, les recommandations et les projets de mise en œuvre.",
    sections: [
      section(
        "Collaboration commerciale",
        "Présentez votre marché, vos clients et vos intérêts pour discuter d’une éventuelle relation de recommandation ou de revente.",
      ),
      section(
        "Collaboration technique",
        "Apportez une expertise d’intégration ou sectorielle sur une opportunité définie. Les responsabilités et les conditions sont convenues avant le démarrage.",
      ),
      section(
        "Engager la conversation",
        "Indiquez votre entreprise, votre zone géographique et le type de collaboration souhaité dans le formulaire de contact.",
      ),
    ],
  },
  {
    slug: "resources",
    title: "De meilleures questions pour mieux décider.",
    eyebrow: "Notes pratiques",
    intro:
      "Des repères pour préparer un projet d’IA ou de logiciel. Ces guides ne sont pas des études de cas clients.",
    sections: [
      section(
        "Avant d’automatiser",
        "Cartographier le processus, son responsable, les systèmes et les exceptions. Choisir un pilote limité et définir les critères de réussite.",
      ),
      section(
        "Évaluer un entretien par IA",
        "Examiner l’expérience candidat, le consentement, l’accessibilité et le contrôle du recruteur. Comprendre les résultats et la conservation des données.",
      ),
      section(
        "Préparer la voix automatisée",
        "Distinguer les appels entrants et sortants. Définir les langues, les transferts, les consentements et les systèmes destinataires.",
      ),
      section(
        "Rédiger un brief d’intégration",
        "Lister les systèmes, les responsables de données, les accès et les volumes. Prévoir les erreurs et les responsabilités opérationnelles.",
      ),
    ],
  },
  {
    slug: "privacy",
    title: "Un point de départ clair pour la confidentialité.",
    eyebrow: "Informations du site",
    intro:
      "Cette notice décrit le fonctionnement technique. Les informations juridiques propres à l’entité doivent être validées avant publication.",
    sections: [
      section(
        "Demandes de contact",
        "Le formulaire recueille le nom, l’e-mail professionnel, l’entreprise, le sujet et le message. Une fois configuré, le service de contact transmet ces éléments à l’opérateur pour réponse. Ne transmettez aucune donnée sensible.",
      ),
      section(
        "Cookies et stockage",
        "Cette version n’ajoute ni outil publicitaire, ni mesure d’audience, ni stockage persistant dans le navigateur. Les prestataires d’hébergement peuvent traiter des données techniques.",
      ),
      section(
        "Vos informations",
        "L’opérateur doit préciser un contact vérifié, l’identité juridique, les durées de conservation et les modalités d’exercice des droits. Sans configuration du service, aucun envoi n’est annoncé comme réussi.",
      ),
    ],
  },
];

export function frenchCompany(company: Company): Company {
  return {
    ...company,
    country: "France · Europe",
    region: "Une perspective européenne. Des possibilités mondiales.",
    headline: "L’intelligence,",
    emphasis: "en action.",
    description:
      "IA, logiciels et technologies d’entreprise. Une perspective européenne pour votre prochaine transformation.",
    primary: "Découvrir nos solutions",
    secondary: "Explorer nos ressources",
    nav: [
      { label: "Solutions", slug: "solutions" },
      { label: "Produits", slug: "products" },
      { label: "Entreprise", slug: "about" },
      { label: "Ressources", slug: "resources" },
    ],
    capabilities: [
      {
        title: "Une IA qui a du sens.",
        description:
          "Relier des produits intelligents aux défis concrets de votre entreprise.",
        href: "solutions",
      },
      {
        title: "Une technologie adaptée.",
        description:
          "Connecter les logiciels, les systèmes et les processus avec méthode.",
        href: "technology",
      },
      {
        title: "Un ancrage européen.",
        description:
          "Un échange régional, soutenu par un écosystème technologique connecté.",
        href: "about",
      },
    ],
    pages,
  };
}

export const frenchProducts = [
  {
    name: "Easy Interviewer",
    category: "Recrutement par IA",
    description:
      "Présélection, entretiens asynchrones et entretiens interactifs par IA.",
    status: "Explore",
    group: "ai",
  },
  {
    name: "Email Validation",
    category: "Intelligence e-mail",
    description: "Validation de listes e-mail et intégration par API.",
    status: "Explore",
    group: "ai",
  },
  {
    name: "AI Sales Calling",
    category: "Voix sortante",
    description:
      "Explorer les appels sortants, la qualification et les suivis commerciaux par IA.",
    status: "Explore",
    group: "ai",
  },
  {
    name: "AI Receptionist",
    category: "Voix entrante",
    description:
      "Explorer la réponse aux appels, les rendez-vous et les transferts.",
    status: "Explore",
    group: "ai",
  },
  {
    name: "CRM",
    category: "Relation client",
    description:
      "Gestion des clients et du pipeline commercial. Produit en développement.",
    status: "In development",
    group: "business",
  },
  {
    name: "ERP & Accounting",
    category: "Gestion d’entreprise",
    description:
      "Processus métier, finances et comptabilité. Produits en développement.",
    status: "In development",
    group: "business",
  },
  {
    name: "BestKaam",
    category: "Place de marché indépendante",
    description:
      "Recrutement en Inde, pour les employeurs et les candidats. Une expérience distincte.",
    status: "Explore",
    group: "marketplace",
  },
] as const;
