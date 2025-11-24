export function FeaturesStrip() {
  const feats = [
    { t:"Consentement 1-tap", d:"Bouton Passer + signalement simple" },
    { t:"Jusqu’à 8 potes", d:"En ligne ou IRL" },
    { t:"Partage instant", d:"Stories & memes auto" },
    { t:"Modération active", d:"Ligne claire : fun mais safe" },
  ];
  return (
    <section id="features" className="bg-[#0F1219] section section-wave-top">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {feats.map((f,i)=> (
            <div key={i} className="card p-5">
              <h3 className="font-sans font-semibold">{f.t}</h3>
              <p className="opacity-80 mt-1 text-sm">{f.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
