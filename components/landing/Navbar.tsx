import { ASSETS } from "@/lib/constants";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-40 backdrop-blur bg-black/30 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="#top" className="font-display text-xl flex items-center gap-2">
          <img src={ASSETS.licorne} alt="logo" className="w-6 h-6"/>
          thatsgay?
        </a>
        <div className="hidden sm:flex items-center gap-5 text-sm">
          <a href="#about" className="opacity-90 hover:opacity-100">À propos</a>
          <a href="#features" className="opacity-90 hover:opacity-100">Fonctionnalités</a>
          <a href="#demo" className="opacity-90 hover:opacity-100">Comment jouer</a>
          <a href="#roadmap" className="opacity-90 hover:opacity-100">Roadmap</a>
          <a href="#download" className="btn-primary">Télécharger</a>
        </div>
      </div>
    </nav>
  );
}
