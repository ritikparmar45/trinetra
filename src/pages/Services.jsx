import React from 'react';
import ServicesSection from '../components/ServicesSection';
import PackagesSection from '../components/PackagesSection';
import WhyChooseUs from '../components/WhyChooseUs';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function Services() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header Banner */}
      <section className="py-16 bg-gradient-to-b from-zinc-900 to-zinc-950 border-b border-zinc-800 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            <span>Complete Agency Capabilities</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Services & <span className="text-red-500">Packages</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-300">
            From social media posts and political flex hoardings to viral 9:16 reel editing and complete packaging suites.
          </p>
        </div>
      </section>

      {/* Services Matrix */}
      <ServicesSection />

      {/* Pricing & Subscription Packages */}
      <PackagesSection />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Next Navigation Banner */}
      <section className="py-12 bg-zinc-900 border-t border-zinc-800 text-center">
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-extrabold shadow-xl shadow-red-600/30 transition-all hover:scale-105"
        >
          <span>Explore Portfolio Gallery</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </section>
    </div>
  );
}

export default Services;
