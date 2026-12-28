import type { Locale } from "./types";
export const contactInterests = [
  "solutions",
  "technology",
  "products",
  "partners",
] as const;
export const messages = {
  en: {
    skip: "Skip to content",
    contact: "Let’s talk",
    menu: "Menu",
    close: "Close menu",
    expertise: "What we bring",
    capabilities: "Practical expertise.\nConnected thinking.",
    portfolio: "The product ecosystem",
    portfolioTitle: "Independent products.\nShared ambition.",
    portfolioIntro:
      "Explore a portfolio of AI tools and business software. Each product has its own focus, brand and customer journey.",
    allProducts: "Explore the portfolio",
    explore: "Explore",
    approach: "How we work",
    approachTitle: "Progress starts with\nthe right conversation.",
    approachSteps: [
      {
        title: "Understand the opportunity",
        body: "Your goals, your systems and the people doing the work. We start with context.",
      },
      {
        title: "Define a focused next step",
        body: "Align on a product, a pilot or an implementation with clear responsibilities.",
      },
      {
        title: "Build for the way you work",
        body: "Connect the technology, plan the handover and agree how success is reviewed.",
      },
    ],
    ctaTitle: "What’s your next move?",
    ctaBody:
      "Bring us a challenge, an idea or a question. Let’s find a useful place to start.",
    footerLine: "Connected companies. Independent perspectives.",
    company: "Company",
    connect: "Connect",
    ecosystem: "Our ecosystem",
    privacy: "Privacy information",
    rights: "All rights reserved.",
    back: "Back to home",
    read: "Explore our approach",
    nav: {
      solutions: "Solutions",
      products: "Products",
      about: "Company",
      resources: "Insights",
      technology: "Technology",
    },
    contactTitle: "Let’s make the next step count.",
    contactIntro:
      "Tell us what you have in mind. Your enquiry will be directed to this regional team.",
    name: "Your name",
    email: "Work email",
    organisation: "Company",
    interest: "I’m interested in",
    message: "What would you like to explore?",
    select: "Select an area",
    send: "Send enquiry",
    sending: "Sending…",
    required:
      "All fields are required. Do not include sensitive personal information.",
    consent:
      "I have read the privacy information and agree to be contacted about this enquiry.",
    options: [
      "AI solutions",
      "Software & integration",
      "Product enquiry",
      "Partnerships",
    ],
    success: "Your enquiry has been delivered. Thank you for getting in touch.",
    unavailable:
      "Enquiry delivery is not available yet. Please try again after the operator configures the contact service.",
    failure:
      "We could not send your enquiry. Please check your entries and try again.",
    productRequest: "Discuss this product",
    development: "In development",
    filterAll: "All products",
    filterAI: "AI products",
    filterBusiness: "Business software",
    filterMarketplace: "Marketplace",
    contactNote:
      "Commercial terms, availability and delivery arrangements are confirmed for each enquiry.",
    networkLabel: "Connected regional expertise",
    networkCaption: "France · United States · India",
    frenchReview: "French edition · Content under review",
  },
  fr: {
    skip: "Aller au contenu",
    contact: "Parlons de votre projet",
    menu: "Menu",
    close: "Fermer le menu",
    expertise: "Nos expertises",
    capabilities: "Une expertise concrète.\nUne vision connectée.",
    portfolio: "L’écosystème de produits",
    portfolioTitle: "Des produits indépendants.\nUne ambition commune.",
    portfolioIntro:
      "Découvrez des outils d’IA et des logiciels métier. Chaque produit conserve son identité et son parcours client.",
    allProducts: "Découvrir les produits",
    explore: "Découvrir",
    approach: "Notre démarche",
    approachTitle: "Avancer commence par\nles bonnes questions.",
    approachSteps: [
      {
        title: "Comprendre les enjeux",
        body: "Vos objectifs, vos systèmes et vos équipes constituent notre point de départ.",
      },
      {
        title: "Définir une prochaine étape",
        body: "Choisir un produit, un pilote ou une mise en œuvre avec des responsabilités claires.",
      },
      {
        title: "Construire pour vos usages",
        body: "Connecter la technologie, préparer la transmission et convenir des critères de réussite.",
      },
    ],
    ctaTitle: "Quelle est votre prochaine étape ?",
    ctaBody:
      "Un défi, une idée ou une question : trouvons un point de départ utile.",
    footerLine: "Des entreprises connectées. Des perspectives indépendantes.",
    company: "Entreprise",
    connect: "Contact",
    ecosystem: "Notre écosystème",
    privacy: "Informations de confidentialité",
    rights: "Tous droits réservés.",
    back: "Retour à l’accueil",
    read: "Découvrir notre démarche",
    nav: {
      solutions: "Solutions",
      products: "Produits",
      about: "Entreprise",
      resources: "Ressources",
      technology: "Technologie",
    },
    contactTitle: "Donnons du sens à la prochaine étape.",
    contactIntro:
      "Présentez votre projet. Votre demande sera adressée à cette équipe régionale.",
    name: "Votre nom",
    email: "E-mail professionnel",
    organisation: "Entreprise",
    interest: "Votre sujet",
    message: "Que souhaitez-vous explorer ?",
    select: "Choisir un sujet",
    send: "Envoyer la demande",
    sending: "Envoi en cours…",
    required:
      "Tous les champs sont obligatoires. Ne transmettez aucune donnée sensible.",
    consent:
      "J’ai lu les informations de confidentialité et j’accepte d’être contacté au sujet de cette demande.",
    options: [
      "Solutions IA",
      "Logiciels et intégration",
      "Demande produit",
      "Partenariats",
    ],
    success: "Votre demande a été transmise. Merci de nous avoir contactés.",
    unavailable:
      "L’envoi des demandes n’est pas encore disponible. Veuillez réessayer après la configuration du service de contact.",
    failure:
      "Votre demande n’a pas pu être envoyée. Vérifiez les champs et réessayez.",
    productRequest: "Discuter de ce produit",
    development: "En développement",
    filterAll: "Tous les produits",
    filterAI: "Produits IA",
    filterBusiness: "Logiciels métier",
    filterMarketplace: "Place de marché",
    contactNote:
      "Les conditions commerciales, la disponibilité et les modalités de réalisation sont confirmées pour chaque demande.",
    networkLabel: "Des expertises régionales connectées",
    networkCaption: "France · États-Unis · Inde",
    frenchReview: "Édition française · Contenu en cours de validation",
  },
};
export const getMessages = (locale: Locale) => messages[locale];
export type Messages = typeof messages.en;
