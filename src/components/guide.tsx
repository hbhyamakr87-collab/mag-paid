import { QrCode, Send, Users } from "lucide-react";

const steps = [
  {
    n: "01",
    icon: QrCode,
    title: "Scan the QR",
    desc: "Open any UPI app and scan the QR shown below to pay your slot fee.",
  },
  {
    n: "02",
    icon: Send,
    title: "Send Screenshot to Bot",
    desc: "Forward the payment screenshot to our WhatsApp bot with your IGN & UID.",
  },
  {
    n: "03",
    icon: Users,
    title: "Get Auto Group Link",
    desc: "Bot verifies in seconds and sends your private lobby group link automatically.",
  },
];

export function Guide() {
  return (
    <section id="guide" className="relative mx-auto max-w-7xl px-4 py-20 md:px-8">
      <div className="text-center max-w-2xl mx-auto">
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Registration Guide</div>
        <h2 className="mt-2 font-display text-4xl md:text-5xl font-bold neon-text">3 Steps to Drop In</h2>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {steps.map(({ n, icon: Icon, title, desc }) => (
          <div key={n} className="glass rounded-2xl p-7 relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 font-display text-[6rem] font-black text-white/5 select-none">
              {n}
            </div>
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--neon)] to-[var(--neon-2)] text-primary-foreground neon-glow">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
