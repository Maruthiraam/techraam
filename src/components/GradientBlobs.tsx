import { Atom, Sparkles, Star, Zap } from "lucide-react";

export function GradientBlobs() {
  return (
    <div className="planetary-background" aria-hidden="true">
      <div className="comic-web comic-web--upper-right" />
      <div className="comic-web comic-web--lower-left" />
      <div className="arcane-seal arcane-seal--left" />
      <div className="arcane-seal arcane-seal--right" />
      <div className="comic-motif comic-motif--star"><Star className="h-7 w-7" strokeWidth={1.25} /></div>
      <div className="comic-motif comic-motif--zap"><Zap className="h-6 w-6" strokeWidth={1.5} /></div>
      <div className="comic-motif comic-motif--atom"><Atom className="h-8 w-8" strokeWidth={1.2} /></div>
      <div className="comic-motif comic-motif--sparkles"><Sparkles className="h-7 w-7" strokeWidth={1.25} /></div>
      <div className="planet-orbit planet-orbit--outer">
        <span className="planet planet--ringed" />
      </div>
      <div className="planet-orbit planet-orbit--middle">
        <span className="planet planet--ocean" />
      </div>
      <div className="planet-orbit planet-orbit--inner">
        <span className="planet planet--amber" />
      </div>
    </div>
  );
}
