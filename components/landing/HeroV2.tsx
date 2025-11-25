import { ASSETS } from "@/lib/constants";
import { GridBackground } from "./GridBackground";
import { MockupPhone } from "./MockupPhone";

export function HeroV2() {
  return (
    <header className="relative night-pop overflow-hidden section">
      <div className="absolute inset-0 opacity-30 pointer-events-none" aria-hidden>
        <GridBackground />
      </div>
      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="badge">Humour bienveillant</span>
              <span className="badge">16–30 ans</span>
              <span className="badge">Parties 2–5 min</span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl leading-[1.05]">
              L’app qui transforme
              <span className="unicorn-text"> les débats absurdes </span>
              en fous rires entre potes.
            </h1>
            <p className="font-sans text-lg mt-5 opacity-90 max-w-xl">
              Choisis une carte, vote <b>Oui / Non / Peut-être / WTF</b>, pars en débat —
              on garde le fun, on coupe la méchanceté.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#download" className="btn-primary">Télécharger</a>
              <a href="#demo" className="btn-ghost">Essayer la démo web</a>
            </div>
          </div>
          <div className="relative">
            <MockupPhone />
            <img src={ASSETS.oui} className="sticker absolute -right-6 -top-6 w-24 rotate-6 float-slow" alt="oui"/>
            <img src={ASSETS.non} className="sticker absolute right-10 -bottom-8 w-24 -rotate-6 float-mid" alt="non"/>
            <img src={ASSETS.peutetre} className="sticker absolute -left-6 top-10 w-24 rotate-3 float-fast" alt="peut-etre"/>
            <img src={ASSETS.wtf} className="sticker absolute left-16 bottom-0 w-20 -rotate-3 float-mid" alt="wtf"/>
          </div>
        </div>
      </div>
    </header>
  );
}
