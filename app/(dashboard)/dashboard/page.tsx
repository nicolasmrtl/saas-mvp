export default function DashboardPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-semibold">Bienvenue sur votre espace</h1>
      <p className="max-w-2xl text-white/70">
        Cet espace est protégé par Clerk. Ajoutez ici vos vues de produit,
        l'onboarding ou vos prochaines étapes.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm text-white/60">Statut</p>
          <p className="mt-3 text-xl font-semibold">Authentifié</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm text-white/60">Prochaine étape</p>
          <p className="mt-3 text-xl font-semibold">Brancher votre logique</p>
        </div>
      </div>
    </section>
  );
}
