"use client";

import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { TopBanner } from "@/components/sections/top-banner";
import { FutureIsPreventive } from "@/components/sections/future-preventive";
import { OnePlatform } from "@/components/sections/one-platform";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Testing } from "@/components/sections/testing";
import { DesignedForBusyLives } from "@/components/sections/designed-for-busy-lives";
import { DiscoverBanner } from "@/components/sections/discover-banner";
import { MoreThanCheckup } from "@/components/sections/more-than-checkup";
import { FounderQuote } from "@/components/sections/founder-quote";
import { FAQ } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { AccessibilityButton } from "@/components/ui/accessibility-button";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <Hero />

      {/* Top Banner */}
      <TopBanner />

      {/* The future is preventive */}
      <FutureIsPreventive />

      {/* One platform section */}
      <OnePlatform />

      {/* How it works */}
      <HowItWorks />

      {/* Discover banner - transition vers les détails */}
      <DiscoverBanner />

      {/* We test what matters */}
      <Testing />

      {/* More than regular checkup */}
      <MoreThanCheckup />
      
      {/* Designed for busy lives */}
      <DesignedForBusyLives />

      {/* Founder quote */}
      <FounderQuote />

      {/* FAQ */}
      <FAQ />

      {/* Footer */}
      <Footer />

      {/* Accessibility Button - Fixed position */}
      <AccessibilityButton />
    </div>
  );
}
