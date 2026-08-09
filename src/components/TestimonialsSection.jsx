import React from 'react';
import { TESTIMONIALS } from '../data/testimonialsData';
import { Star, Quote, Sparkles, UserCheck } from 'lucide-react';

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 bg-zinc-900/60 dark:bg-zinc-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            <span>Client Praise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Trusted by Businesses & <span className="text-red-500">Creators</span>
          </h2>
          <div className="w-20 h-1 bg-red-600 mx-auto my-4 rounded-full" />
          <p className="text-base sm:text-lg text-zinc-300 dark:text-zinc-400 font-normal">
            Read what our clients say about our graphic design, video editing, and digital marketing services.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-900 border border-zinc-800/80 p-6 rounded-3xl flex flex-col justify-between hover:border-red-500/50 hover:-translate-y-1 transition-all duration-300 shadow-xl group"
            >
              <div>
                {/* Quote Icon & Stars */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-zinc-700 group-hover:text-red-500/40 transition-colors" />
                </div>

                {/* Comment Text */}
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed italic mb-6">
                  "{item.comment}"
                </p>
              </div>

              {/* Client Info (Without Photos) */}
              <div className="flex items-center space-x-3 pt-4 border-t border-zinc-800">
                <div className="w-10 h-10 rounded-full bg-red-600/10 border border-red-500/30 text-red-500 flex items-center justify-center shrink-0">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-red-400 transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-[11px] text-zinc-400 font-medium">
                    {item.business}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
