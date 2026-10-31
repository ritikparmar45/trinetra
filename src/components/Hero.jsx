import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Layers, CheckCircle2 } from 'lucide-react';
import logo from '../assets/logo/logotrinetra2.png';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-black via-zinc-950 to-red-950 text-white overflow-hidden py-16 sm:py-20">
      {/* Background Glow Circles & Grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 w-96 h-96 bg-red-600/25 rounded-full filter blur-[120px] animate-pulse" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-red-800/20 rounded-full filter blur-[140px] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/10 rounded-full filter blur-[160px]" />
        
        <div 
          className="absolute inset-0 opacity-[0.04]" 
          style={{ backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`, backgroundSize: '32px 32px' }} 
        />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center space-y-8">
        
        {/* PROMINENT ORIGINAL HERO LOGO IMAGE */}
        <div className="flex justify-center">
          <div className="relative group">
            <div className="absolute -inset-4 rounded-full bg-red-600/30 blur-2xl group-hover:bg-red-600/50 transition-all duration-500 animate-pulse" />
            <img
              src={logo}
              alt="Trinetra Digital India Logo"
              fetchPriority="high"
              decoding="async"
              className="w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 object-contain relative z-10 filter drop-shadow-[0_15px_30px_rgba(220,38,38,0.5)] transform group-hover:scale-105 transition-transform duration-500 animate-pulse"
            />
          </div>
        </div>

        {/* Agency Sub-Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/25 text-red-400 text-xs sm:text-sm font-bold tracking-wide">
          <Sparkles className="w-4 h-4 text-red-500" />
          <span>Trinetra Digital India</span>
          <Sparkles className="w-4 h-4 text-red-500" />
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15] max-w-4xl mx-auto">
          Your Complete{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-400 to-red-600">
            Digital & Graphic Design
          </span>{' '}
          Partner
        </h1>

        {/* Supporting Description */}
        <p className="text-lg sm:text-xl lg:text-2xl text-zinc-200 font-light max-w-3xl mx-auto leading-relaxed">
          Creative designs, video editing, branding, YouTube creatives, and digital marketing for every vision.
        </p>

        {/* Feature Checkmarks */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-zinc-300 font-medium">
          <div className="flex items-center gap-1.5 bg-zinc-900/80 px-3.5 py-2 rounded-xl border border-zinc-800">
            <CheckCircle2 className="w-4 h-4 text-red-500" />
            <span>Fast Turnaround</span>
          </div>
          <div className="flex items-center gap-1.5 bg-zinc-900/80 px-3.5 py-2 rounded-xl border border-zinc-800">
            <CheckCircle2 className="w-4 h-4 text-red-500" />
            <span>High Impact Creatives</span>
          </div>
          <div className="flex items-center gap-1.5 bg-zinc-900/80 px-3.5 py-2 rounded-xl border border-zinc-800">
            <CheckCircle2 className="w-4 h-4 text-red-500" />
            <span>Dedicated 24×7 Support</span>
          </div>
        </div>

        {/* Working CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 max-w-xl mx-auto">
          {/* CTA 1: Get Started */}
          <Link
            to="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-extrabold px-8 py-4 rounded-xl text-base shadow-xl shadow-red-600/40 transform hover:scale-105 transition-all duration-200"
          >
            <span>Get Started</span>
            <ArrowRight className="w-5 h-5" />
          </Link>

          {/* CTA 2: View Portfolio */}
          <Link
            to="/portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white font-extrabold px-8 py-4 rounded-xl text-base border border-zinc-700 transform hover:scale-105 transition-all duration-200"
          >
            <Layers className="w-5 h-5 text-red-400" />
            <span>View Portfolio</span>
          </Link>

          {/* CTA 3: Contact Now */}
          <Link
            to="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-zinc-950 hover:bg-zinc-100 font-extrabold px-8 py-4 rounded-xl text-base shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            <span>Contact Now</span>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Hero;
