import { Check } from "lucide-react";

export function Roadmap() {
  const items = [
    { tag:"v1 • Lancement", title:"Core game + rooms + partage story", notes:["Oui/Non/Peut-être/WTF","Rooms privées","Signalement 1-tap"] },
    { tag:"v1.1 • 2025", title:"Stickers combo & thèmes", notes:["Packs événementiels","Sons 8-bit","Pack créateur"] },
    { tag:"v2 • 2025", title:"Création communautaire", notes:["Éditeur de cartes","Défis hebdos","Classements"] },
  ];
  return (
    <section id="roadmap" className="section bg-[#0F1219]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-4xl sm:text-5xl">Roadmap</h2>
        <p className="font-sans opacity-90 mt-3 max-w-2xl">Transparence totale : voici ce qui arrive. Vote les priorités sur Discord.</p>

        <div className="mt-8 relative">
          <div className="absolute left-0 right-0 h-1 rounded-full gradient-bar opacity-60"/>
          <div className="grid md:grid-cols-3 gap-6 relative">
            {items.map((it,i)=> (
              <div key={i} className="card p-6 mt-6">
                <div className="badge mb-2">{it.tag}</div>
                <h3 className="font-sans font-semibold text-lg">{it.title}</h3>
                <ul className="mt-3 space-y-2 opacity-90">
                  {it.notes.map((n,ix)=> (
                    <li key={ix} className="flex items-center gap-2"><Check className="w-4 h-4 text-[var(--teal)]"/> <span>{n}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
