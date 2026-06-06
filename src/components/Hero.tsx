import { ArrowRight, Play, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-40 h-[480px] w-[480px] rounded-full bg-indigo-200/40 blur-3xl" />
        <div className="absolute -top-20 right-0 h-[480px] w-[480px] rounded-full bg-fuchsia-200/40 blur-3xl" />
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:48px_48px]"
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-700 shadow-sm backdrop-blur">
            <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            New: AI-powered page builder is live
            <ArrowRight className="h-3 w-3" />
          </div>

          <h1 className="mt-6 text-4xl sm:text-6xl font-bold tracking-tight text-slate-900">
            Build landing pages that{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
              actually convert
            </span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Lumen is the no-code platform trusted by 12,000+ teams to launch fast, beautiful pages.
            Drag, drop, publish — and watch your conversion rate climb.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#cta"
              className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition"
            >
              Start free trial
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-base font-semibold text-slate-900 hover:bg-slate-50 transition"
            >
              <Play className="h-4 w-4 text-indigo-600" />
              Watch demo
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-1 font-medium text-slate-700">4.9</span>
            </div>
            <span>·</span>
            <span>2,400+ reviews</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">No credit card required</span>
          </div>
        </div>

        {/* Hero visual */}
        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="rounded-2xl border border-slate-200 bg-white/70 p-2 shadow-2xl shadow-indigo-500/10 backdrop-blur">
            <div className="rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 p-8 sm:p-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: 'Visitors', value: '48,219', delta: '+12.4%' },
                  { title: 'Conversion', value: '7.8%', delta: '+2.1%' },
                  { title: 'Revenue', value: '$92,410', delta: '+18.7%' },
                ].map((c) => (
                  <div
                    key={c.title}
                    className="rounded-xl bg-white/5 ring-1 ring-white/10 p-5 backdrop-blur"
                  >
                    <div className="text-xs uppercase tracking-wider text-slate-400">{c.title}</div>
                    <div className="mt-2 text-3xl font-bold text-white">{c.value}</div>
                    <div className="mt-1 text-sm text-emerald-400">{c.delta} this week</div>
                  </div>
                ))}
              </div>
              <div className="mt-8 h-40 rounded-xl bg-white/5 ring-1 ring-white/10 flex items-end gap-2 p-4">
                {[40, 65, 50, 75, 55, 85, 70, 90, 60, 95, 80, 100].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-md bg-gradient-to-t from-indigo-500 to-fuchsia-400"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -left-4 sm:-left-10 top-10 hidden sm:block animate-float">
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl">
              <div className="text-xs text-slate-500">Live signups</div>
              <div className="mt-0.5 text-lg font-bold text-slate-900">+247 today</div>
            </div>
          </div>
          <div className="absolute -right-4 sm:-right-10 bottom-10 hidden sm:block animate-float" style={{ animationDelay: '1.5s' }}>
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl">
              <div className="text-xs text-slate-500">Avg. load time</div>
              <div className="mt-0.5 text-lg font-bold text-emerald-600">0.42s</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
