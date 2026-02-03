export const BILLING_PERIODS = [
  {
    label: 'Monthly',
    key: 'monthly',
    saving: null,
  },
  {
    label: 'Annually',
    key: 'yearly',
    saving: '20%',
  },
] as const;

const AMOUNTS = {
  free: {
    monthly: 0,
    yearly: 0,
  },
  plus: {
    monthly: 15,
    yearly: 144,
  },
  pro: {
    monthly: 40,
    yearly: 384,
  },
  enterprise: {
    monthly: null,
    yearly: null,
  },
};

export type TBILLING_PLAN = (typeof BILLING_PLANS)[number];
export const BILLING_PLANS = [
  {
    name: 'Vendeur Certifié',
    description:
      'Tout ce dont vous avez besoin pour vendre en ligne au Bénin. Sans frais cachés.',
    pricing: {
      monthly: {
        amount: 0,
        formattedPrice: '0 FCFA',
        stripeId: null,
      },
      yearly: {
        amount: 0,
        formattedPrice: '0 FCFA',
        stripeId: null,
      },
    },
    features: [
      'Création de boutique gratuite',
      'Ajout de produits illimité',
      'Tableau de bord de gestion',
      'Visibilité nationale',
      'Support technique 7j/7',
      'Commission uniquement sur vente',
    ],
    cta: 'Commencer gratuitement',
    popular: true,
  },
];

