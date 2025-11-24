import { useState } from "react";
import { Apple, Play, Rocket, Mail, Instagram, Share2, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");
  const [status, setStatus] = useState<"idle"|"ok"|"error">("idle");

  async function subscribe(e: React.FormEvent){
    e.preventDefault();
    setStatus("idle");
    const ok = email && email.indexOf('@') > 0 && email.split('@')[1]?.includes('.');
    if(!ok){ setStatus("error"); return; }
    try{
      const res = await fetch('/api/subscribe', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email, hp }) });
      if(!res.ok) throw new Error('bad');
      setStatus("ok"); setEmail(""); setHp("");
    }catch{ setStatus("error"); }
  }
  return (
    <section id="download" className="section night-pop">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl">Prêt à jouer ?</h2>
            <p className="font-sans text-lg opacity-90 mt-4">Télécharge l’app ou rejoins la bêta. Tu peux aussi tester une démo web directement.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn-primary inline-flex items-center gap-2" href="#"><Apple className="w-5 h-5"/> App Store</a>
              <a className="btn-primary inline-flex items-center gap-2" href="#"><Play className="w-5 h-5"/> Google Play</a>
              <a className="btn-ghost inline-flex items-center gap-2" href="#"><Rocket className="w-5 h-5"/> TestFlight / Beta</a>
            </div>
            <form onSubmit={subscribe} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-lg">
              <input type="text" value={hp} onChange={e=>setHp(e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <div className="flex-1">
                <label className="sr-only" htmlFor="email">Email</label>
                <input id="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Ton email (bêta privée)" className="w-full px-4 py-3 rounded-xl bg-black/30 border border-white/15 focus:outline-none focus:ring-2 focus:ring-[var(--pink)]"/>
              </div>
              <Button type="submit" className="btn-primary inline-flex items-center gap-2"><Mail className="w-5 h-5"/> Rejoindre la bêta</Button>
            </form>
            {status!=="idle" && (
              <p className={`mt-2 text-sm ${status==='ok'? 'text-[var(--lime)]':'text-red-400'}`}>
                {status==='ok'? 'Merci ! Tu es sur liste d’attente ✨' : 'Oups, réessaie avec un email valide.'}
              </p>
            )}
          </div>
          <div className="card p-6">
            <h3 className="font-sans font-semibold">Rejoins-nous sur les réseaux</h3>
            <p className="opacity-80 mt-1">Memes, teasers, appels à idées.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a className="btn-ghost inline-flex items-center gap-2" href="#"><Instagram className="w-5 h-5"/> Instagram</a>
              <a className="btn-ghost inline-flex items-center gap-2" href="#"><Share2 className="w-5 h-5"/> TikTok</a>
              <a className="btn-ghost inline-flex items-center gap-2" href="#"><LinkIcon className="w-5 h-5"/> Discord</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
