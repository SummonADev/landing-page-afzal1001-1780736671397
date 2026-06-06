import { Quote } from 'lucide-react';

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  color: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      'Lumen cut our launch time from weeks to hours. Our last campaign drove a 38% lift in signups — pretty wild for a single afternoon of work.',
    name: 'Sarah Chen',
    role: 'Head of Growth, Northwind',
    initials: 'SC',
    color: 'from-indigo-500 to-violet-500',
  },
  {
    quote:
      "I've used every page builder out there. Lumen is the first one that feels designed by people who actually ship marketing sites.",
    name: 'Marcus Johnson',
    role: 'Founder, Helix Labs',
    initials: 'MJ',
    color: 'from-rose-500 to-pink-500',
  },
  {
    quote:
      'The built-in analytics replaced three separate tools for us. Onboarding the rest of the marketing team took under 20 minutes.',
    name: 'Priya Patel',
    role: 'CMO, Brightline',
    initials: 'PP',
    color: 'from-emerald-500 to-teal-500',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">Testimonials</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Loved by teams that ship
          </h2>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="relative rounded-2xl bg-white p-6 shadow-sm border border-slate-200"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-slate-100" />
              <blockquote className="text-slate-700 leading-7">"{t.quote}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${t.color} text-white text-sm font-semibold`}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
