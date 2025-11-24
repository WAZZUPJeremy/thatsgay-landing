import { Rocket, Laugh, Share2, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";
import { ASSETS } from "@/lib/constants";
import { MockupPhone } from "./MockupPhone";

export function HowItWorks() {
  const steps = [
    { title:"Lance une partie", desc:"Invite tes potes ou rejoins une room. Joker ‘Passer’ dispo.", icon:<Rocket className="w-5 h-5"/> },
    { title:"Vote & débat", desc:"Oui / Non / Peut-être / WTF — parle sans méchanceté.", icon:<Laugh className="w-5 h-5"/> },
    { title:"Partage & enchaîne", desc:"Résultats instantanés, partage en story, relance de thème.", icon:<Share2 className="w-5 h-5"/> },
  ];
  return (
    <section id="demo" className="section section-wave-top">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl">Comment jouer ?</h2>
            <p className="font-sans text-lg opacity-90 mt-4 max-w-xl">
              Parties 2–5 minutes, parfait pour les pauses et les pré-soirs. Règle d’or :
              on rit <b>avec</b> les gens, pas <b>des</b> gens.
            </p>
            <ul className="mt-6 space-y-4">
              {steps.map((s,i)=> (
                <li key={i} className="flex gap-3">
                  <div className="mt-1 w-9 h-9 rounded-xl flex items-center justify-center" style={{background:"rgba(45,123,255,.15)", color:"var(--blue)"}}>{s.icon}</div>
                  <div>
                    <p className="font-sans font-semibold">{s.title}</p>
                    <p className="opacity-80">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-4">
              <a href="#download" className="btn-primary inline-flex items-center gap-2"><Rocket className="w-5 h-5"/> Commencer</a>
              <a href="#download" className="btn-ghost inline-flex items-center gap-2"><HelpCircle className="w-5 h-5"/> Voir un exemple</a>
            </div>
          </div>
          <motion.div className="card p-6 relative overflow-hidden" initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{ once:true }}>
            <MockupPhone />
            <img src={ASSETS.inviter} alt="inviter" className="absolute -right-3 -top-4 w-20 sticker"/>
            <img src={ASSETS.partage} alt="partage" className="absolute -left-3 -bottom-5 w-24 sticker"/>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
