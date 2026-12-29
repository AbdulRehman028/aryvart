import type { Locale, PageContent } from "./types";

/** Change this date whenever a policy changes. */
export const policyUpdated: Record<Locale, string> = {
  en: "December 2026",
  fr: "Décembre 2026",
};

export type Policy = "privacy" | "terms";

/** Describes only what this website does. Update it if the form, cookies or providers change. */
export const policies: PageContent[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    eyebrow: "Privacy Policy",
    intro:
      "What we collect when you visit this website or contact us, why we use it, and the choices you have.",
    sections: [
      {
        title: "Who we are",
        body: "This policy covers aryvart.com, the website of Aryvart, 44, rue de Terre Neuve, 75020 Paris, France (“we”, “us”). We decide how the information collected through this website is used.",
        after:
          "The products we present have their own websites. This policy does not cover them, so please read the policy of the product you use.",
      },
      {
        title: "Information we collect",
        body: "We collect what you choose to send us and the basic technical data needed to run the website.",
        items: [
          "Enquiry details: your name, work email, company, area of interest and message, when you send the contact form.",
          "Emails: what you tell us when you write to us directly.",
          "Technical data: your IP address, browser type and time of visit, which our hosting provider may record to deliver and protect the website.",
        ],
        after:
          "Please do not send sensitive personal information, such as health or financial details, through the form.",
      },
      {
        title: "How we use it",
        body: "We use this information to:",
        items: [
          "Answer your enquiry and stay in touch with you about it.",
          "Prepare a proposal or a next step that you ask for.",
          "Run, protect and fix the website.",
          "Meet our legal obligations.",
        ],
        after:
          "We rely on your consent when you send the form, on our legitimate interest in answering enquiries and protecting the website, and on the law where it requires us to keep records.",
      },
      {
        title: "Cookies",
        body: "This website does not use advertising or analytics cookies. It may set one small cookie, called NEXT_LOCALE, that remembers the language of the page. It is removed when you close your browser.",
      },
      {
        title: "Who we share it with",
        body: "We do not sell or rent your personal information. We share it only when needed, with:",
        items: [
          "Service providers that host the website or deliver and store enquiries for us.",
          "The company behind a product, when you ask us about that product.",
          "Authorities, when the law requires it.",
        ],
        after:
          "Some of them may work in another country. When they do, we take the steps the law requires to protect your information.",
      },
      {
        title: "How long we keep it",
        body: "We keep enquiry details for as long as we need them to answer you and to manage any work that follows. We keep them longer only when the law requires it, and then delete them.",
      },
      {
        title: "How we protect it",
        body: "The website uses an encrypted connection (HTTPS), and we limit access to the people who need your information to do their work. No website can promise complete security, so please share only what we need to answer you.",
      },
      {
        title: "Your rights",
        body: "Under the General Data Protection Regulation (GDPR), you can ask us to:",
        items: [
          "Show you the personal information we hold about you.",
          "Correct information that is wrong or incomplete.",
          "Delete your information.",
          "Limit or stop the way we use it.",
          "Give you a copy of your information in a format you can reuse.",
          "Stop contacting you, if you change your mind after sending the form.",
        ],
        after:
          "You can use these rights free of charge. We may need to confirm who you are first. You can also complain to your data protection authority. In France, this is the CNIL (cnil.fr).",
      },
      {
        title: "Changes to this policy",
        body: "We may update this policy. The date at the top shows when it last changed.",
      },
      {
        title: "Contact us",
        body: "For any question about this policy or your information, write to us:",
        contact: true,
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Service",
    eyebrow: "Terms of Service",
    intro:
      "The rules for using this website. Please read them before you use it or send us an enquiry.",
    sections: [
      {
        title: "About these terms",
        body: "These terms apply to aryvart.com, the website of Aryvart, 44, rue de Terre Neuve, 75020 Paris, France (“we”, “us”). By using the website, you agree to them. If you do not agree, please do not use it.",
        after:
          "If you use the website for a company, you confirm that you may accept these terms on its behalf.",
      },
      {
        title: "What this website offers",
        body: "This website presents our services and a portfolio of software products. The information is general and is not professional advice. Illustrations and examples show what is possible, not a promised result. Services, products and availability may change.",
      },
      {
        title: "Using the website",
        body: "When you use this website, you must not:",
        items: [
          "Break the law or the rights of others.",
          "Send false, harmful or unwanted content through the form.",
          "Try to enter, test or disturb our systems without permission.",
          "Collect content automatically in a way that slows or harms the website.",
        ],
      },
      {
        title: "Enquiries and projects",
        body: "Sending an enquiry does not create a contract. Any work, price, timetable or support is set out in a separate written agreement. If that agreement and these terms differ, the agreement applies.",
      },
      {
        title: "Products and other websites",
        body: "We link to product websites and other websites. Each one has its own terms and privacy policy, which apply when you use it. We are not responsible for the content of websites that we do not run.",
      },
      {
        title: "Content and ownership",
        body: "The Aryvart name, logo, text, design and code on this website belong to us or to those who license them to us. You may view and share its pages, but please ask us before you copy or resell them. Other names and logos belong to their owners.",
        after:
          "What you send us remains yours. You allow us to use it to answer you and prepare the work you ask for.",
      },
      {
        title: "Our responsibility",
        body: "We work to keep this website accurate and available, but we provide it as it is and cannot promise that it will always be complete, online or free of errors. As far as the law allows, we are not liable for indirect loss, or for lost profit, business or data, that comes from using this website.",
        after:
          "Nothing in these terms limits a liability that the law does not allow us to limit, or removes the rights you have as a consumer.",
      },
      {
        title: "Your information",
        body: "Our Privacy Policy explains what we collect through this website and how we use it.",
      },
      {
        title: "Changes to these terms",
        body: "We may update these terms. The date at the top shows when they last changed. The version on this page applies when you use the website.",
      },
      {
        title: "Contact us",
        body: "For any question about these terms, write to us:",
        contact: true,
      },
    ],
  },
];

export const frenchPolicies: PageContent[] = [
  {
    slug: "privacy",
    title: "Politique de confidentialité",
    eyebrow: "Politique de confidentialité",
    intro:
      "Ce que nous recueillons lorsque vous visitez ce site ou nous contactez, pourquoi nous l’utilisons et les choix dont vous disposez.",
    sections: [
      {
        title: "Qui sommes-nous ?",
        body: "Cette politique concerne aryvart.com, le site d’Aryvart, 44, rue de Terre Neuve, 75020 Paris, France (« nous »). Nous décidons de l’utilisation des informations recueillies sur ce site.",
        after:
          "Les produits que nous présentons ont leur propre site. Cette politique ne les concerne pas : consultez celle du produit que vous utilisez.",
      },
      {
        title: "Informations recueillies",
        body: "Nous recueillons ce que vous choisissez de nous envoyer et les données techniques nécessaires au fonctionnement du site.",
        items: [
          "Votre demande : nom, e-mail professionnel, entreprise, sujet et message, lorsque vous envoyez le formulaire de contact.",
          "Vos e-mails : ce que vous nous dites lorsque vous nous écrivez directement.",
          "Données techniques : adresse IP, type de navigateur et heure de visite, que notre hébergeur peut enregistrer pour fournir et protéger le site.",
        ],
        after:
          "Ne transmettez pas de données sensibles, par exemple de santé ou financières, dans le formulaire.",
      },
      {
        title: "Utilisation",
        body: "Nous utilisons ces informations pour :",
        items: [
          "Répondre à votre demande et en assurer le suivi.",
          "Préparer une proposition ou une étape que vous demandez.",
          "Faire fonctionner, protéger et corriger le site.",
          "Respecter nos obligations légales.",
        ],
        after:
          "Nous nous fondons sur votre consentement lorsque vous envoyez le formulaire, sur notre intérêt légitime à répondre aux demandes et à protéger le site, et sur la loi lorsqu’elle nous impose de conserver des documents.",
      },
      {
        title: "Cookies",
        body: "Ce site n’utilise ni cookie publicitaire ni mesure d’audience. Il peut déposer un petit cookie, nommé NEXT_LOCALE, qui retient la langue de la page. Il est supprimé à la fermeture du navigateur.",
      },
      {
        title: "Partage",
        body: "Nous ne vendons ni ne louons vos données personnelles. Nous les partageons uniquement si nécessaire, avec :",
        items: [
          "Les prestataires qui hébergent le site ou transmettent et conservent les demandes pour nous.",
          "L’entreprise qui édite un produit, lorsque vous nous interrogez sur ce produit.",
          "Les autorités, lorsque la loi l’exige.",
        ],
        after:
          "Certains peuvent se trouver dans un autre pays. Nous prenons alors les mesures prévues par la loi pour protéger vos données.",
      },
      {
        title: "Durée de conservation",
        body: "Nous conservons votre demande le temps nécessaire pour y répondre et pour gérer les travaux qui en découlent. Nous la conservons plus longtemps uniquement si la loi l’exige, puis nous la supprimons.",
      },
      {
        title: "Protection",
        body: "Le site utilise une connexion chiffrée (HTTPS) et nous limitons l’accès à vos données aux personnes qui en ont besoin. Aucun site ne peut garantir une sécurité totale : ne partagez que ce qui est utile à notre réponse.",
      },
      {
        title: "Vos droits",
        body: "Le règlement général sur la protection des données (RGPD) vous permet de nous demander de :",
        items: [
          "Vous montrer les données personnelles que nous détenons sur vous.",
          "Corriger des données inexactes ou incomplètes.",
          "Supprimer vos données.",
          "Limiter ou arrêter leur utilisation.",
          "Vous remettre une copie de vos données dans un format réutilisable.",
          "Ne plus vous contacter, si vous changez d’avis après l’envoi du formulaire.",
        ],
        after:
          "L’exercice de ces droits est gratuit. Nous pouvons devoir vérifier votre identité. Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr) ou à l’autorité de votre pays.",
      },
      {
        title: "Modifications",
        body: "Nous pouvons mettre à jour cette politique. La date en haut de page indique la dernière modification.",
      },
      {
        title: "Nous contacter",
        body: "Pour toute question sur cette politique ou sur vos données, écrivez-nous :",
        contact: true,
      },
    ],
  },
  {
    slug: "terms",
    title: "Conditions d’utilisation",
    eyebrow: "Conditions d’utilisation",
    intro:
      "Les règles d’utilisation de ce site. Lisez-les avant de l’utiliser ou de nous envoyer une demande.",
    sections: [
      {
        title: "À propos de ces conditions",
        body: "Ces conditions s’appliquent à aryvart.com, le site d’Aryvart, 44, rue de Terre Neuve, 75020 Paris, France (« nous »). En utilisant le site, vous les acceptez. Si vous ne les acceptez pas, ne l’utilisez pas.",
        after:
          "Si vous utilisez le site pour une entreprise, vous confirmez pouvoir accepter ces conditions en son nom.",
      },
      {
        title: "Ce que propose ce site",
        body: "Ce site présente nos services et un ensemble de produits logiciels. Les informations sont générales et ne constituent pas un conseil professionnel. Les illustrations et exemples montrent ce qui est possible, sans promettre un résultat. Les services, les produits et leur disponibilité peuvent changer.",
      },
      {
        title: "Utilisation du site",
        body: "En utilisant ce site, vous ne devez pas :",
        items: [
          "Enfreindre la loi ou les droits d’autrui.",
          "Envoyer un contenu faux, nuisible ou non sollicité dans le formulaire.",
          "Tenter d’accéder à nos systèmes, de les tester ou de les perturber sans autorisation.",
          "Collecter automatiquement du contenu d’une manière qui ralentit ou endommage le site.",
        ],
      },
      {
        title: "Demandes et projets",
        body: "L’envoi d’une demande ne crée pas de contrat. Les travaux, prix, délais et services d’assistance font l’objet d’un accord écrit distinct. En cas de différence avec ces conditions, cet accord s’applique.",
      },
      {
        title: "Produits et autres sites",
        body: "Nous proposons des liens vers des sites de produits et d’autres sites. Chacun a ses propres conditions et sa propre politique de confidentialité. Nous ne sommes pas responsables du contenu des sites que nous ne gérons pas.",
      },
      {
        title: "Contenus et propriété",
        body: "Le nom, le logo, les textes, le design et le code d’Aryvart présents sur ce site nous appartiennent ou nous sont concédés sous licence. Vous pouvez consulter et partager ses pages, mais demandez-nous avant de les copier ou de les revendre. Les autres noms et logos appartiennent à leurs propriétaires.",
        after:
          "Ce que vous nous envoyez reste à vous. Vous nous autorisez à l’utiliser pour vous répondre et préparer les travaux demandés.",
      },
      {
        title: "Notre responsabilité",
        body: "Nous veillons à l’exactitude et à la disponibilité de ce site, mais nous le fournissons en l’état, sans garantir qu’il soit toujours complet, accessible ou sans erreur. Dans les limites de la loi, nous ne répondons pas des pertes indirectes, ni des pertes de bénéfices, d’activité ou de données liées à l’utilisation de ce site.",
        after:
          "Rien dans ces conditions ne limite une responsabilité que la loi interdit de limiter, ni ne retire vos droits de consommateur.",
      },
      {
        title: "Vos données",
        body: "Notre politique de confidentialité explique ce que nous recueillons sur ce site et l’usage que nous en faisons.",
      },
      {
        title: "Modifications",
        body: "Nous pouvons mettre à jour ces conditions. La date en haut de page indique la dernière modification. La version publiée sur cette page s’applique lorsque vous utilisez le site.",
      },
      {
        title: "Nous contacter",
        body: "Pour toute question sur ces conditions, écrivez-nous :",
        contact: true,
      },
    ],
  },
];

export const isPolicy = (slug: string): slug is Policy =>
  slug === "privacy" || slug === "terms";

export const getPolicy = (locale: Locale, policy: Policy) =>
  (locale === "fr" ? frenchPolicies : policies).find(
    (page) => page.slug === policy,
  )!;
