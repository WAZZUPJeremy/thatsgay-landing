export function FAQSection() {
  const data = [
    {q:"C’est méchant ?", a:"Non. On rit avec les gens, pas des gens. Bouton Passer et signalement 1-tap + modération."},
    {q:"C’est pour quel âge ?", a:"Public 16–30 ans principalement. NSFW off par défaut."},
    {q:"On joue comment ?", a:"Crée une room, invite tes potes, votez et débattez. 2–5 minutes la manche."},
    {q:"L’app est payante ?", a:"L’appli est gratuite au lancement. Options cosmétiques ensuite (stickers, thèmes)."},
  ];
  return (
    <section className="section">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-4xl sm:text-5xl">FAQ</h2>
        <div className="mt-6 space-y-3">
          {data.map((f,i)=> (
            <details key={i} className="group border border-white/10 rounded-xl p-4 bg-black/20">
              <summary className="cursor-pointer font-sans font-semibold list-none flex items-center justify-between">
                {f.q}
                <span className="ml-4 text-[var(--pink)]">+</span>
              </summary>
              <p className="opacity-90 mt-3">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
