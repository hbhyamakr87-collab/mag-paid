import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Lobbies } from "@/components/lobbies";
import { Guide } from "@/components/guide";
import { Payment } from "@/components/payment";
import { Footer } from "@/components/footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MAG ESPORTS — Custom Lobbies, Cash Rewards, Real Squads" },
      { name: "description", content: "Join MAG ESPORTS Mini, Mega & Live custom lobbies. Pay via UPI, get instant group link, win cash rewards." },
      { property: "og:title", content: "MAG ESPORTS" },
      { property: "og:description", content: "Premium custom-lobby eSports tournaments with instant payouts." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Hero />
        <Lobbies />
        <Guide />
        <Payment />
      </main>
      <Footer />
    </div>
  );
}
