import { Check, ShieldCheck, Users } from "lucide-react";
import { ASSETS } from "@/lib/constants";

export function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="font-display text-4xl sm:text-5xl">C’est quoi thatsgay ?</h2>
          <p className="font-sans text-lg opacity-90 mt-4">
            Un jeu social <b>second degré</b> pour rire avec ses potes, pas d’eux. Des cartes absurdes,
            des votes rapides, et un débat safe.
          </p>
          <ul className="mt-5 space-y-3 opacity-90">
            <li className="flex items-start gap-3"><Check className="w-5 h-5 text-[var(--teal)] mt-1"/> Règles simples : Oui / Non / Peut-être / WTF</li>
            <li className="flex items-start gap-3"><ShieldCheck className="w-5 h-5 text-[var(--pink)] mt-1"/> Bouton Passer, NSFW off par défaut, modération stricte</li>
            <li className="flex items-start gap-3"><Users className="w-5 h-5 text-[var(--blue)] mt-1"/> Joue en privé ou en public jusqu’à 8 amis</li>
          </ul>
        </div>
        <div className="relative">
          <img src={ASSETS.licorneFull} alt="licorne" className="w-full max-w-md mx-auto sticker"/>
        </div>
      </div>
    </section>
  );
}
