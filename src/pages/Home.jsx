import React from 'react';
import Hero from '../components/Hero';
import StatsCounter from '../components/StatsCounter';
import ServicesSection from '../components/ServicesSection';
import PackagesSection from '../components/PackagesSection';
import PortfolioSection from '../components/PortfolioSection';
import ReelsShowcase from '../components/ReelsShowcase';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import TestimonialsSection from '../components/TestimonialsSection';
import WhyChooseUs from '../components/WhyChooseUs';
import ContactSection from '../components/ContactSection';

function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white overflow-hidden">
      {/* Hero Section */}
      <Hero />

      {/* Verified Stats Counter */}
      <StatsCounter />

      {/* Services Section */}
      <ServicesSection />

      {/* Packages Section */}
      <PackagesSection />

      {/* Master Portfolio Section */}
      <PortfolioSection />

      {/* Reels 9:16 Showcase */}
      <ReelsShowcase />

      {/* Before & After Design Transformation Slider */}
      <BeforeAfterSlider />

      {/* Client Reviews */}
      <TestimonialsSection />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Contact Section */}
      <ContactSection />
    </div>
  );
}

export default Home;
