export default function LocaleLoading() {
  return (
    <div className="min-h-[75vh] bg-[var(--cloud-white)]">
      <div className="page-hero-bleed page-hero-bleed--compact animate-pulse">
        <div className="page-hero-bleed__inner">
          <div className="h-3 w-28 rounded-full bg-white/15" />
          <div className="mt-4 h-11 w-80 max-w-full rounded-2xl bg-white/20" />
          <div className="mt-4 h-5 w-96 max-w-full rounded-xl bg-white/12" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl animate-pulse px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="surface-card h-80 bg-white/80 p-5">
            <div className="h-44 rounded-2xl bg-[var(--ice-blue)]" />
            <div className="mt-4 h-5 w-2/3 rounded-lg bg-[var(--ice-blue)]" />
            <div className="mt-2 h-4 w-full rounded-lg bg-[var(--ice-blue)]/70" />
          </div>
          <div className="surface-card h-80 bg-white/80 p-5">
            <div className="h-44 rounded-2xl bg-[var(--ice-blue)]" />
            <div className="mt-4 h-5 w-2/3 rounded-lg bg-[var(--ice-blue)]" />
            <div className="mt-2 h-4 w-full rounded-lg bg-[var(--ice-blue)]/70" />
          </div>
          <div className="surface-card h-80 bg-white/80 p-5">
            <div className="h-44 rounded-2xl bg-[var(--ice-blue)]" />
            <div className="mt-4 h-5 w-2/3 rounded-lg bg-[var(--ice-blue)]" />
            <div className="mt-2 h-4 w-full rounded-lg bg-[var(--ice-blue)]/70" />
          </div>
        </div>
      </div>
    </div>
  );
}
