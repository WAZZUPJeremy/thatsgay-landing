import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ASSETS } from "@/lib/constants";

const CARDS = [
  {img:ASSETS.oui, caption:"Porter un tote bag de ton ex, c’est…?"},
  {img:ASSETS.non, caption:"Pleurer devant Fast & Furious, c’est…?"},
  {img:ASSETS.peutetre, caption:"Partager son dessert avec le prof de sport, c’est…?"},
  {img:ASSETS.wtf, caption:"Mettre 3 pulls à la plage, c’est…?"},
] as const;

function useCarousel(length: number, interval = 2500) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const it = setInterval(() => setIndex(i => (i + 1) % length), interval);
    return () => clearInterval(it);
  }, [length, interval]);
  return index;
}

function useLiveCounter() {
  const [stats, setStats] = useState({ plays: 12480, debates: 4680 });

  useEffect(() => {
    const it = setInterval(() => {
      setStats(prev => ({
        plays: prev.plays + Math.floor(Math.random() * 7),
        debates: prev.debates + Math.floor(Math.random() * 3)
      }));
    }, 1200);
    return () => clearInterval(it);
  }, []);

  return stats;
}

function LiveCounter() {
  const { plays, debates } = useLiveCounter();
  return (
    <div className="card p-6">
      <h3 className="font-sans font-semibold text-lg">Cette semaine</h3>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="p-4 rounded-2xl bg-[rgba(255,45,161,.08)]">
          <p className="text-sm opacity-80">Parties jouées</p>
          <p className="font-display text-4xl mt-1">{plays.toLocaleString('fr-FR')}</p>
        </div>
        <div className="p-4 rounded-2xl bg-[rgba(45,123,255,.08)]">
          <p className="text-sm opacity-80">Débats lancés</p>
          <p className="font-display text-4xl mt-1">{debates.toLocaleString('fr-FR')}</p>
        </div>
      </div>
    </div>
  );
}

function UGCCarousel() {
  const index = useCarousel(CARDS.length);

  return (
    <div className="card p-4 overflow-hidden">
      <div className="flex items-center justify-between px-2">
        <h3 className="font-sans font-semibold text-lg">Stories qui font parler</h3>
        <div className="flex gap-1">
          {CARDS.map((_,i)=> (
            <span key={i} className={`h-1 w-6 rounded-full ${i===index? 'bg-[var(--pink)]':'bg-white/20'}`} />
          ))}
        </div>
      </div>
      <div className="mt-4 relative h-56">
        {CARDS.map((c,i)=> (
          <motion.div key={i} className="absolute inset-0 grid place-items-center" animate={{opacity: index===i?1:0, scale: index===i?1:0.98}} transition={{duration:.4}}>
            <div className="relative w-full max-w-xs aspect-[9/16] rounded-[1.25rem] overflow-hidden border border-white/10 bg-black/20">
              <img src={c.img} alt="sticker" className="absolute inset-0 w-28 h-28 object-contain m-auto sticker"/>
              <div className="absolute inset-x-3 bottom-3 p-3 rounded-xl bg-black/50 backdrop-blur">
                <p className="text-sm">{c.caption}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function SocialProof() {
  return (
    <section className="section">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-4xl sm:text-5xl">Pourquoi ça buzz ?</h2>
        <p className="font-sans text-lg opacity-90 mt-4 max-w-2xl">Courbes néon, licorne mascotte, punchlines potaches – parfait pour les stories. Ligne claire : fun mais safe.</p>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {[{title:"Fait pour TikTok",desc:"Formats courts, réactions en chaîne, partage 1-tap."},{title:"Convivial",desc:"Joue IRL ou en ligne, jusqu’à 8."},{title:"Inclusif",desc:"‘Passer’ toujours dispo. Modération stricte."}].map((c,i)=> (
            <div key={i} className="card p-6">
              <h3 className="font-sans font-semibold text-lg">{c.title}</h3>
              <p className="opacity-80 mt-2">{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-8 items-start">
          <LiveCounter />
          <UGCCarousel />
        </div>
      </div>
    </section>
  );
}
