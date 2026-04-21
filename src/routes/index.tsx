import { createFileRoute } from "@tanstack/react-router";
import { NavBar } from "@/components/cv/NavBar";
import { Hero } from "@/components/cv/Hero";
import { Differentiators } from "@/components/cv/Differentiators";
import { Impact } from "@/components/cv/Impact";
import { Experience } from "@/components/cv/Experience";
import { Capabilities } from "@/components/cv/Capabilities";
import { Education } from "@/components/cv/Education";
import { Fit } from "@/components/cv/Fit";
import { Resources } from "@/components/cv/Resources";
import { FinalCTA } from "@/components/cv/FinalCTA";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      {
        title:
          "Abhay Kumar Pal — DeFi Operations · On-chain Infrastructure, Wallets & Controls",
      },
      {
        name: "description",
        content:
          "DeFi Operations professional in London. 200+ on-chain transactions at 100% settlement accuracy, $5M+ capital flows, 30+ token launches across BTC and EVM. Available for hire.",
      },
      {
        property: "og:title",
        content: "Abhay Kumar Pal — Operating the rails of digital assets",
      },
      {
        property: "og:description",
        content:
          "On-chain execution, wallet infrastructure, multisig governance, reconciliations and controls — with enterprise process discipline.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <NavBar />
      <main>
        <Hero />
        <Differentiators />
        <Impact />
        <Experience />
        <Capabilities />
        <Education />
        <Fit />
        <Resources />
        <FinalCTA />
      </main>
    </div>
  );
}
