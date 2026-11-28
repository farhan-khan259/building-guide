import React from "react";
import HomeHero from "../sections/home/HomeHero";
import TrustStrip from "../sections/home/TrustStrip";
import About from "../sections/home/About";
import ChiefExecutive from "../sections/home/ChiefExecutive";
import Approach from "../sections/home/Approach";
import Features from "../sections/home/Features";
import Industries from "../sections/home/Industries";
import Process from "../sections/home/Process";
import Statistics from "../sections/home/Statistics";
import WatermarkBand from "../sections/home/WatermarkBand";
import Projects from "../sections/home/Projects";
import Clients from "../sections/home/Clients";
import FrequentlyAskedQuestions from "../sections/home/FrequentlyAskedQuestions";
import Partners from "../sections/home/Partners";
import ConsultationBanner from "../sections/home/ConsultationBanner";
import Contact from "../sections/home/Contact";

export default function HomePage() {
  return (
    <main id="home">
      <HomeHero />
      <TrustStrip />
      <About />
      <ChiefExecutive />
      <Approach />
      <Features />
      <Industries />
      <Process />
      <Statistics />
      <WatermarkBand />
      <Projects />
      <Clients />
      <FrequentlyAskedQuestions />
      <Partners />
      <ConsultationBanner />
      <Contact />
    </main>
  );
}
