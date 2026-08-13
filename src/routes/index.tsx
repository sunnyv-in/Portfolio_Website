import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";


import {
  SiteHeader,
  Hero,
  Stats,
  Method,
  Work,
  Marquee,
  Skills,
  Recognition,
  About,
  Contact,
  SiteFooter,
} from "@/components/portfolio/sections";

import { profile } from "@/data/portfolio";
import { IntroLoader } from "@/components/portfolio/intro-loader";
import { ParticleBackground } from "@/components/portfolio/particle-background";

const title = `${profile.name} — AI/ML Developer & Technical Writer`;

const description =
  "B.Tech CS-AIML student in Delhi building AI-powered and web products with Python, Flask, OpenCV and Gemini — plus clear technical documentation.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),

  component: Index,
});

function Index() {
  const [introRevealed, setIntroRevealed] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <>
      {!introComplete && (
        <IntroLoader
          onReveal={() => setIntroRevealed(true)}
          onComplete={() => setIntroComplete(true)}
        />
      )}

      {/* Background particles */}
      <ParticleBackground />


      <SiteHeader />

      {/* Main website */}
      <div className={introRevealed ? "portfolio-page portfolio-page-visible" : "portfolio-page"}>
        <main>
          <Hero />
          <Stats />
          <Method />
          <Work />
          <Marquee />
          <Skills />
          <Recognition />
          <About />
          <Contact />
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
