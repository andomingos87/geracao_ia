import { ClientEffects } from "@/components/effects/ClientEffects";
import { Cursor } from "@/components/effects/Cursor";
import { PageBackground } from "@/components/effects/PageBackground";
import { About } from "@/components/landing/About";
import { FAQ } from "@/components/landing/FAQ";
import { Footer } from "@/components/landing/Footer";
import { FooterCTA } from "@/components/landing/FooterCTA";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Marquees } from "@/components/landing/Marquees";
import { Members } from "@/components/landing/Members";
import { PortfolioHorizontal } from "@/components/landing/PortfolioHorizontal";
import { Problem } from "@/components/landing/Problem";
import { Solution } from "@/components/landing/Solution";

export default function HomePage() {
  return (
    <>
      <PageBackground />
      <Cursor />
      <Header />
      <main id="top">
        <Hero />
        <Problem />
        <Solution />
        <Marquees />
        <About />
        <PortfolioHorizontal />
        <Members />
        <FAQ />
        <FooterCTA />
      </main>
      <Footer />
      <ClientEffects />
    </>
  );
}
