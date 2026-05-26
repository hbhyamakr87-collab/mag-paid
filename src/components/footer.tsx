import { useSiteConfig } from "@/lib/site-config";
import { Instagram, Youtube, MessageCircle, Mail } from "lucide-react";

export function Footer() {
  const cfg = useSiteConfig();
  return (
    <footer id="contact" className="relative mt-10 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-display text-2xl font-black neon-text">{cfg.siteName}</div>
          <p className="mt-3 text-sm text-muted-foreground max-w-sm">
            India's most reliable custom-lobby eSports community. Fair rooms, instant rewards, real squads.
          </p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Support</div>
          <div className="mt-3 space-y-2 text-sm">
            <a href={cfg.contact.botLink} className="flex items-center gap-2 hover:text-foreground transition" target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4 text-[var(--neon)]" /> WhatsApp: {cfg.contact.whatsapp}
            </a>
            <a href={`mailto:${cfg.contact.email}`} className="flex items-center gap-2 hover:text-foreground transition">
              <Mail className="h-4 w-4 text-[var(--neon)]" /> {cfg.contact.email}
            </a>
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Socials</div>
          <div className="mt-3 flex gap-3">
            <a href={cfg.contact.instagram} target="_blank" rel="noreferrer" className="glass rounded-lg p-2 hover:bg-white/10 transition"><Instagram className="h-5 w-5" /></a>
            <a href={cfg.contact.youtube} target="_blank" rel="noreferrer" className="glass rounded-lg p-2 hover:bg-white/10 transition"><Youtube className="h-5 w-5" /></a>
            <a href={cfg.contact.discord} target="_blank" rel="noreferrer" className="glass rounded-lg p-2 hover:bg-white/10 transition"><MessageCircle className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {cfg.siteName}. All rights reserved. ·{" "}
        <a href="/admin" className="hover:text-foreground">Admin</a>
      </div>
    </footer>
  );
}
