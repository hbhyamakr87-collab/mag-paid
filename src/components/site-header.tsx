import { Link } from "@tanstack/react-router";
import { useSiteConfig } from "@/lib/site-config";

export function SiteHeader() {
  const cfg = useSiteConfig();
  return (
    <header className="sticky top-0 z-50 glass border-b border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md neon-glow bg-gradient-to-br from-[var(--neon)] to-[var(--neon-2)]" />
          <span className="font-display text-lg font-bold tracking-widest neon-text">
            {cfg.siteName}
          </span>
        </Link>
        <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
          <a href="#lobbies" className="hover:text-foreground transition">Lobbies</a>
          <a href="#guide" className="hover:text-foreground transition">How it works</a>
          <a href="#payment" className="hover:text-foreground transition">Payment</a>
          <a href="#contact" className="hover:text-foreground transition">Contact</a>
        </nav>
        <a
          href="#lobbies"
          className="rounded-lg bg-gradient-to-r from-[var(--neon)] to-[var(--neon-2)] px-4 py-2 text-sm font-semibold text-primary-foreground neon-glow hover:opacity-90 transition"
        >
          Register
        </a>
      </div>
    </header>
  );
}
