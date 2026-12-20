export type PlanId = 'free' | 'starter' | 'plus' | 'studio';
export const PLANS = [
  { id: 'free' as PlanId, name: 'Free', price: 0, credits: 25, blurb: 'Try your assistant on a few real errands.',
    link: '', features: ['25 credits / month', 'Chat with persistent memory', '3 saved tasks', 'Community support'] },
  { id: 'starter' as PlanId, name: 'Starter', price: 47, credits: 300, blurb: 'For one person clearing a steady stream of busywork.',
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER || '', features: ['300 credits / month', 'Unlimited saved tasks', 'Daily & weekly schedules', 'Credentials vault notes', 'Email support'] },
  { id: 'plus' as PlanId, name: 'Plus', price: 57, credits: 1000, blurb: 'More headroom for heavier daily workloads.', popular: true,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_PLUS || '', features: ['1,000 credits / month', 'Everything in Starter', 'Priority processing', 'Unlimited memories', 'Priority support'] },
  { id: 'studio' as PlanId, name: 'Studio', price: 97, credits: 4000, blurb: 'For small teams running a lot of work through one assistant.',
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STUDIO || '', features: ['4,000 credits / month', 'Everything in Plus', 'Highest rate limits', 'Early access to new tools', 'Dedicated onboarding'] },
];
export const planById = (id: string) => PLANS.find((p) => p.id === id) ?? PLANS[0];
export const planByAmount = (cents: number) =>
  ({ 4700: 'starter', 5700: 'plus', 9700: 'studio' } as Record<number, PlanId>)[cents];
