// Tout le contenu texte et les chemins d'images du presskit sont centralisés ici.
// Modifiez ce fichier pour changer les textes, tarifs, liens, etc.
// sans avoir à toucher aux composants React.

export const brand = {
  name: "Lumière du scalp",
  tagline: "Institut de trichologie",
  owner: "Chloé",
  logo: { src: "/assets/logo-full.png", width: 864, height: 733 },
};

export const seo = {
  description:
    "Lumière du scalp, institut de trichologie par Chloé : diagnostic capillaire, bilan et suivi personnalisé du cuir chevelu (chute de cheveux, pellicules, démangeaisons). Réservation en ligne.",
};

// Page de réservation (s'ouvre dans un nouvel onglet). Les tarifs ci-dessous
// reprennent ceux affichés sur cette page.
export const bookingUrl = "https://iarabeauty.com/fr/pro/blackshy";

export const socialLinks = {
  instagram: {
    url: "https://www.instagram.com/lescalp.media/",
    label: "Instagram — @lescalp.media",
  },
  tiktok: {
    url: "https://www.tiktok.com/@chloe.trichologue",
    label: "TikTok — @chloe.trichologue",
  },
};

export const hero = {
  eyebrow: "Institut de trichologie",
  description:
    "Experte en santé du cuir chevelu, Chloé analyse l'origine de votre problématique capillaire et vous remet un plan d'action personnalisé.",
  image: { src: "/assets/hero.jpg", alt: "Analyse du cuir chevelu avec une caméra de trichologie" },
  ctas: [
    { label: "Réserver mon bilan", href: bookingUrl, variant: "primary", external: true },
    { label: "Voir les prestations", href: "#prestations", variant: "ghost", external: false },
  ],
};

export const concerns = {
  eyebrow: "Ce que je prends en charge",
  items: [
    { title: "Chute de cheveux", text: "Comprendre ce qui fragilise la racine pour agir sur la cause." },
    { title: "Pellicules", text: "Identifier leur origine et adapter les soins du cuir chevelu." },
    { title: "Démangeaisons", text: "Repérer ce qui irrite et retrouver un cuir chevelu apaisé." },
  ],
};

export const bio = {
  eyebrow: "Mon parcours",
  title: "Chloé, trichologue",
  photo: { src: "/assets/chloe.jpg", alt: "Chloé, fondatrice de Lumière du scalp" },
  paragraphs: [
    "Je suis Chloé, trichologue. Mon métier : comprendre ce qui se passe sur votre cuir chevelu, pour agir à la source plutôt que sur les symptômes.",
    "Chute de cheveux, pellicules, démangeaisons : chaque problématique a une cause. Lors d'un bilan, j'analyse en profondeur votre cuir chevelu et vos cheveux, puis je vous remets des recommandations et une routine personnalisée.",
    "Je porte une attention particulière aux cheveux texturés et afro, dont les problématiques sont encore trop peu connues, et je veux sensibiliser chacune à l'importance de la santé du cuir chevelu.",
  ],
  signature: "Chloé",
  cta: { label: "En savoir plus : création de contenu", href: "/creation-de-contenu" },
};

export const trichology = {
  eyebrow: "La trichologie",
  title: "C'est quoi, la trichologie ?",
  paragraphs: [
    "La trichologie est la discipline qui étudie le cheveu et le cuir chevelu. Son but : identifier la cause d'une problématique (chute, pellicules, démangeaisons…) plutôt que d'en traiter seulement les effets.",
    "Dans cette vidéo, Chloé explique simplement ce que fait un trichologue, comment se passe une consultation et pourquoi observer le cuir chevelu change tout.",
  ],
  video: {
    src: "/assets/trichologie.mp4",
    poster: "/assets/video-poster.jpg",
    caption: "Chloé explique la trichologie",
  },
};

export const services = {
  eyebrow: "Prestations & tarifs",
  title: "Prendre rendez-vous",
  intro:
    "Un parcours en trois temps : un diagnostic complet, un suivi pour ajuster votre routine, puis un bilan à trois mois pour mesurer les progrès.",
  items: [
    {
      title: "Diagnostic capillaire complet",
      badge: "Nouveaux clients",
      duration: "1h30",
      price: "95 €",
      description:
        "Analyse approfondie de votre cuir chevelu et de vos cheveux afin d'identifier la cause de votre problématique. Vous repartez avec des recommandations et une routine personnalisée.",
    },
    {
      title: "Consultation de suivi",
      badge: "Réservée aux clients déjà diagnostiqués",
      duration: "1h",
      price: "60 €",
      description:
        "Évaluation de l'évolution de votre cuir chevelu, ajustement de votre routine et conseils personnalisés pour optimiser vos résultats.",
    },
    {
      title: "Bilan d'évaluation sur 3 mois",
      badge: "Suivi long terme",
      duration: "2h",
      price: "120 €",
      description:
        "Contrôle des progrès obtenus grâce à des observations comparatives et adaptation de votre protocole si nécessaire.",
    },
  ],
  notes: [
    "Un acompte est demandé à la réservation.",
    "Paris : l'adresse exacte est communiquée 24 h avant le rendez-vous.",
  ],
  cta: { label: "Réserver en ligne", href: bookingUrl },
};

export const testimonials = [
  {
    quote: "Superbe rencontre, et satisfaite du travail fourni sur mon type cheveux. Maintenant il faut pratiquer 😉",
    author: "Diaba",
    source: "Avis publié sur la page de réservation",
    rating: 4,
  },
];

export const contact = {
  eyebrow: "Retrouvez-moi",
  title: "Lumière du scalp",
  description:
    "Conseils, explications et coulisses du métier : suivez Chloé sur les réseaux, ou réservez votre bilan capillaire en ligne.",
};

export const creator = {
  eyebrow: "Création de contenu",
  title: "Chloé, créatrice de contenu beauté, capillaire & lifestyle",
  banner: { src: "/assets/creation-banner.jpg", alt: "Trois femmes portant des tresses, de profil" },
  pillars: ["Beauté", "Cheveux texturés", "Lifestyle", "Trichologie"],
  paragraphs: [
    "Je suis Chloé, créatrice de contenu spécialisée dans l'univers de la beauté, des cheveux texturés et du lifestyle.",
    "À travers mes plateformes digitales, je partage mon quotidien, mes expériences, mes découvertes et mes conseils autour de la beauté, de l'entretien capillaire et du bien-être.",
    "Mon univers repose sur une approche authentique, spontanée et pédagogique. J'aime tester des produits, partager des retours d'expérience, déconstruire certaines idées reçues et rendre les sujets liés aux cheveux et au cuir chevelu accessibles à tous.",
    "Je développe également un positionnement autour de la trichologie, avec une volonté de sensibiliser ma communauté à l'importance de la santé du cuir chevelu et de mieux faire connaître les problématiques capillaires, notamment celles concernant les cheveux texturés et afro.",
  ],
  goal:
    "Mon objectif est de créer du contenu à la fois engageant, informatif et impactant, tout en construisant des collaborations pertinentes avec des marques qui partagent mon univers et mes valeurs.",
  collab: {
    title: "Collaborations",
    text: "Une marque, un projet, une idée de partenariat ? Écrivez-moi en message privé sur mes réseaux.",
  },
  back: { label: "Retour à l'institut", href: "/" },
};

// Utilisé à la fois par le header (desktop + mobile) et le footer.
// Liens absolus (/#…) pour fonctionner aussi depuis la page création de contenu.
export const navLinks = [
  { label: "Parcours", href: "/#parcours" },
  { label: "Trichologie", href: "/#trichologie" },
  { label: "Prestations", href: "/#prestations" },
  { label: "Contact", href: "/#contact" },
];

export const footer = {
  poweredBy: {
    label: "PressKit For You",
    url: "https://www.presskit.fr/",
  },
};
