import { Zap, ShieldCheck, BarChart3, Palette, Globe, Workflow } from 'lucide-react';
import type { ComponentType } from 'react';

type Feature = {
  icon: ComponentType<any>;
  title: string;
  description: string;
  color: string;
};

const features: Feature[] = [
  {
    icon: Zap,
    title: 'Lightning fast',
    description: 'Pages load in under 500ms thanks to our global edge network and aggressive caching.',
    color: 'from-amber-400 to-orange-500',
  },
  {
    icon: Palette,
    title: 'Pixel-perfect design',
    description: 'Beautiful templates designed by award-winning teams. Customize every detail with ease.',
    color: 'from-fuchsia-400 to-pink-500',
  },
  {
    icon: BarChart3,
    title: 'Built-in analytics',
    description: 'Track visitors, conversions, and revenue in real time without third-party scripts.',
    color: 'from-indigo-400 to-violet-500',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise security',
    description: 'SOC 2 Type II certified with end-to-end encryption and SSO support out of the box.',
    color: 'from-emerald-400 to-teal-500',
  },
  {
    icon: Globe,
    title: 'Global by default',
    description: 'Auto-translate to 40+ languages and serve content from 280 edge locations worldwide.',
    color: 'from-sky-400 to-cyan-500',
  },
  {
    icon: Workflow,
    title: 'Powerful integrations',
    description: 'Connect to Stripe, HubSpot, Slack, Zapier and 200+ tools in just one click.',
    color: 'from-rose-400 to-red-500',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">Features</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Everything you need to ship faster
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            A complete toolkit for marketing teams, founders, and designers who want to stop wrestling with code.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="group relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${f.color} text-white shadow-md`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{f.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
