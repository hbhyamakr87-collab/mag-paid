import { useSiteConfig } from "@/lib/site-config";
import { QrCode } from "lucide-react";

export function Payment() {
  const cfg = useSiteConfig();
  return (
    <section id="payment" className="relative mx-auto max-w-7xl px-4 py-20 md:px-8">
      <div className="glass-strong rounded-3xl p-8 md:p-12 grid gap-10 md:grid-cols-2 items-center neon-border">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Payment</div>
          <h2 className="mt-2 font-display text-4xl md:text-5xl font-bold neon-text">Scan & Pay</h2>
          <p className="mt-4 text-muted-foreground">
            Use any UPI app. After paying, send the screenshot along with your in-game name & UID to our bot — you'll receive the group link instantly.
          </p>
          <div className="mt-6 glass rounded-xl px-4 py-3 inline-flex items-center gap-3">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">UPI ID</span>
            <span className="font-mono text-foreground">{cfg.upiId}</span>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={cfg.contact.botLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-gradient-to-r from-[var(--neon)] to-[var(--neon-2)] px-5 py-3 font-semibold text-primary-foreground neon-glow"
            >
              Send Screenshot to Bot
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="glass rounded-2xl p-5 animate-float neon-border">
            <div className="h-64 w-64 md:h-72 md:w-72 rounded-xl bg-white flex items-center justify-center overflow-hidden">
              {cfg.qrImage ? (
                <img src={cfg.qrImage} alt="Payment QR" className="h-full w-full object-contain" />
              ) : (
                <div className="text-center text-neutral-500">
                  <QrCode className="h-20 w-20 mx-auto" />
                  <div className="mt-2 text-xs">Upload QR from admin panel</div>
                </div>
              )}
            </div>
            <div className="mt-3 text-center text-xs text-muted-foreground uppercase tracking-widest">
              MAG ESPORTS · Official
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
