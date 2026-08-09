import React, { useState } from 'react';
import { REELS_DATA } from '../data/reelsData';
import MediaModal from './MediaModal';
import { Play, Sparkles, Eye, Heart, ChevronLeft, ChevronRight, Video } from 'lucide-react';

const ReelsShowcase = () => {
  const [selectedReel, setSelectedReel] = useState(null);

  const scrollLeft = () => {
    const container = document.getElementById('reels-scroll-container');
    if (container) container.scrollBy({ left: -320, behavior: 'smooth' });
  };

  const scrollRight = () => {
    const container = document.getElementById('reels-scroll-container');
    if (container) container.scrollBy({ left: 320, behavior: 'smooth' });
  };

  return (
    <section id="reels" className="py-20 bg-zinc-900/40 dark:bg-zinc-950 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Video className="w-3.5 h-3.5 text-red-500" />
              <span>9:16 Vertical Content</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Instagram Reels & <span className="text-red-500">Shorts Showcase</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 font-normal mt-2">
              Viral-style 4K vertical video editing, custom motion transitions, dynamic subtitles, and sound effects.
            </p>
          </div>

          {/* Slider Scroll Nav Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              onClick={scrollLeft}
              className="p-3 rounded-2xl bg-zinc-800 border border-zinc-700 text-white hover:bg-red-600 transition-colors shadow-lg focus:outline-none"
              aria-label="Scroll Left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollRight}
              className="p-3 rounded-2xl bg-zinc-800 border border-zinc-700 text-white hover:bg-red-600 transition-colors shadow-lg focus:outline-none"
              aria-label="Scroll Right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Reels Slider */}
        <div
          id="reels-scroll-container"
          className="flex space-x-6 overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent snap-x snap-mandatory"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {REELS_DATA.map((reel) => (
            <div
              key={reel.id}
              onClick={() => setSelectedReel(reel)}
              className="snap-start shrink-0 w-64 sm:w-72 relative rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 hover:border-red-500/60 cursor-pointer group shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* 9:16 Vertical Video Frame Container */}
              <div className="relative aspect-[9/16] bg-black overflow-hidden">
                <img
                  src={reel.poster}
                  alt={reel.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30" />

                {/* Top Badge: Category & Duration */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <span className="bg-red-600/90 backdrop-blur-md text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow-md">
                    {reel.category}
                  </span>
                  <span className="bg-black/60 backdrop-blur-md text-zinc-300 text-[10px] font-bold px-2 py-0.5 rounded-md">
                    {reel.duration}
                  </span>
                </div>

                {/* Center Play Button Icon */}
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="w-14 h-14 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-xl group-hover:scale-125 group-hover:bg-red-600 transition-all duration-300">
                    <Play className="w-6 h-6 fill-current translate-x-0.5" />
                  </div>
                </div>

                {/* Bottom Stats & Title Info */}
                <div className="absolute bottom-0 inset-x-0 p-5 z-10 text-left">
                  <div className="flex items-center gap-3 text-zinc-300 text-[11px] font-semibold mb-2">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-red-400" />
                      {reel.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-rose-500" />
                      {reel.likes}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-white leading-tight line-clamp-2 group-hover:text-red-400 transition-colors">
                    {reel.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Video Modal Player */}
      <MediaModal
        isOpen={!!selectedReel}
        onClose={() => setSelectedReel(null)}
        media={selectedReel}
      />
    </section>
  );
};

export default ReelsShowcase;
