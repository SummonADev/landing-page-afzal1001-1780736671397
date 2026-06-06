import { Check } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';

type Plan = {
  name: string;
  description: string;
  monthly: number;
  yearly: number;
  features: string[];
  highlighted?: boolean;
  cta: string;
};

const plans: Plan[] = [
  {
    name: 'Starter',
    description: 'For solo founders and side projects.',
    monthly: 0,
    yearly: 0,
    features: ['1 published page', 'Lumen subdomain', 'Basic analytics', 'Community support'],
    cta: 'Start free',
  },
  {
    name: 'Pro',
    description: 'For growing teams ready to scale.',
    monthly: 29,
    yearly: 24,
    features: [
      'Unlimited pages',
      'Custom domain',
      'Advanced analytics',
      'A/B testing',
      'Priority support',
      'Remove Lumen branding',
    ],
    highlighted: true,
    cta: 'Start 14-day trial',
  },
  {
    name: 'Enterprise',
    description: 'For companies with serious needs.',
    monthly: 99,
    yearly: 79,
    features: [
      'Everything in Pro',
      'SSO & SAML',
      'SOC 2 report',
      'Dedicated success manager',
      'Custom integrations',
      'SLA guarantee',
    ],
    cta: 'Contact sales',
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState<boolean>(true);

  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">Pricing</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Start free. Upgrade when you're ready. Cancel anytime.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center rounded-full border border-slate-200 bg-white p-1">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={clsx(
                'rounded-full px-4 py-1.5 text-sm font-medium transition',
                !yearly ? 'bg-slate-900 text-white' : 'text-slate-600'
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={clsx(
                'rounded-full px-4 py-1.5 text-sm font-medium transition flex items-center gap-2',
                yearly ? 'bg-slate-900 text-white' : 'text-slate-600'
              )}
            >
              Yearly
              <span className="rounded-full bg-emerald-100 text-emerald-700 px-2 py-0.5 text-xs font-semibold">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((p) => {
            const price = yearly ? p.yearly : p.monthly;
            return (
              <div
                key={p.name}
                className={clsx(
                  'relative rounded-2xl p-8 transition',
                  p.highlighted
                    ? 'bg-slate-900 text-white shadow-2xl shadow-indigo-500/20 ring-1 ring-slate-900 scale-[1.02]'
                    : 'bg-white border border-slate-200 shadow-sm'
                )}
              >
                {p.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-3 py-1 text-xs font-semibold text-white shadow-md">
                    Most popular
                  </div>
                )}
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className={clsx('mt-1 text-sm', p.highlighted ? 'text-slate-300' : 'text-slate-500')}>
                  {p.description}
                </p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">${price}</span>
                  <span className={clsx('text-sm', p.highlighted ? 'text-slate-400' : 'text-slate-500')}>
                    /mo
                  </span>
                </div>
                <button
                  type="button"
                  className={clsx(
                    'mt-6 w-full rounded-xl px-4 py-2.5 text-sm font-semibold transition',
                    p.highlighted
                      ? 'bg-white text-slate-900 hover:bg-slate-100'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  )}
                >
                  {p.cta}
                </button>
                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check
                        className={clsx(
                          'h-5 w-5 flex-shrink-0',
                          p.highlighted ? 'text-emerald-400' : 'text-emerald-500'
                        )}
                      />
                      <span className={p.highlighted ? 'text-slate-200' : 'text-slate-700'}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
