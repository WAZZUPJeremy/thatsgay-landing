import { Check, X, HelpCircle, Sparkles, Users, Share2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COLOR_MAP } from "@/lib/constants";

export function MockupPhone() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="absolute inset-0 -z-10 blur-3xl opacity-30" style={{background:"radial-gradient(40% 40% at 30% 30%, var(--pink), transparent), radial-gradient(40% 40% at 70% 60%, var(--blue), transparent)"}}/>
      <div className="rounded-[2rem] border border-[rgba(255,255,255,.08)] p-3 bg-[#0B0E13]">
        <div className="rounded-[1.6rem] overflow-hidden bg-[#0F1219]">
          <header className="p-4 flex items-center justify-between">
            <span className="font-display text-lg">thatsgay?</span>
            <span className="tag">Room #AB3</span>
          </header>
          <div className="p-4 space-y-3">
            <CardOption color="pink" Icon={Check} label="OUI (tell me more)"/>
            <CardOption color="blue" Icon={X} label="NON (next)"/>
            <CardOption color="lime" Icon={HelpCircle} label="PEUT-ÊTRE (débat)"/>
            <CardOption color="purple" Icon={Sparkles} label="WTF (plot twist)"/>
          </div>
          <div className="p-4 flex items-center justify-between border-t border-[rgba(255,255,255,.06)]">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 opacity-80"/>
              <span className="text-sm opacity-80">6 en ligne</span>
            </div>
            <Button className="btn-primary inline-flex items-center gap-2"><Share2 className="w-4 h-4"/> Partager</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CardOptionProps {
  color: keyof typeof COLOR_MAP;
  Icon: React.ElementType;
  label: string;
}

function CardOption({ color, Icon, label }: CardOptionProps) {
  const colorValue = COLOR_MAP[color];
  return (
    <div className="rounded-2xl p-4 flex items-center justify-between select-none" style={{background:`linear-gradient(180deg, rgba(255,255,255,.02), rgba(255,255,255,.00))`, border:"1px solid rgba(255,255,255,.08)"}}>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{background:`color-mix(in lab, ${colorValue} 18%, transparent)`}}>
          <Icon className="w-5 h-5" style={{color: colorValue}}/>
        </div>
        <p className="font-sans font-semibold">{label}</p>
      </div>
      <ArrowRight className="w-5 h-5 opacity-60"/>
    </div>
  );
}
