import React from "react";
import { HeroSection } from "./sections/HeroSection";
import { AboutSection } from "./sections/AboutSection";
import { TestimonialSection } from "./sections/TestimonialSection";
import { KeyFeaturesSection } from "./sections/KeyFeaturesSection";
import { GlimpseSection } from "./sections/GlimpseSection";
import { ProgramsSection } from "./sections/ProgramsSection";
import { SignatureSlamSection } from "./sections/SignatureSlamSection";
import { ProfessionalsSection } from "./sections/ProfessionalsSection";
import { FacilitiesSection } from "./sections/FacilitiesSection";
import { CoachesEventsSection } from "./sections/CoachesEventsSection";
import { Footer } from "./sections/Footer";
import MarqueeStrip from "./sections/MarqueeStrip";

export const Homepage = (): JSX.Element => {
  return (
    <div className="bg-white flex flex-row justify-center w-full">
      <div className="bg-white overflow-x-hidden w-full relative">
        <HeroSection />
        <AboutSection />
        <TestimonialSection />
        <div className="relative">
          <KeyFeaturesSection />
          <GlimpseSection />
          <img src="/keyfeaturesvg.svg" className="absolute inset-0" />
        </div>
        <ProgramsSection />
        <MarqueeStrip />
        <SignatureSlamSection />
        <ProfessionalsSection />
        <FacilitiesSection />
        <CoachesEventsSection />
        <Footer />
      </div>
    </div>
  );
};
