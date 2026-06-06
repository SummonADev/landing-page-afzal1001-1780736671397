const logos = ['ACME', 'Globex', 'Initech', 'Umbrella', 'Stark Co', 'Wayne', 'Hooli'];

export default function LogoCloud() {
  return (
    <section className="border-y border-slate-200/70 bg-slate-50/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
        <p className="text-center text-sm font-medium text-slate-500">
          Trusted by ambitious teams at
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {logos.map((l) => (
            <span
              key={l}
              className="text-xl sm:text-2xl font-bold tracking-tight text-slate-400 hover:text-slate-700 transition"
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
