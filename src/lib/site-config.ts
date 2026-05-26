import { useEffect, useState, useSyncExternalStore } from "react";
import { supabase } from "@/integrations/supabase/client";
import { fetchSiteConfig, saveSiteConfigFn } from "./site-config.functions";

export type LobbyTier = {
  name: string;
  matches: number;
  price: number;
  time: string;
  perks: string[];
};

export type SiteConfig = {
  siteName: string;
  tagline: string;
  tournamentName: string;
  countdownTarget: string; // ISO date
  qrImage: string; // data URL or URL
  upiId: string;
  lobbies: {
    mini: LobbyTier;
    mega: LobbyTier;
    live: LobbyTier;
  };
  contact: {
    whatsapp: string;
    botLink: string;
    instagram: string;
    youtube: string;
    discord: string;
    email: string;
  };
};

const STORAGE_KEY = "mag_esports_config_v1";

export const defaultConfig: SiteConfig = {
  siteName: "MAG ESPORTS",
  tagline: "Where legends drop in.",
  tournamentName: "MAG Royale Cup #14",
  countdownTarget: new Date(Date.now() + 1000 * 60 * 60 * 36).toISOString(),
  qrImage: "",
  upiId: "magesports@upi",
  lobbies: {
    mini: {
      name: "Mini Lobby",
      matches: 4,
      price: 30,
      time: "Daily · 6:00 PM IST",
      perks: ["4 Matches", "Per Kill ₹10", "Top 3 Rewards", "Instant Group Link"],
    },
    mega: {
      name: "Mega Lobby",
      matches: 6,
      price: 60,
      time: "Daily · 9:00 PM IST",
      perks: ["6 Matches", "Per Kill ₹15", "Top 5 Rewards", "Priority Slot"],
    },
    live: {
      name: "Live Lobby",
      matches: 6,
      price: 100,
      time: "Weekends · 10:30 PM IST",
      perks: ["6 Live Streamed", "Per Kill ₹20", "Top 8 Rewards", "Caster Coverage"],
    },
  },
  contact: {
    whatsapp: "+91 90000 00000",
    botLink: "https://wa.me/919000000000",
    instagram: "https://instagram.com/magesports",
    youtube: "https://youtube.com/@magesports",
    discord: "https://discord.gg/magesports",
    email: "support@magesports.gg",
  },
};

const listeners = new Set<() => void>();
let channelRef: ReturnType<typeof supabase.channel> | null = null;

function read(): SiteConfig {
  if (typeof window === "undefined") return defaultConfig;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultConfig;
    return { ...defaultConfig, ...JSON.parse(raw) };
  } catch {
    return defaultConfig;
  }
}

let cached: SiteConfig | null = null;
let loadStarted = false;

function mergeIn(remote: unknown) {
  if (!remote || typeof remote !== "object") return;
  cached = { ...defaultConfig, ...(remote as Partial<SiteConfig>) };
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cached));
  }
  listeners.forEach((l) => l());
}

async function loadRemote() {
  if (loadStarted || typeof window === "undefined") return;
  loadStarted = true;
  try {
    const remote = await fetchSiteConfig();
    if (remote) mergeIn(remote);
  } catch (e) {
    console.warn("[site-config] remote load failed", e);
  }
}

function getSnapshot(): SiteConfig {
  if (!cached) cached = read();
  loadRemote();
  return cached;
}
function getServerSnapshot(): SiteConfig {
  return defaultConfig;
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cached = read();
      listeners.forEach((l) => l());
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  if (!channelRef && typeof window !== "undefined") {
    channelRef = supabase
      .channel("site_config_changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "site_config" },
        (payload) => {
          const row = (payload.new as { data?: unknown } | null)?.data;
          if (row) mergeIn(row);
        },
      )
      .subscribe();
  }
  return () => {
    listeners.delete(cb);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

export function useSiteConfig() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function saveSiteConfigLocal(next: SiteConfig) {
  cached = next;
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  listeners.forEach((l) => l());
}

export async function saveSiteConfig(next: SiteConfig, password: string) {
  await saveSiteConfigFn({ data: { password, config: next } });
  saveSiteConfigLocal(next);
}

export function useCountdown(targetIso: string) {
  // Start at target time so SSR and first client render both produce 0s
  // (avoids hydration mismatch). Real countdown kicks in after mount.
  const target = new Date(targetIso).getTime();
  const [now, setNow] = useState(() => target);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [target]);
  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return { d, h, m, s, done: diff === 0 };
}
