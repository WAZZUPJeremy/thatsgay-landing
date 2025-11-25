"use client";

import React from "react";
import { Navbar } from "@/components/landing/Navbar";
import { BannerStrip } from "@/components/landing/BannerStrip";
import { HeroV2 } from "@/components/landing/HeroV2";
import { FeaturesStrip } from "@/components/landing/FeaturesStrip";
import { AboutSection } from "@/components/landing/AboutSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { GalleryStickers } from "@/components/landing/GalleryStickers";
import { SocialProof } from "@/components/landing/SocialProof";
import { Roadmap } from "@/components/landing/Roadmap";
import { FAQSection } from "@/components/landing/FAQSection";
import { CTASection } from "@/components/landing/CTASection";
import { Footer } from "@/components/landing/Footer";

function StyleBrand() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap');
    `}</style>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen bg-ink text-cloud" id="top">
      <StyleBrand />
      <Navbar />
      <BannerStrip />
      <HeroV2 />
      <FeaturesStrip />
      <AboutSection />
      <HowItWorks />
      <GalleryStickers />
      <SocialProof />
      <Roadmap />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}
