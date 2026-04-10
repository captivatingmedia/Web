import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-11-20.acacia',
  typescript: true,
})

export const PLANS = {
  free: {
    name: 'Free',
    description: 'Get started for free',
    price: 0,
    priceId: null,
    features: [
      'Up to 3 projects',
      '1 GB storage',
      'Community support',
    ],
  },
  pro: {
    name: 'Pro',
    description: 'For power users',
    monthlyPrice: 19,
    yearlyPrice: 190,
    monthlyPriceId: process.env.STRIPE_PRICE_ID_PRO_MONTHLY,
    yearlyPriceId: process.env.STRIPE_PRICE_ID_PRO_YEARLY,
    features: [
      'Unlimited projects',
      '100 GB storage',
      'Priority support',
      'Advanced analytics',
      'API access',
    ],
  },
} as const
