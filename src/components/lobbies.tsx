import { useSiteConfig, type LobbyTier } from "@/lib/site-config";
import { Check } from "lucide-react";

function Card({ tier, featured }: { tier: LobbyTier; featured?: boolean }) {
  return (
    <div
      className={`relative rounded-2xl p-6 md:p-8 flex flex-col ${
        featured ? "glass-strong neon-border animate-pulse-glow" : "glass"
      }`}
    >
      {featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[var(--neon)] to-[var(--neon-2)] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
          Most Popular
        </div>
      )}
      <div className="text-sm uppercase tracking-[0.2em] text-muted-foreground">{tier.time}</div>
      <h3 className="mt-1 font-display text-2xl font-bold">{tier.name}</h3>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="font-display text-5xl font-black neon-text">₹{tier.price}</span>
        <span className="text-sm text-muted-foreground">/ slot</span>
      </div>
      <div className="mt-1 text-xs text-muted-foreground">{tier.matches} matches per lobby</div>

      <ul className="mt-6 space-y-3 text-sm flex-1">
        {tier.perks.map((p) => (
          <li key={p} className="flex items-center gap-2">
            <Check className="h-4 w-4 text-[var(--neon)]" /> {p}
          </li>
        ))}
      </ul>

      <a
        href="#payment"
        className={`mt-8 inline-flex justify-center rounded-xl px-5 py-3 font-semibold transition ${
          featured
            ? "bg-gradient-to-r from-[var(--neon)] to-[var(--neon-2)] text-primary-foreground neon-glow hover:scale-[1.02]"
            : "glass-strong hover:bg-white/10"
        }`}
      >
        Join {tier.name}
      </a>
    </div>
  );
}

export function Lobbies() {
  const cfg = useSiteConfig();
  return (
    <section id="lobbies" className="relative mx-auto max-w-7xl px-4 py-20 md:px-8">
      <div className="text-center max-w-2xl mx-auto">
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Choose your lobby</div>
        <h2 className="mt-2 font-display text-4xl md:text-5xl font-bold neon-text">Pick. Pay. Play.</h2>
        <p className="mt-3 text-muted-foreground">
          Three tiers built for casuals, grinders, and pros. Fixed slots — first paid, first locked.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <Card tier={cfg.lobbies.mini} />
        <Card tier={cfg.lobbies.mega} featured />
        <Card tier={cfg.lobbies.live} />
      </div>
    </section>
  );
}
