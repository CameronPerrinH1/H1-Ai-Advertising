import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { Coordinator } from "@/components/home/Coordinator";
import { CtaFooter } from "@/components/home/CtaFooter";
import { Faq } from "@/components/home/Faq";
import { FAQ } from "@/components/home/faq-data";
import { Hero } from "@/components/home/Hero";
import { Problem } from "@/components/home/Problem";
import { Results } from "@/components/home/Results";
import { Skills } from "@/components/home/Skills";
import { System } from "@/components/home/System";
import { pageMetadata } from "@/lib/site";
import { HOME, faqPage, graph } from "@/lib/structured-data";
// Page styles before motion.css, the order the static page had them in.
import "./home.css";
import "./motion.css";

export const metadata = pageMetadata({
  path: "/",
  title: "AI Resident Acquisition for Senior Living — H1 AI Advertising",
  description:
    "Google and Meta ads that bring local families to your community, and a custom AI Community Concierge that gives them a guided tour and books qualified tours 24/7.",
});

export default function Home() {
  return (
    <>
      <JsonLd data={graph(...HOME, faqPage(FAQ))} />
      {/* The landing page's own faces (self-hosted, OFL): Figtree for headings, Inter for text. */}
      <link rel="preload" href="/assets/fonts/inter-latin-var.woff2" as="font" type="font/woff2" crossOrigin="" />
      <link rel="preload" href="/assets/fonts/figtree-latin-var.woff2" as="font" type="font/woff2" crossOrigin="" />
      <div className="hb-page" style={{ fontFamily: "'Inter', Helvetica, Arial, sans-serif" }}>
        <Header home />
        <Hero />
        <Problem />
        <System />
        <Coordinator />
        <Skills />
        <Results />
        <Faq />
        <CtaFooter />
      </div>
    </>
  );
}
