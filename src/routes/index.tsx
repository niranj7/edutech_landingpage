import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Features } from "@/components/site/Features";
import { Tiers } from "@/components/site/Tiers";
import { Testimonials } from "@/components/site/Testimonials";
import { FAQ } from "@/components/site/FAQ";
import { CTA } from "@/components/site/CTA";
import { Footer } from "@/components/site/Footer";
import { NexrChatbot } from "@/components/site/NexrChatbot";
import { ThemeProvider } from "@/hooks/use-theme";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "EDUnexr — Premium peer-to-peer learning marketplace" },
      {
        name: "description",
        content:
          "EDUnexr is a peer-to-peer learning marketplace with AI Trust Score, KEC credit economy, and live mentor sessions. Meet Nexr, your AI dinosaur assistant.",
      },
      { property: "og:title", content: "EDUnexr — Learn smarter, together" },
      {
        property: "og:description",
        content: "AI-matched mentors, live sessions, KEC credit economy, and Nexr — your friendly AI dinosaur assistant.",
      },
    ],
  }),
});

function Index() {
  return (
    <ThemeProvider>
      <div className="min-h-screen scroll-smooth bg-mesh text-foreground selection:bg-cyan/30 transition-colors duration-500">
        <Navbar />
        <main>
          <Hero />
          <LogoMarquee />
          <HowItWorks />
          <Features />
          <Tiers />
          <Testimonials />
          <FAQ />
          <CTA />
        </main>
        <Footer />
        <NexrChatbot />
      </div>
    </ThemeProvider>
  );
}
