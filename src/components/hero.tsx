import { useCountdown, useSiteConfig } from "@/lib/site-config";

function Cell({ label, value }: { label: string; value: number }) {
  const display = String(value).padStart(2, "0");
  return (
    <div className="glass rounded-xl px-4 py-3 text-center min-w-[72px] neon-border">
      <div className="font-display text-3xl md:text-4xl font-bold neon-text tabular-nums">
        {display}
      </div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

export function Hero() {
  const cfg = useSiteConfig();
  const { d, h, m, s, done } = useCountdown(cfg.countdownTarget);
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[var(--neon)]/30 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-32 text-center">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-[var(--neon)] animate-pulse" />
          {cfg.tournamentName} · LIVE SOON
        </div>
        <h1 className="mt-6 font-display text-5xl md:text-8xl font-black neon-text leading-[0.95]">
          {cfg.siteName}
        </h1>
        <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
          {cfg.tagline} Compete in Mini, Mega &amp; Live lobbies. Cash rewards, instant group links, zero lag.
        </p>

        <div className="mt-10 flex justify-center gap-3 md:gap-4 flex-wrap">
          {done ? (
            <div className="font-display text-2xl neon-text">GO! Tournament Live</div>
          ) : (
            <>
              <Cell label="Days" value={d} />
              <Cell label="Hours" value={h} />
              <Cell label="Mins" value={m} />
              <Cell label="Secs" value={s} />
            </>
          )}
        </div>

        <div className="mt-10 flex justify-center gap-3 flex-wrap">
          <a
            href="#lobbies"
            className="rounded-xl bg-gradient-to-r from-[var(--neon)] to-[var(--neon-2)] px-7 py-3.5 font-semibold text-primary-foreground animate-pulse-glow hover:scale-[1.03] transition"
          >
            Register Now
          </a>
          <a
            href="#guide"
            className="rounded-xl glass-strong px-7 py-3.5 font-semibold text-foreground hover:bg-white/10 transition"
          >
            How it works
          </a>
        </div>
      </div>
    </section>
  );
}
