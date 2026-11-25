import FeaturedBlogSection from "@/Component/home/FeaturedBlogSection.jsx";
import HeroSection from "@/Component/home/HeroSection.jsx";
import HomePageSections from "@/Component/home/HomePageSections.jsx";
import HomeQuestionsSection from "@/Component/home/HomeQuestionsSection.jsx";
import HowItWorks from "@/Component/home/HowItWorks.jsx";
import LogoSlider from "@/Component/home/LogoSlider.jsx";
import ProjectDiscoverySection from "@/Component/home/ProjectDiscoverySection.jsx";
import ServicesSection from "@/Component/home/ServiceSection.jsx";
import UserTypesSection from "@/Component/home/UserTypesSection.jsx";

import React from "react";

const page = () => {
  return (
    <>
      <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <HeroSection />
        <HowItWorks />
        <UserTypesSection />
        <ServicesSection />
        <ProjectDiscoverySection />
        <HomePageSections />
        <LogoSlider/>
        <FeaturedBlogSection />      
        <HomeQuestionsSection />
      </main>
    </>
  );
};

export default page;
