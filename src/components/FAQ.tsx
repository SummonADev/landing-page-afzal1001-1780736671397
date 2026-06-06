import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

type QA = { q: string; a: string };

const faqs: QA[] = [
  {
    q: 'Do I need to know how to code?',
    a: 'Not at all. Lumen is a fully visual builder. If you can drag a slide in Keynote, you can build a page in Lumen.',
  },
  {
    q: 'Can I use my own custom domain?',
    a: "Yes — connect any domain on the Pro plan or higher. We'll auto-provision SSL certificates for you.",
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes. Every paid plan comes with a 14-day free trial. No credit card required to get started.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Absolutely. There are no contracts and you can cancel from your billing settings in two clicks.',
  },
  {
    q: 'Do you offer discounts for non-profits?',
    a: 'Yes — we offer 50% off all paid plans for verified non-profits and educational institutions.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 sm:py-32 bg-slate-50">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">FAQ</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-medium text-slate-900">{f.q}</span>
                  <ChevronDown
                    className={clsx(
                      'h-5 w-5 text-slate-500 transition-transform',
                      isOpen && 'rotate-180'
                    )}
                  />
                </button>
                <div
                  className={clsx(
                    'overflow-hidden transition-all duration-300',
                    isOpen ? 'max-h-40' : 'max-h-0'
                  )}
                >
                  <p className="px-5 pb-4 text-sm leading-6 text-slate-600">{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
