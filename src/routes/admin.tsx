import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { defaultConfig, saveSiteConfig, useSiteConfig, type SiteConfig } from "@/lib/site-config";
import { Upload, Save, LogOut, RotateCcw, Loader2 } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "MAG ESPORTS — Admin" }, { name: "robots", content: "noindex" }] }),
  component: AdminPage,
});

const ADMIN_PASS_KEY = "mag_admin_authed_v1";
const ADMIN_PASS_VALUE_KEY = "mag_admin_pw_v1";
// Default password. Admin can/should change via env or override.
const DEFAULT_PASSWORD = "magadmin";

function AdminPage() {
  const [authed, setAuthed] = useState(false);
  useEffect(() => {
    setAuthed(sessionStorage.getItem(ADMIN_PASS_KEY) === "1");
  }, []);
  if (!authed) return <Login onOk={() => setAuthed(true)} />;
  return <Dashboard onLogout={() => { sessionStorage.removeItem(ADMIN_PASS_KEY); sessionStorage.removeItem(ADMIN_PASS_VALUE_KEY); setAuthed(false); }} />;
}

function Login({ onOk }: { onOk: () => void }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (pw === DEFAULT_PASSWORD) {
            sessionStorage.setItem(ADMIN_PASS_KEY, "1");
            sessionStorage.setItem(ADMIN_PASS_VALUE_KEY, pw);
            onOk();
          } else setErr("Wrong password");
        }}
        className="glass-strong neon-border rounded-2xl p-8 w-full max-w-sm"
      >
        <h1 className="font-display text-2xl font-bold neon-text">Admin Access</h1>
        <p className="mt-1 text-sm text-muted-foreground">Default password: <code className="font-mono">magadmin</code></p>
        <input
          type="password"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          placeholder="Password"
          className="mt-5 w-full rounded-lg bg-input border border-white/10 px-3 py-2.5 outline-none focus:border-[var(--neon)]"
        />
        {err && <div className="mt-2 text-sm text-destructive">{err}</div>}
        <button className="mt-5 w-full rounded-lg bg-gradient-to-r from-[var(--neon)] to-[var(--neon-2)] py-2.5 font-semibold text-primary-foreground neon-glow">
          Enter
        </button>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full rounded-lg bg-input border border-white/10 px-3 py-2 outline-none focus:border-[var(--neon)]"
    />
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const cfg = useSiteConfig();
  const [draft, setDraft] = useState<SiteConfig>(cfg);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveErr, setSaveErr] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => setDraft(cfg), [cfg]);

  const update = <K extends keyof SiteConfig>(k: K, v: SiteConfig[K]) =>
    setDraft((d) => ({ ...d, [k]: v }));

  const onQrUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => update("qrImage", String(reader.result));
    reader.readAsDataURL(file);
  };

  const getPw = () => sessionStorage.getItem(ADMIN_PASS_VALUE_KEY) || DEFAULT_PASSWORD;

  const save = async () => {
    setSaving(true);
    setSaveErr("");
    try {
      await saveSiteConfig(draft, getPw());
      setSaved(true);
      setTimeout(() => setSaved(false), 1800);
    } catch (e) {
      setSaveErr(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const reset = async () => {
    if (!confirm("Reset all settings to defaults?")) return;
    setSaving(true);
    try {
      await saveSiteConfig(defaultConfig, getPw());
      setDraft(defaultConfig);
    } catch (e) {
      setSaveErr(e instanceof Error ? e.message : "Reset failed");
    } finally {
      setSaving(false);
    }
  };

  // datetime-local needs YYYY-MM-DDTHH:mm
  const dtLocal = (() => {
    const d = new Date(draft.countdownTarget);
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  })();

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 glass border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8">
          <div className="font-display text-lg font-bold neon-text">ADMIN · {draft.siteName}</div>
          <div className="flex gap-2">
            <button disabled={saving} onClick={reset} className="glass rounded-lg px-3 py-2 text-sm flex items-center gap-1.5 hover:bg-white/10 disabled:opacity-50"><RotateCcw className="h-4 w-4"/>Reset</button>
            <button disabled={saving} onClick={save} className="rounded-lg bg-gradient-to-r from-[var(--neon)] to-[var(--neon-2)] px-4 py-2 text-sm font-semibold text-primary-foreground neon-glow flex items-center gap-1.5 disabled:opacity-60">
              {saving ? <Loader2 className="h-4 w-4 animate-spin"/> : <Save className="h-4 w-4"/>}
              {saving ? "Saving…" : saved ? "Saved!" : "Save Changes"}
            </button>
            <button onClick={onLogout} className="glass rounded-lg px-3 py-2 text-sm flex items-center gap-1.5 hover:bg-white/10"><LogOut className="h-4 w-4"/></button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 md:px-8 space-y-8">
        {saveErr && (
          <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {saveErr}
          </div>
        )}
        <Section title="General">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Website Name"><Input value={draft.siteName} onChange={(e)=>update("siteName", e.target.value)} /></Field>
            <Field label="Tagline"><Input value={draft.tagline} onChange={(e)=>update("tagline", e.target.value)} /></Field>
            <Field label="Tournament Name"><Input value={draft.tournamentName} onChange={(e)=>update("tournamentName", e.target.value)} /></Field>
            <Field label="Countdown Target (Date & Time)">
              <Input
                type="datetime-local"
                value={dtLocal}
                onChange={(e)=> update("countdownTarget", new Date(e.target.value).toISOString())}
              />
            </Field>
          </div>
        </Section>

        <Section title="Payment QR">
          <div className="grid gap-6 md:grid-cols-[200px_1fr] items-start">
            <div className="h-44 w-44 rounded-xl bg-white flex items-center justify-center overflow-hidden">
              {draft.qrImage
                ? <img src={draft.qrImage} alt="QR" className="h-full w-full object-contain" />
                : <span className="text-neutral-500 text-sm">No QR</span>}
            </div>
            <div className="space-y-3">
              <Field label="UPI ID"><Input value={draft.upiId} onChange={(e)=>update("upiId", e.target.value)} /></Field>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e)=>{const f=e.target.files?.[0]; if(f) onQrUpload(f);}} />
              <button onClick={()=>fileRef.current?.click()} className="glass-strong rounded-lg px-4 py-2.5 text-sm flex items-center gap-2 hover:bg-white/10">
                <Upload className="h-4 w-4"/> Upload QR Image
              </button>
              {draft.qrImage && (
                <button onClick={()=>update("qrImage","")} className="text-sm text-muted-foreground hover:text-destructive ml-2">Remove</button>
              )}
            </div>
          </div>
        </Section>

        <Section title="Lobbies & Pricing">
          <div className="grid gap-6 md:grid-cols-3">
            {(["mini","mega","live"] as const).map((k) => (
              <div key={k} className="glass rounded-xl p-4 space-y-3">
                <div className="text-xs uppercase tracking-widest text-[var(--neon)]">{k} lobby</div>
                <Field label="Name"><Input value={draft.lobbies[k].name} onChange={(e)=>update("lobbies",{...draft.lobbies,[k]:{...draft.lobbies[k],name:e.target.value}})}/></Field>
                <Field label="Matches"><Input type="number" value={draft.lobbies[k].matches} onChange={(e)=>update("lobbies",{...draft.lobbies,[k]:{...draft.lobbies[k],matches:Number(e.target.value)}})}/></Field>
                <Field label="Price (₹)"><Input type="number" value={draft.lobbies[k].price} onChange={(e)=>update("lobbies",{...draft.lobbies,[k]:{...draft.lobbies[k],price:Number(e.target.value)}})}/></Field>
                <Field label="Timing"><Input value={draft.lobbies[k].time} onChange={(e)=>update("lobbies",{...draft.lobbies,[k]:{...draft.lobbies[k],time:e.target.value}})}/></Field>
                <Field label="Perks (one per line)">
                  <textarea
                    value={draft.lobbies[k].perks.join("\n")}
                    onChange={(e)=>update("lobbies",{...draft.lobbies,[k]:{...draft.lobbies[k],perks:e.target.value.split("\n").filter(Boolean)}})}
                    rows={4}
                    className="w-full rounded-lg bg-input border border-white/10 px-3 py-2 outline-none focus:border-[var(--neon)] text-sm"
                  />
                </Field>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Contact & Socials">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="WhatsApp Number"><Input value={draft.contact.whatsapp} onChange={(e)=>update("contact",{...draft.contact, whatsapp:e.target.value})}/></Field>
            <Field label="WhatsApp Bot Link"><Input value={draft.contact.botLink} onChange={(e)=>update("contact",{...draft.contact, botLink:e.target.value})}/></Field>
            <Field label="Instagram URL"><Input value={draft.contact.instagram} onChange={(e)=>update("contact",{...draft.contact, instagram:e.target.value})}/></Field>
            <Field label="YouTube URL"><Input value={draft.contact.youtube} onChange={(e)=>update("contact",{...draft.contact, youtube:e.target.value})}/></Field>
            <Field label="Discord URL"><Input value={draft.contact.discord} onChange={(e)=>update("contact",{...draft.contact, discord:e.target.value})}/></Field>
            <Field label="Support Email"><Input value={draft.contact.email} onChange={(e)=>update("contact",{...draft.contact, email:e.target.value})}/></Field>
          </div>
        </Section>

        <div className="flex justify-end">
          <button disabled={saving} onClick={save} className="rounded-lg bg-gradient-to-r from-[var(--neon)] to-[var(--neon-2)] px-6 py-3 font-semibold text-primary-foreground neon-glow flex items-center gap-2 disabled:opacity-60">
            {saving ? <Loader2 className="h-4 w-4 animate-spin"/> : <Save className="h-4 w-4"/>}
            {saving ? "Saving…" : saved ? "Saved!" : "Save All Changes"}
          </button>
        </div>
      </main>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="glass-strong rounded-2xl p-6 md:p-8">
      <h2 className="font-display text-xl font-bold neon-text mb-5">{title}</h2>
      {children}
    </section>
  );
}
