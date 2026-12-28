import type { Locale } from "./types";

/** Homepage and shared section copy. The French text is a draft until approved. */
const en = {
  countries: ["France", "United States", "India"],
  heroLabel: "What Aryvart’s products can look after",
  heroNote: "Pick a job. The ring turns to it.",
  moments: [
    {
      id: "magenta",
      tab: "Interviews",
      title: "First interviews, done",
      line: "Your recruiter reviews every answer",
    },
    {
      id: "yellow",
      tab: "Emails",
      title: "Your list, checked",
      line: "Before you press send",
    },
    {
      id: "orange",
      tab: "Sales calls",
      title: "The follow-up, made",
      line: "Your team takes the warm leads",
    },
    {
      id: "blue",
      tab: "Reception",
      title: "The call, answered",
      line: "And the appointment, booked",
    },
  ],
  products: {
    title: "Four jobs AI can start on.",
    intro:
      "Each product does one job, under its own name. We help you choose, connect and introduce them.",
    more: "Three more, for other needs",
    visit: "Visit site",
  },
  art: {
    question: "Tell us about a project you led.",
    answer: "Answer recorded",
    review: "Waiting for your recruiter",
    valid: "Valid",
    risky: "Risky",
    invalid: "Invalid",
    call: "Outbound call",
    interested: "Interested",
    next: "Your team calls back Tuesday",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    booked: "Booked by phone",
    illustrative: "Illustration",
  },
  split: {
    title: "You decide what AI does.",
    accent: "And what it never touches.",
    intro:
      "Before we automate anything, we agree who does what. Try it: tap a task to move it to the other side.",
    pick: "Choose a workflow",
    ai: "AI handles",
    people: "Your people keep",
    toAi: "Move to AI",
    toPeople: "Move to your people",
    always: "Always a person",
    count: (ai: number, people: number) =>
      `${ai} for AI, ${people} for your people`,
    action: "Discuss this split",
    actionNote: "Your choices are added to the message.",
    none: "Nothing yet",
    messageIntro: "I would like to discuss this workflow:",
    workflows: [
      {
        id: "recruitment",
        label: "Recruitment",
        tasks: [
          { label: "Invite candidates to interview", ai: true },
          { label: "Ask the first-round questions", ai: true },
          { label: "Summarise the answers", ai: true },
          { label: "Meet the shortlist" },
          { label: "Explain the outcome to candidates" },
          { label: "Make the hiring decision", always: true },
        ],
      },
      {
        id: "reception",
        label: "Reception",
        tasks: [
          { label: "Answer the phone", ai: true },
          { label: "Reply to common questions", ai: true },
          { label: "Book and move appointments", ai: true },
          { label: "Welcome visitors" },
          { label: "Resolve a complaint" },
          { label: "Take over when a caller asks", always: true },
        ],
      },
      {
        id: "sales",
        label: "Sales calls",
        tasks: [
          { label: "Make the first call", ai: true },
          { label: "Ask qualifying questions", ai: true },
          { label: "Record the outcome", ai: true },
          { label: "Present the offer" },
          { label: "Agree the price" },
          { label: "Check there is consent to call", always: true },
        ],
      },
    ] as Workflow[],
  },
  fit: {
    title: "It works with the systems you already run.",
    body: "New tools only help if they reach your customer records, your calendar and your accounts. We plan those connections first.",
    link: "See how we connect systems",
    note: "Shown to identify platforms we can discuss. No partnership is implied.",
  },
  approach: { title: "Three steps to a working pilot." },
  notes: {
    title: "Ask these questions before you buy.",
    body: "Short guides from our field notes, useful whoever you choose to work with.",
    link: "Read all field notes",
    read: "Read the note",
  },
  cta: { piece: "Ideas into Impact" },
  reach: "Reach us",
  selectHint: "Please select an area.",
  about: {
    title: "One group, three countries.",
    roles: [
      "Your European contact",
      "Your contact in the Americas",
      "Engineering and delivery",
    ],
  },
  partners: ["Your market", "Our products"],
  chat: ["We miss calls at lunchtime.", "Let’s look at what happens to them."],
  flow: ["A call comes in", "AI answers", "A person takes over"],
};
export interface Workflow {
  id: string;
  label: string;
  tasks: { label: string; ai?: boolean; always?: boolean }[];
}
export type HomeContent = typeof en;

const fr: HomeContent = {
  countries: ["France", "États-Unis", "Inde"],
  heroLabel: "Ce que les produits d’Aryvart peuvent prendre en charge",
  heroNote: "Choisissez une tâche, l’anneau s’y arrête.",
  moments: [
    {
      id: "magenta",
      tab: "Entretiens",
      title: "Premiers entretiens réalisés",
      line: "Votre recruteur relit chaque réponse",
    },
    {
      id: "yellow",
      tab: "E-mails",
      title: "Votre liste vérifiée",
      line: "Avant l’envoi",
    },
    {
      id: "orange",
      tab: "Prospection",
      title: "La relance est faite",
      line: "Votre équipe reprend les prospects intéressés",
    },
    {
      id: "blue",
      tab: "Accueil",
      title: "L’appel est pris",
      line: "Et le rendez-vous réservé",
    },
  ],
  products: {
    title: "Quatre tâches à confier à l’IA.",
    intro:
      "Chaque produit a un rôle précis et garde son nom. Nous vous aidons à choisir, à connecter et à déployer.",
    more: "Trois autres produits, pour d’autres besoins",
    visit: "Voir le site",
  },
  art: {
    question: "Parlez-nous d’un projet que vous avez mené.",
    answer: "Réponse enregistrée",
    review: "En attente de votre recruteur",
    valid: "Valide",
    risky: "À risque",
    invalid: "Invalide",
    call: "Appel sortant",
    interested: "Intéressé",
    next: "Votre équipe rappelle mardi",
    days: ["Lun", "Mar", "Mer", "Jeu", "Ven"],
    booked: "Réservé par téléphone",
    illustrative: "Illustration",
  },
  split: {
    title: "Vous décidez de ce que fait l’IA.",
    accent: "Et de ce qu’elle ne fait jamais.",
    intro:
      "Avant d’automatiser, nous définissons qui fait quoi. Essayez : touchez une tâche pour la changer de côté.",
    pick: "Choisir un processus",
    ai: "L’IA s’en charge",
    people: "Vos équipes gardent",
    toAi: "Confier à l’IA",
    toPeople: "Confier à vos équipes",
    always: "Toujours une personne",
    count: (ai, people) => `${ai} pour l’IA, ${people} pour vos équipes`,
    action: "Discuter de cette répartition",
    actionNote: "Vos choix sont ajoutés au message.",
    none: "Rien pour l’instant",
    messageIntro: "Je souhaite discuter de ce processus :",
    workflows: [
      {
        id: "recruitment",
        label: "Recrutement",
        tasks: [
          { label: "Inviter les candidats", ai: true },
          { label: "Poser les premières questions", ai: true },
          { label: "Résumer les réponses", ai: true },
          { label: "Rencontrer les candidats retenus" },
          { label: "Expliquer le résultat aux candidats" },
          { label: "Prendre la décision d’embauche", always: true },
        ],
      },
      {
        id: "reception",
        label: "Accueil",
        tasks: [
          { label: "Répondre au téléphone", ai: true },
          { label: "Répondre aux questions courantes", ai: true },
          { label: "Gérer les rendez-vous", ai: true },
          { label: "Accueillir les visiteurs" },
          { label: "Traiter une réclamation" },
          { label: "Reprendre l’appel sur demande", always: true },
        ],
      },
      {
        id: "sales",
        label: "Prospection",
        tasks: [
          { label: "Passer le premier appel", ai: true },
          { label: "Poser les questions de qualification", ai: true },
          { label: "Noter le résultat", ai: true },
          { label: "Présenter l’offre" },
          { label: "Convenir du prix" },
          { label: "Vérifier le consentement à l’appel", always: true },
        ],
      },
    ],
  },
  fit: {
    title: "Compatible avec les systèmes que vous utilisez déjà.",
    body: "Un nouvel outil n’est utile que s’il accède à vos fiches clients, à votre agenda et à votre comptabilité. Nous préparons d’abord ces connexions.",
    link: "Voir notre approche de l’intégration",
    note: "Logos présentés pour identifier les plateformes. Aucun partenariat n’est sous-entendu.",
  },
  approach: { title: "Trois étapes vers un pilote qui fonctionne." },
  notes: {
    title: "Les questions à poser avant d’acheter.",
    body: "De courts guides tirés de nos notes pratiques, utiles quel que soit votre prestataire.",
    link: "Lire toutes les notes",
    read: "Lire la note",
  },
  cta: { piece: "De l’idée à l’impact" },
  reach: "Nous joindre",
  selectHint: "Veuillez choisir un sujet.",
  about: {
    title: "Un groupe, trois pays.",
    roles: [
      "Votre contact en Europe",
      "Votre contact sur le continent américain",
      "Ingénierie et réalisation",
    ],
  },
  partners: ["Votre marché", "Nos produits"],
  chat: [
    "Nous manquons des appels à midi.",
    "Voyons ensemble ce qu’ils deviennent.",
  ],
  flow: ["Un appel arrive", "L’IA répond", "Une personne reprend"],
};
export const getHome = (locale: Locale) => (locale === "fr" ? fr : en);
