import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function CTA() {
  const [email, setEmail] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="cta" className="py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 px-8 py-16 sm:px-16 sm:py-20 text-center shadow-2xl shadow-indigo-500/30">
          {/* decoration */}
          <div className="absolute inset-0 -z-0 opacity-30">
            <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white blur-3xl" />
            <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-fuchsia-300 blur-3xl" />
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Ready to launch your best page yet?
            </h2>
            <p className="mt-4 text-lg text-indigo-100 max-w-2xl mx-auto">
              Join 12,000+ teams shipping faster with Lumen. Get started in under 60 seconds.
            </p>

            {submitted ? (
              <div className="mt-10 inline-flex items-center gap-2 rounded-xl bg-white/15 backdrop-blur px-5 py-3 text-white">
                <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                <span>Thanks! Check {email} for next steps.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-10 mx-auto flex max-w-md flex-col sm:flex-row gap-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="flex-1 rounded-xl border-0 bg-white/95 px-4 py-3 text-slate-900 placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-800 transition shadow-lg"
                >
                  Get started
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}

            <p className="mt-4 text-sm text-indigo-100/80">
              No credit card required · 14-day free trial · Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
