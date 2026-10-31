import React, { useState } from 'react';
import { Zap, Palette, DollarSign, RefreshCw, Award, Headphones, Sparkles } from 'lucide-react';

const features = [
  {
    id: 1,
    icon: Zap,
    title: 'Fast Delivery',
    description: 'Prompt turnaround within 24 to 48 hours without compromising creative precision.',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
  },
  {
    id: 2,
    icon: Palette,
    title: 'Creative Designs',
    description: 'Unique, custom-tailored graphics, vector logos, and viral video edits tailored for your audience.',
    color: 'text-red-500',
    bg: 'bg-red-500/10',
  },
  {
    id: 3,
    icon: DollarSign,
    title: 'Affordable Pricing',
    description: 'Transparent pricing with trial plans starting at ₹499 and custom quote options.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
  },
  {
    id: 4,
    icon: RefreshCw,
    title: 'Tailored Revisions',
    description: 'Dedicated revisions policy to refine every design until it satisfies your exact vision.',
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
  },
  {
    id: 5,
    icon: Award,
    title: 'Premium Quality',
    description: 'High-resolution print-ready flex specs (CMYK) and 4K digital video exports.',
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
  },
  {
    id: 6,
    icon: Headphones,
    title: '24×7 Support',
    description: 'Round-the-clock availability on WhatsApp and call for urgent revisions and campaign launches.',
    color: 'text-rose-500',
    bg: 'bg-rose-500/10',
  },
];

const WhyChooseUs = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedFeatures = showAll ? features : features.slice(0, 4);

  return (
    <section id="why-us" className="py-20 bg-zinc-950 dark:bg-black text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            <span>Why Trinetra Digital</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Why Choose <span className="text-red-500">Trinetra Digital</span>?
          </h2>
          <div className="w-20 h-1 bg-red-600 mx-auto my-4 rounded-full" />
          <p className="text-base sm:text-lg text-zinc-300 dark:text-zinc-400 font-normal">
            We combine artistic excellence with industry-leading speed and customer satisfaction.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedFeatures.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.id}
                className="bg-zinc-900 border border-zinc-800/80 p-8 rounded-3xl hover:border-red-500/50 hover:-translate-y-1.5 transition-all duration-300 shadow-xl group"
              >
                <div className={`w-14 h-14 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComp className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Show More / Show Less button for mobile */}
        <div className="flex justify-center mt-6 sm:hidden">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
          >
            {showAll ? 'Show Less' : 'Show More'}
          </button>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
