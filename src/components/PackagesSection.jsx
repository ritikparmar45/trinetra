import React, { useState } from 'react';
import { CATEGORY_PACKAGES, VERIFIED_SUBSCRIPTION_PLANS } from '../data/packagesData';
import { Share2, Film, ImagePlus, Award, Package, CheckCircle2, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

const PACKAGE_ICONS = {
  Share2, Film, ImagePlus, Award, Package
};

const PackagesSection = () => {
  const [activeTab, setActiveTab] = useState('subscriptions'); // 'subscriptions' | 'category-packages'

  return (
    <section id="packages" className="py-20 bg-zinc-900/60 dark:bg-zinc-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-red-500" />
            <span>Flexible Agency Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Transparent <span className="text-red-500">Packages & Pricing</span>
          </h2>
          <div className="w-20 h-1 bg-red-600 mx-auto my-4 rounded-full" />
          <p className="text-base sm:text-lg text-zinc-300 dark:text-zinc-400 font-normal">
            Choose from fixed monthly subscription plans or specialized service packages tailored for your brand.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 bg-zinc-900 border border-zinc-800 rounded-2xl">
            <button
              onClick={() => setActiveTab('subscriptions')}
              className={`px-6 py-3 rounded-xl text-sm font-extrabold transition-all duration-200 ${
                activeTab === 'subscriptions'
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Subscription Plans (Instant Pricing)
            </button>
            <button
              onClick={() => setActiveTab('category-packages')}
              className={`px-6 py-3 rounded-xl text-sm font-extrabold transition-all duration-200 ${
                activeTab === 'category-packages'
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Custom Category Packages
            </button>
          </div>
        </div>

        {/* TAB 1: VERIFIED SUBSCRIPTION PLANS */}
        {activeTab === 'subscriptions' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {VERIFIED_SUBSCRIPTION_PLANS.map((plan, index) => {
              const waUrl = `https://wa.me/918815682380?text=${encodeURIComponent(plan.whatsappText)}`;
              return (
                <div
                  key={index}
                  className={`relative bg-gradient-to-b ${plan.color} border ${plan.borderColor} p-8 rounded-3xl shadow-2xl flex flex-col justify-between transform hover:-translate-y-2 transition-all duration-300 group`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[11px] font-black uppercase px-4 py-1 rounded-full shadow-lg flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Most Popular
                    </div>
                  )}

                  <div>
                    <div className="text-xs font-black uppercase tracking-widest text-zinc-300 mb-2">
                      {plan.duration} Access
                    </div>
                    <h3 className="text-2xl font-black text-white mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-1 my-4">
                      <span className="text-4xl lg:text-5xl font-black text-white">{plan.price}</span>
                      <span className="text-xs text-zinc-200 font-medium">/ {plan.duration}</span>
                    </div>

                    <ul className="space-y-3 my-6 text-left text-sm text-zinc-100">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-zinc-100 text-zinc-950 font-black py-3.5 px-6 rounded-2xl shadow-xl transition-all duration-200 group-hover:scale-105"
                  >
                    <span>Choose Plan</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 2: CATEGORY-LEVEL PACKAGES */}
        {activeTab === 'category-packages' && (
          <div className="space-y-16">
            {CATEGORY_PACKAGES.map((pkgGroup) => {
              const IconComp = PACKAGE_ICONS[pkgGroup.icon] || Package;
              return (
                <div key={pkgGroup.id} className="space-y-6">
                  {/* Category Header */}
                  <div className="flex items-center gap-3 pb-3 border-b border-zinc-800">
                    <div className="w-10 h-10 rounded-xl bg-red-600/20 text-red-500 flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-extrabold text-white">{pkgGroup.title}</h3>
                      <p className="text-xs text-zinc-400">{pkgGroup.description}</p>
                    </div>
                  </div>

                  {/* Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {pkgGroup.items.map((item, idx) => {
                      const waUrl = `https://wa.me/918815682380?text=Hi%20Trinetra%20Digital,%20I%20am%20interested%20in%20the%20${encodeURIComponent(pkgGroup.title)}%20-%20${encodeURIComponent(item.name)}`;
                      return (
                        <div
                          key={idx}
                          className="bg-zinc-900 border border-zinc-800 hover:border-red-500/50 p-6 rounded-2xl flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 shadow-xl"
                        >
                          <div>
                            <div className="flex justify-between items-start mb-3">
                              <h4 className="text-xl font-bold text-white">{item.name}</h4>
                              {item.popular && (
                                <span className="bg-red-600/20 border border-red-500/30 text-red-400 text-[10px] font-black px-2.5 py-0.5 rounded-full">
                                  Recommended
                                </span>
                              )}
                            </div>

                            <div className="text-2xl font-black text-red-500 mb-4">{item.price}</div>

                            <ul className="space-y-2.5 mb-6 text-xs text-zinc-300">
                              {item.features.map((f, i) => (
                                <li key={i} className="flex items-center gap-2">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-red-500 shrink-0" />
                                  <span>{f}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 bg-zinc-800 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-xl text-xs transition-all duration-200"
                          >
                            <span>Get Quote via WhatsApp</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};

export default PackagesSection;
