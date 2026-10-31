import React, { useState, useMemo } from 'react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../data/portfolioData';
import MediaModal from './MediaModal';
import { Search, Maximize2, Sparkles, Filter } from 'lucide-react';

const PortfolioCard = ({ item, onSelect }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      onClick={() => onSelect(item)}
      className="group relative bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl hover:border-red-500/50 transition-all duration-300 transform hover:-translate-y-1"
    >
      {/* Image Container with Aspect Ratio */}
      <div className="relative aspect-[4/3] overflow-hidden bg-zinc-950">
        {/* Shimmer skeleton while loading */}
        <div
          className={`absolute inset-0 bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 animate-pulse transition-opacity duration-300 ${
            loaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        />

        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover group-hover:scale-105 transition-all duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
          <span className="text-[10px] font-black uppercase tracking-widest text-red-400 mb-1">
            {item.category}
          </span>
          <h3 className="text-lg font-bold text-white leading-tight mb-2">
            {item.title}
          </h3>
          <p className="text-xs text-zinc-300 line-clamp-2 mb-4">
            {item.description}
          </p>
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-red-400 group-hover:text-red-300">
            <Maximize2 className="w-4 h-4" />
            <span>View Full Resolution</span>
          </div>
        </div>
      </div>

      {/* Bottom Card Summary */}
      <div className="p-4 bg-zinc-900 flex items-center justify-between border-t border-zinc-800/60">
        <div>
          <h4 className="text-sm font-bold text-white group-hover:text-red-400 transition-colors truncate max-w-[220px]">
            {item.title}
          </h4>
          <span className="text-[11px] text-zinc-400">{item.category}</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-zinc-800 text-zinc-300 group-hover:bg-red-600 group-hover:text-white flex items-center justify-center transition-colors shrink-0">
          <Maximize2 className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};

const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMedia, setSelectedMedia] = useState(null);

  const filteredItems = useMemo(() => {
    return PORTFOLIO_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' ||
        item.category === activeCategory ||
        (item.tags && item.tags.includes(activeCategory));

      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="portfolio" className="py-20 bg-zinc-950 dark:bg-black text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            <span>Creative Gallery</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Our Master <span className="text-red-500">Portfolio</span>
          </h2>
          <div className="w-20 h-1 bg-red-600 mx-auto my-4 rounded-full" />
          <p className="text-base sm:text-lg text-zinc-300 dark:text-zinc-400 font-normal">
            Explore our curated work across social media, political banners, flex hoardings, logos, packaging, and digital designs.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="space-y-6 mb-10">
          
          {/* Search Box */}
          <div className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search portfolio by title, topic, or tag..."
              className="w-full bg-zinc-900 border border-zinc-800 text-white text-sm rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all placeholder:text-zinc-500 shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center items-center gap-2">
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Gallery Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <PortfolioCard
                key={item.id}
                item={item}
                onSelect={(selected) => setSelectedMedia(selected)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-zinc-900/50 rounded-2xl border border-zinc-800">
            <Filter className="w-10 h-10 text-zinc-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No portfolio designs matched</h3>
            <p className="text-xs text-zinc-400 mt-1">Try switching categories or searching a different term.</p>
            <button
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
              className="mt-4 bg-red-600 text-white text-xs font-bold px-4 py-2 rounded-xl"
            >
              Reset Gallery
            </button>
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      <MediaModal
        isOpen={!!selectedMedia}
        onClose={() => setSelectedMedia(null)}
        media={selectedMedia}
      />
    </section>
  );
};

export default PortfolioSection;
