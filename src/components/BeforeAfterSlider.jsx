import React, { useState, useRef, useCallback } from 'react';
import { BEFORE_AFTER_ITEMS } from '../data/beforeAfterData';
import { Sparkles, SlidersHorizontal, ArrowLeftRight } from 'lucide-react';

const BeforeAfterSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const isDragging = useRef(false);
  const containerRef = useRef(null);

  const activeItem = BEFORE_AFTER_ITEMS[activeIndex];

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  }, []);

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <section id="before-after" className="py-20 bg-zinc-950 dark:bg-black text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <SlidersHorizontal className="w-3.5 h-3.5 text-red-500" />
            <span>Interactive Comparison</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Before & After <span className="text-red-500">Design Transformation</span>
          </h2>
          <div className="w-20 h-1 bg-red-600 mx-auto my-4 rounded-full" />
          <p className="text-base sm:text-lg text-zinc-300 dark:text-zinc-400 font-normal">
            Drag the handle side-by-side to witness how Trinetra Digital turns raw drafts into high-impact agency masterpieces.
          </p>
        </div>

        {/* Item Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {BEFORE_AFTER_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => { setActiveIndex(idx); setSliderPosition(50); }}
              className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all duration-200 ${
                activeIndex === idx
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Interactive Comparison Container */}
        <div className="max-w-4xl mx-auto">
          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 select-none cursor-ew-resize touch-none bg-black"
          >
            {/* Image 2 (AFTER - Full background layer) */}
            <img
              src={activeItem.afterImage}
              alt="Final Trinetra Redesign"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* After Label */}
            <span className="absolute top-4 right-4 bg-red-600/90 text-white text-xs font-black uppercase px-3.5 py-1.5 rounded-full shadow-lg z-10">
              {activeItem.afterLabel}
            </span>

            {/* Image 1 (BEFORE - Clipped top layer) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={activeItem.beforeImage}
                alt="Original Design Draft"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
              />
              {/* Before Label */}
              <span className="absolute top-4 left-4 bg-zinc-900/90 text-zinc-300 text-xs font-bold uppercase px-3.5 py-1.5 rounded-full border border-zinc-700 shadow-lg z-10">
                {activeItem.beforeLabel}
              </span>
            </div>

            {/* Vertical Split Line & Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-red-500 z-20 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-red-600 text-white border-2 border-white shadow-2xl flex items-center justify-center">
                <ArrowLeftRight className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Description Caption */}
          <div className="mt-6 text-center bg-zinc-900/60 border border-zinc-800 p-4 rounded-2xl">
            <h4 className="text-sm font-bold text-white mb-1">{activeItem.category}</h4>
            <p className="text-xs text-zinc-400">{activeItem.description}</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default BeforeAfterSlider;
