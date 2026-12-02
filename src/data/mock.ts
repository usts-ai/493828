export const categories = [
  {
    id: 'consommables',
    name: 'Consommables',
    count: 142,
    image:
      'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'instruments',
    name: 'Instruments',
    count: 98,
    image:
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'hygiene',
    name: 'Hygiène & asepsie',
    count: 76,
    image:
      'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    id: 'protheses',
    name: 'Prothèses & labo',
    count: 64,
    image:
      'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'imagerie',
    name: 'Imagerie',
    count: 51,
    image:
      'https://images.pexels.com/photos/6529117/pexels-photo-6529117.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    id: 'equipements',
    name: 'Équipements',
    count: 69,
    image:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80',
  },
];

export const products = [
  {
    id: 'p1',
    name: 'Kit rotatif premium',
    ref: 'ORL-RT-2048',
    category: 'Instruments',
    price: '189,00',
    stock: true,
    image:
      'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'p2',
    name: 'Gants nitrile bleus (boîte 100)',
    ref: 'ORL-GN-1102',
    category: 'Hygiène & asepsie',
    price: '12,90',
    stock: true,
    image:
      'https://images.pexels.com/photos/3845625/pexels-photo-3845625.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'p3',
    name: 'Lampe à photopolymériser LED',
    ref: 'ORL-LP-3310',
    category: 'Équipements',
    price: '249,00',
    stock: true,
    image:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'p4',
    name: 'Composite nanohybride A2',
    ref: 'ORL-CM-4415',
    category: 'Consommables',
    price: '34,50',
    stock: true,
    image:
      'https://images.pexels.com/photos/3845126/pexels-photo-3845126.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'p5',
    name: 'Miroir dentaire manche titanium',
    ref: 'ORL-MD-0981',
    category: 'Instruments',
    price: '18,75',
    stock: false,
    image:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'p6',
    name: 'Unité de soin compacte Pro',
    ref: 'ORL-US-7800',
    category: 'Équipements',
    price: '4 290,00',
    stock: true,
    image:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
  },
];

export const benefits = [
  {
    title: 'Prix professionnels B2B',
    text: 'Tarifs négociés pour cabinets, laboratoires et centrales d’achat.',
  },
  {
    title: '500 références certifiées',
    text: 'Catalogue structuré, fiches détaillées et photos haute définition.',
  },
  {
    title: 'Commande & facturation',
    text: 'Paiement en ligne, virement ou facture selon votre compte validé.',
  },
  {
    title: 'Suivi en temps réel',
    text: 'Historique, statuts de livraison et documents accessibles 24/7.',
  },
];

export const faqs = [
  {
    q: 'Comment ouvrir un compte professionnel ?',
    a: 'Inscrivez votre structure, transmettez vos pièces, et accédez aux tarifs B2B après validation.',
  },
  {
    q: 'Quels modes de paiement sont disponibles ?',
    a: 'Carte bancaire, PayPal, virement SEPA et paiement sur facture pour les comptes agréés.',
  },
  {
    q: 'Les fiches produits sont-elles optimisées SEO et GEO ?',
    a: 'Oui : balisage Schema.org, descriptions structurées et contenus exploitables par les moteurs IA.',
  },
];

export const navLinks = [
  { label: 'Catalogue', href: '#catalogue' },
  { label: 'Catégories', href: '#categories' },
  { label: 'Espace B2B', href: '#b2b' },
  { label: 'FAQ', href: '#faq' },
];
