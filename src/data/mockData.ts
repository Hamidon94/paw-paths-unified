// Données réalistes pour peupler le site

export const realWalkers = [
  {
    id: 1,
    name: "Sophie Martin",
    email: "sophie.martin@dogwalking.fr",
    location: "Paris 15ème",
    address: "123 Rue de Vaugirard, 75015 Paris",
    rating: 4.9,
    reviews: 127,
    experience: "3 ans",
    specialties: ["Grands chiens", "Chiens anxieux", "Éducation positive"],
    avatar: "/images/walker-4.jpg",
    description: "Passionnée d'animaux depuis toujours, j'ai grandi entourée de chiens et j'ai décidé d'en faire mon métier. Je suis formée aux premiers secours canins et j'adore passer du temps avec vos compagnons ! Chaque chien est unique et mérite une attention particulière.",
    verified: true,
    certifications: ["Premiers secours canins", "Éducateur canin niveau 1", "Formation comportementaliste"],
    services: ["Promenade", "Visite", "Garde de jour"],
    pricing: {
      walk_30: 15,
      walk_60: 25,
      walk_90: 35,
      visit: 18,
      daycare: 40
    },
    availability: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"],
    languages: ["Français", "Anglais"],
    phone: "06 12 34 56 78",
    joinedDate: "2022-01-15",
    totalWalks: 450,
    responseTime: "< 1h"
  },
  {
    id: 2,
    name: "Thomas Dubois",
    email: "thomas.dubois@dogwalking.fr",
    location: "Lyon 6ème",
    address: "45 Cours Vitton, 69006 Lyon",
    rating: 5.0,
    reviews: 89,
    experience: "2 ans",
    specialties: ["Chiots", "Éducation", "Socialisation"],
    avatar: "/images/walker-1.jpg",
    description: "Éducateur canin de formation, je prends soin de chaque chien comme s'il était le mien. Ma spécialité : les chiots et leur socialisation. J'utilise uniquement des méthodes positives et bienveillantes.",
    verified: true,
    certifications: ["Éducateur canin certifié", "Formation chiots", "Comportementaliste"],
    services: ["Promenade", "Éducation", "Socialisation"],
    pricing: {
      walk_30: 15,
      walk_60: 25,
      walk_90: 35,
      education: 45
    },
    availability: ["Lundi", "Mercredi", "Jeudi", "Samedi", "Dimanche"],
    languages: ["Français"],
    phone: "06 23 45 67 89",
    joinedDate: "2023-03-20",
    totalWalks: 320,
    responseTime: "< 2h"
  },
  {
    id: 3,
    name: "Julie Leroy",
    email: "julie.leroy@dogwalking.fr",
    location: "Marseille 8ème",
    address: "78 Avenue du Prado, 13008 Marseille",
    rating: 4.8,
    reviews: 156,
    experience: "4 ans",
    specialties: ["Chiens âgés", "Soins spéciaux", "Médication"],
    avatar: "/images/walker-3.jpg",
    description: "Vétérinaire de formation, j'offre des promenades adaptées aux besoins de chaque chien. Je suis particulièrement attentive aux chiens âgés ou ayant des besoins médicaux spécifiques.",
    verified: true,
    certifications: ["Vétérinaire", "Soins gériatriques", "Premiers secours"],
    services: ["Promenade", "Visite", "Soins médicaux", "Garde"],
    pricing: {
      walk_30: 18,
      walk_60: 28,
      walk_90: 38,
      visit: 20,
      medical_care: 50
    },
    availability: ["Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"],
    languages: ["Français", "Anglais", "Espagnol"],
    phone: "06 34 45 67 89",
    joinedDate: "2021-06-10",
    totalWalks: 680,
    responseTime: "< 30min"
  },
  {
    id: 4,
    name: "Marc Rousseau",
    email: "marc.rousseau@dogwalking.fr",
    location: "Toulouse 1er",
    address: "12 Rue du Taur, 31000 Toulouse",
    rating: 4.7,
    reviews: 94,
    experience: "2 ans",
    specialties: ["Chiens sportifs", "Course", "Randonnée"],
    avatar: "/images/walker-2.jpg",
    description: "Sportif passionné, j'adore emmener les chiens en course ou en randonnée. Parfait pour les chiens actifs qui ont besoin de se dépenser ! Je propose aussi des promenades en forêt le week-end.",
    verified: true,
    certifications: ["Premiers secours", "Guide de randonnée canine"],
    services: ["Promenade sportive", "Course", "Randonnée"],
    pricing: {
      walk_30: 15,
      walk_60: 25,
      walk_90: 35,
      running: 30,
      hiking: 50
    },
    availability: ["Lundi", "Mardi", "Samedi", "Dimanche"],
    languages: ["Français"],
    phone: "06 45 56 67 89",
    joinedDate: "2023-01-05",
    totalWalks: 280,
    responseTime: "< 3h"
  },
  {
    id: 5,
    name: "Emma Petit",
    email: "emma.petit@dogwalking.fr",
    location: "Bordeaux Centre",
    address: "34 Cours de l'Intendance, 33000 Bordeaux",
    rating: 4.9,
    reviews: 112,
    experience: "3 ans",
    specialties: ["Petits chiens", "Chiens de compagnie", "Toilettage"],
    avatar: "/images/walker-4.jpg",
    description: "Spécialisée dans les petits chiens et les chiens de compagnie. Je propose également des services de toilettage basique (brossage, nettoyage). Douce et patiente, je m'adapte au rythme de chaque chien.",
    verified: true,
    certifications: ["Toilettage canin", "Premiers secours"],
    services: ["Promenade", "Visite", "Toilettage", "Garde"],
    pricing: {
      walk_30: 15,
      walk_60: 25,
      visit: 18,
      grooming: 35
    },
    availability: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"],
    languages: ["Français", "Anglais"],
    phone: "06 56 67 78 89",
    joinedDate: "2022-04-12",
    totalWalks: 420,
    responseTime: "< 1h"
  }
];

export const realReviews = [
  {
    id: 1,
    walkerId: 1,
    userName: "Marie Dubois",
    userAvatar: "👩‍🦰",
    rating: 5,
    date: "2025-09-15",
    comment: "Sophie est exceptionnelle ! Mon Golden Retriever Max l'adore. Elle est toujours à l'heure, envoie des photos pendant la promenade et prend vraiment soin de lui. Je recommande vivement !",
    verified: true,
    helpful: 24
  },
  {
    id: 2,
    walkerId: 1,
    userName: "Pierre Laurent",
    userAvatar: "👨‍💼",
    rating: 5,
    date: "2025-09-10",
    comment: "Très professionnelle et attentionnée. Ma chienne Luna, qui est assez anxieuse, s'est tout de suite sentie en confiance avec Sophie. Les promenades se passent à merveille !",
    verified: true,
    helpful: 18
  },
  {
    id: 3,
    walkerId: 2,
    userName: "Isabelle Martin",
    userAvatar: "👩‍🎓",
    rating: 5,
    date: "2025-09-20",
    comment: "Thomas a fait des merveilles avec mon chiot Beagle ! En quelques semaines, il marche beaucoup mieux en laisse et est plus calme. Un vrai professionnel de l'éducation canine.",
    verified: true,
    helpful: 32
  },
  {
    id: 4,
    walkerId: 2,
    userName: "Jean Dupont",
    userAvatar: "👨‍🔬",
    rating: 5,
    date: "2025-09-18",
    comment: "Excellent éducateur ! Mon Labrador a beaucoup progressé grâce à Thomas. Il est patient, pédagogue et utilise des méthodes positives. Je suis très satisfait.",
    verified: true,
    helpful: 21
  },
  {
    id: 5,
    walkerId: 3,
    userName: "Catherine Blanc",
    userAvatar: "👩‍⚕️",
    rating: 5,
    date: "2025-09-25",
    comment: "Julie est une perle rare ! Mon vieux Labrador de 14 ans a des problèmes d'arthrose et elle s'adapte parfaitement à son rythme. Elle lui donne même ses médicaments. Merci Julie !",
    verified: true,
    helpful: 45
  },
  {
    id: 6,
    walkerId: 3,
    userName: "François Moreau",
    userAvatar: "👨‍💻",
    rating: 5,
    date: "2025-09-22",
    comment: "Professionnelle et très compétente. Ma chienne diabétique est entre de bonnes mains avec Julie. Elle connaît parfaitement les soins à apporter. Je suis rassuré.",
    verified: true,
    helpful: 28
  },
  {
    id: 7,
    walkerId: 4,
    userName: "Antoine Rousseau",
    userAvatar: "👨‍🔬",
    rating: 5,
    date: "2025-09-12",
    comment: "Marc est parfait pour mon Husky hyperactif ! Les promenades sportives lui font le plus grand bien. Il revient épuisé et heureux. Merci Marc !",
    verified: true,
    helpful: 19
  },
  {
    id: 8,
    walkerId: 4,
    userName: "Sophie Bernard",
    userAvatar: "👩‍🏫",
    rating: 4,
    date: "2025-09-08",
    comment: "Très bien pour les chiens sportifs. Mon Border Collie adore les sorties avec Marc. Seul bémol : parfois un peu difficile à joindre.",
    verified: true,
    helpful: 12
  },
  {
    id: 9,
    walkerId: 5,
    userName: "Nathalie Girard",
    userAvatar: "👩‍💼",
    rating: 5,
    date: "2025-09-28",
    comment: "Emma est adorable avec mon petit Chihuahua ! Elle est très douce et attentionnée. Les séances de toilettage sont un vrai plus. Je recommande à 100% !",
    verified: true,
    helpful: 27
  },
  {
    id: 10,
    walkerId: 5,
    userName: "Olivier Durand",
    userAvatar: "👨‍⚖️",
    rating: 5,
    date: "2025-09-24",
    comment: "Service impeccable ! Emma prend soin de mon Yorkshire comme si c'était le sien. Toujours souriante et professionnelle. Merci Emma !",
    verified: true,
    helpful: 15
  }
];

export const realBlogPosts = [
  {
    id: 1,
    title: "10 Conseils pour une Promenade Réussie avec Votre Chien",
    slug: "10-conseils-promenade-reussie",
    excerpt: "Découvrez nos meilleurs conseils pour transformer chaque promenade en moment de bonheur pour vous et votre compagnon.",
    content: `
# 10 Conseils pour une Promenade Réussie avec Votre Chien

La promenade est un moment essentiel dans la vie de votre chien. Elle lui permet de se dépenser, de découvrir de nouvelles odeurs et de socialiser. Voici nos 10 conseils pour des promenades réussies.

## 1. Choisissez le Bon Équipement

Un harnais confortable et une laisse adaptée sont essentiels. Évitez les colliers étrangleurs qui peuvent blesser votre chien.

## 2. Adaptez la Durée à Votre Chien

Un chiot n'a pas les mêmes besoins qu'un chien adulte. Respectez son rythme et ses capacités physiques.

## 3. Variez les Itinéraires

Changez régulièrement de parcours pour stimuler votre chien et lui offrir de nouvelles expériences.

## 4. Laissez-le Renifler

L'odorat est le sens principal du chien. Laissez-le prendre le temps de sentir son environnement.

## 5. Socialisez Votre Chien

Les rencontres avec d'autres chiens sont importantes pour son équilibre social.

## 6. Apportez de l'Eau

Surtout en été, pensez à emporter de l'eau et une gamelle pliable.

## 7. Ramassez les Déjections

C'est une question de civisme et d'hygiène. Ayez toujours des sacs à disposition.

## 8. Soyez Attentif aux Signes de Fatigue

Si votre chien ralentit ou cherche l'ombre, c'est qu'il est temps de rentrer.

## 9. Récompensez les Bons Comportements

Utilisez des friandises pour renforcer positivement les comportements souhaités.

## 10. Profitez du Moment

La promenade est aussi un moment de complicité avec votre chien. Profitez-en !
    `,
    image: "/images/blog-1.jpg",
    author: "Sophie Martin",
    authorAvatar: "/images/walker-4.jpg",
    date: "2025-09-15",
    category: "Conseils",
    tags: ["promenade", "éducation", "bien-être"],
    views: 1250,
    likes: 89
  },
  {
    id: 2,
    title: "Comment Choisir le Bon Promeneur pour Votre Chien",
    slug: "choisir-bon-promeneur",
    excerpt: "Tous les promeneurs ne se valent pas. Découvrez les critères essentiels pour faire le bon choix.",
    content: `
# Comment Choisir le Bon Promeneur pour Votre Chien

Confier son chien à un promeneur est une décision importante. Voici les critères à prendre en compte.

## Vérifiez les Certifications

Un bon promeneur doit avoir des certifications en premiers secours canins et idéalement une formation en éducation canine.

## Lisez les Avis

Les avis d'autres propriétaires sont précieux. Privilégiez les promeneurs avec de nombreux avis positifs.

## Rencontrez le Promeneur

Organisez une première rencontre pour voir comment votre chien réagit et poser vos questions.

## Vérifiez l'Assurance

Assurez-vous que le promeneur est couvert par une assurance responsabilité civile professionnelle.

## Observez sa Méthode

Un bon promeneur utilise des méthodes positives et respecte le rythme de chaque chien.
    `,
    image: "/images/blog-2.jpg",
    author: "Thomas Dubois",
    authorAvatar: "/images/walker-1.jpg",
    date: "2025-09-20",
    category: "Guides",
    tags: ["promeneur", "sécurité", "conseils"],
    views: 980,
    likes: 67
  }
];

export const realStats = {
  totalUsers: 12547,
  totalWalkers: 523,
  totalBookings: 54892,
  totalRevenue: 1247890,
  averageRating: 4.9,
  activeBookings: 234,
  pendingWalkers: 18,
  monthlyGrowth: 15.3,
  customerSatisfaction: 96.5,
  repeatCustomers: 78.2
};

export const revenueData = [
  { month: "Avr", revenue: 145000 },
  { month: "Mai", revenue: 178000 },
  { month: "Juin", revenue: 195000 },
  { month: "Juil", revenue: 212000 },
  { month: "Août", revenue: 198000 },
  { month: "Sept", revenue: 225000 }
];

export const userDistribution = [
  { name: "Propriétaires", value: 12024, percentage: 95.8 },
  { name: "Promeneurs", value: 523, percentage: 4.2 }
];

