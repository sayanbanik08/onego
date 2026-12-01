"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import SiteCursor from "@/components/siteCursor";
import HomeCollageSlider from "@/components/HomeCollageSlider";
import AboutSection from "@/components/AboutSection";
import LoginHeroSection from "@/components/LoginHeroSection";
import ToolsSection from "@/components/ToolsSection";

export default function LandingExperience() {
  return (
    <SmoothScroll>
      <div className="w-full bg-[#808080]">
        <div className="mx-auto w-full max-w-[1831px] bg-[#000000] pb-[85px] text-[#F5F5F5] max-[249px]:pb-0 lg:pb-0">
          <Header />
          <HomeCollageSlider />
          <AboutSection />
          <LoginHeroSection />
          <ToolsSection />
          <Footer />
          <SiteCursor />
        </div>
      </div>
    </SmoothScroll>
  );
}
