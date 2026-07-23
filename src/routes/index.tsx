import { createFileRoute } from "@tanstack/react-router";

import FloatingCTA from "@/landing/FloatingCTA";
import MobileCTA from "@/landing/MobileCTA";

import Nav from "@/landing/Nav";
import Hero from "@/landing/Hero";
import Pillars from "@/landing/Pillars";
import About from "@/landing/About";
import Instructor from "@/landing/Instructor";
import Benefits from "@/landing/Benefits";
import HowItWorks from "@/landing/HowItWorks";
import BuyCTA from "@/landing/BuyCTA";
import Guarantee from "@/landing/Guarantee";
import FAQ from "@/landing/FAQ";
import FinalCTA from "@/landing/FinalCTA";
import Footer from "@/landing/Footer";


export const Route = createFileRoute("/")({
  component: LandingPage,
});


function LandingPage() {
  return (
    <main className="bg-cream pb-24 md:pb-0">

      <Nav />

      <Hero />

      <Pillars />

      <About />

      <Instructor />

      <Benefits />

      <HowItWorks />

      <BuyCTA />

      <Guarantee />

      <FAQ />

      <FinalCTA />

      <Footer />

      <FloatingCTA />

      <MobileCTA />

    </main>
  );
}