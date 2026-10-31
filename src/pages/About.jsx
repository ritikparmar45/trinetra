import React from 'react';
import { Palette, Award, Users, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import showcaseImg from '../assets/logo/abouttrinetra2.png';
import logo from '../assets/logo/logotrinetra2.png';

function About() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      
      {/* Header Banner */}
      <section className="py-16 bg-gradient-to-b from-zinc-900 to-zinc-950 border-b border-zinc-800 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            <span>Our Journey & Vision</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            About <span className="text-red-500">Trinetra Digital India</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-300">
            Shujalpur’s leading creative studio for banner design, political campaigns, reels, and digital graphics.
          </p>
        </div>
      </section>

      {/* Main Story Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Circular Image Showcase */}
          <div className="flex justify-center">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-red-600 via-zinc-900 to-black p-2 shadow-2xl shadow-red-600/30 group">
              <div className="w-full h-full rounded-full overflow-hidden bg-zinc-950 relative">
                <img
                  src={showcaseImg}
                  alt="Trinetra Design Showcase"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              {/* Floating Logo Badge */}
              <div className="absolute -bottom-2 -right-2 bg-zinc-900 border border-zinc-700 p-3 rounded-2xl shadow-xl flex items-center gap-3">
                <img src={logo} alt="Logo" loading="lazy" decoding="async" className="w-10 h-10 object-contain" />
                <div className="text-left">
                  <div className="text-xs font-black text-white">Trinetra Digital</div>
                  <div className="text-[10px] text-red-400 font-bold uppercase">Shujalpur, MP</div>
                </div>
              </div>
            </div>
          </div>

          {/* Story Text */}
          <div className="space-y-6 text-zinc-300 text-sm sm:text-base leading-relaxed">
            <h2 className="text-3xl font-black text-white">
              Crafting Powerful Visual Impressions
            </h2>

            <p>
              <span className="text-red-500 font-bold">Trinetra Digital India</span> is a premier creative studio based in{' '}
              <span className="text-red-500 font-bold">Shujalpur, Madhya Pradesh</span>, specializing in flex hoardings, festival graphics, political posters, YouTube creatives, and digital marketing.
            </p>

            <p>
              Our commitment is to provide exceptional design services that exceed expectations and help businesses, political leaders, and content creators grow through powerful visual communication.
            </p>

            <p>
              With a blend of creativity, technical precision, and modern design techniques, we deliver impactful visuals that connect emotionally with audiences across online and offline channels.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2 text-xs font-bold text-white">
              <div className="flex items-center gap-2 bg-zinc-900 p-3 rounded-xl border border-zinc-800">
                <CheckCircle2 className="w-4 h-4 text-red-500" />
                <span>100+ Verified Projects</span>
              </div>
              <div className="flex items-center gap-2 bg-zinc-900 p-3 rounded-xl border border-zinc-800">
                <CheckCircle2 className="w-4 h-4 text-red-500" />
                <span>50+ Happy Clients</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Core Features Grid */}
      <section className="py-16 bg-zinc-900/50 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl text-center hover:border-red-500/50 transition-all">
              <div className="w-14 h-14 bg-red-600/20 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Palette className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Creative Excellence</h3>
              <p className="text-xs text-zinc-400">
                Innovative designs that capture attention and communicate your message with visual elegance.
              </p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl text-center hover:border-red-500/50 transition-all">
              <div className="w-14 h-14 bg-red-600/20 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Award className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Quality Assurance</h3>
              <p className="text-xs text-zinc-400">
                Every project is crafted with high resolution vector precision and print-ready standards.
              </p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl text-center hover:border-red-500/50 transition-all">
              <div className="w-14 h-14 bg-red-600/20 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Client Focused</h3>
              <p className="text-xs text-zinc-400">
                Your satisfaction is our ultimate priority. We work closely with you to achieve your vision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Next Navigation Banner */}
      <section className="py-12 bg-zinc-900 border-t border-zinc-800 text-center">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-extrabold shadow-xl shadow-red-600/30 transition-all hover:scale-105"
        >
          <span>Connect With Our Team</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </section>

    </div>
  );
}

export default About;
