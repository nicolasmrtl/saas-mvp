import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.25),_transparent_55%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black via-black/80 to-transparent" />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8">
        <div className="text-sm font-semibold uppercase tracking-[0.4em] text-white/60">
          SaaS MVP
        </div>
        <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
          <span>Plateforme</span>
          <span>Tarifs</span>
          <span>Ressources</span>
        </nav>
        <Link
          href="/sign-in"
          className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white/80 transition hover:border-white/40 hover:text-white"
        >
          Se connecter
        </Link>
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-24 pt-12 lg:flex-row lg:items-center">
        <div className="flex-1 space-y-6">
          <p className="text-xs uppercase tracking-[0.6em] text-white/50">
            Launch fast
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Un SaaS premium, prêt à scaler.
          </h1>
          <p className="max-w-xl text-base text-white/70 sm:text-lg">
            Architecture claire, authentification intégrée et expérience sobre pour
            transformer vos visiteurs en utilisateurs.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/sign-in"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
            >
              Get started
            </Link>
            <button
              type="button"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
            >
              Découvrir
            </button>
          </div>
        </div>

        <div className="flex-1">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-8 shadow-[0_0_60px_rgba(99,102,241,0.15)]">
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/50">
                <span>Insights</span>
                <span>Realtime</span>
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-black/50 p-5">
                  <p className="text-sm text-white/60">Activation</p>
                  <p className="mt-2 text-3xl font-semibold text-white">92%</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/50 p-5">
                  <p className="text-sm text-white/60">Pipeline</p>
                  <p className="mt-2 text-3xl font-semibold text-white">€128k</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs text-white/50">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Synchronisation active
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
