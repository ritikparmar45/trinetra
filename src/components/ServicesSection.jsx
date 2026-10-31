import React, { useState, useMemo } from 'react';
import { 
  SERVICE_CATEGORIES, 
  SERVICES 
} from '../data/servicesData';
import { 
  Layout, Sparkles, Flag, Image, CreditCard, PenTool, Film, 
  Search, ArrowRight 
} from 'lucide-react';

const ICON_MAP = {
  Layout, Sparkles, Flag, Image, CreditCard, PenTool, Film
};

const ServicesSection = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    return SERVICES.filter((service) => {
      const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
      const matchesSearch = 
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="services" className="py-20 bg-zinc-950 dark:bg-black text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            <span>Core Creative Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Our Premium <span className="text-red-500">Design Services</span>
          </h2>
          <div className="w-20 h-1 bg-red-600 mx-auto my-4 rounded-full" />
          <p className="text-base sm:text-lg text-zinc-300 dark:text-zinc-400 font-normal">
            From political campaign graphics and social media posts to visiting cards, logo designs, and viral Instagram reel edits.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12 max-w-6xl mx-auto">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 bg-zinc-900/90 p-1.5 rounded-2xl border border-zinc-800 w-full sm:w-auto">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Service Search Bar */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services..."
              className="w-full bg-zinc-900 border border-zinc-800 text-white text-sm rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all placeholder:text-zinc-500"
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
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div
            className={
              filteredServices.length === 1
                ? 'max-w-md mx-auto'
                : filteredServices.length === 2
                ? 'grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-3xl mx-auto'
                : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto'
            }
          >
            {filteredServices.map((service) => {
              const IconComponent = ICON_MAP[service.iconName] || Layout;
              const waUrl = `https://wa.me/918815682380?text=Hi%20Trinetra%20Digital,%20I%20am%20interested%20in%20your%20service:%20${encodeURIComponent(service.title)}`;
              
              return (
                <div
                  key={service.id}
                  className="group relative bg-zinc-900/80 hover:bg-zinc-900 border border-zinc-800/80 hover:border-red-500/50 p-6 sm:p-7 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-2xl hover:shadow-red-600/10 h-full backdrop-blur-sm"
                >
                  {service.popular && (
                    <div className="absolute top-4 right-4 bg-red-600/20 border border-red-500/30 text-red-400 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                      <Sparkles className="w-3 h-3 text-red-400" />
                      <span>Popular</span>
                    </div>
                  )}

                  <div className="flex-1 flex flex-col">
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-500/20 text-red-500 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>

                    {/* Category Label */}
                    <div className="text-[11px] font-bold text-red-400 uppercase tracking-wider mb-1.5">
                      {service.categoryLabel}
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-red-400 transition-colors">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-zinc-400 leading-relaxed mb-6 flex-1">
                      {service.shortDesc}
                    </p>
                  </div>

                  {/* CTA Action */}
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full pt-4 border-t border-zinc-800/80 text-xs font-bold text-zinc-300 group-hover:text-white transition-colors mt-auto"
                  >
                    <span>Inquire Service</span>
                    <ArrowRight className="w-4 h-4 text-red-500 transform group-hover:translate-x-1.5 transition-transform" />
                  </a>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-zinc-900/50 rounded-2xl border border-zinc-800">
            <Search className="w-10 h-10 text-zinc-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No services found</h3>
            <p className="text-xs text-zinc-400 mt-1">Try matching another keyword or filter tag.</p>
            <button
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="mt-4 bg-red-600 text-white text-xs font-bold px-4 py-2 rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

export default ServicesSection;
