export function Footer() {
  return (
    <footer className="section pt-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <p className="font-display text-2xl">thatsgay?</p>
            <p className="opacity-80 mt-2 max-w-sm">On rit avec les gens, pas des gens. Bouton ‘Passer’, NSFW off par défaut, modération stricte.</p>
          </div>
          <div>
            <h4 className="font-sans font-semibold">Produit</h4>
            <ul className="mt-3 space-y-2 opacity-90">
              <li><a href="#demo" className="underline">Comment ça marche</a></li>
              <li><a href="#roadmap" className="underline">Roadmap</a></li>
              <li><a href="#download" className="underline">Télécharger</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-sans font-semibold">Légal</h4>
            <ul className="mt-3 space-y-2 opacity-90">
              <li><a href="#" className="underline">CGU</a></li>
              <li><a href="#" className="underline">Charte communauté</a></li>
              <li><a href="#" className="underline">Contact</a></li>
            </ul>
          </div>
        </div>
        <p className="opacity-60 mt-10 text-sm">© 2025 thatsgay? • Fonts: Space Grotesk + Inter • Icons: lucide</p>
      </div>
    </footer>
  );
}
