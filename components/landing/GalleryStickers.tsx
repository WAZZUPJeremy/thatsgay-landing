import { ASSETS } from "@/lib/constants";

export function GalleryStickers() {
  const imgs = [ASSETS.oui, ASSETS.non, ASSETS.peutetre, ASSETS.wtf, ASSETS.licorne];
  return (
    <section className="section bg-[#0F1219]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-4xl sm:text-5xl">Stickers & vibes</h2>
        <p className="opacity-90 mt-3 max-w-2xl">Un look assumé, néon et licorne. Parfait pour les stories et le partage viral.</p>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {imgs.map((src, i)=> (
            <div key={i} className="aspect-square rounded-2xl border border-white/10 grid place-items-center bg-black/20 overflow-hidden">
              <img src={src} alt="sticker" className="w-24 h-24 object-contain sticker"/>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
