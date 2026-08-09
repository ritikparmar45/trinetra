import React, { useState, useEffect } from 'react';
import { MessageCircle, ArrowUp } from 'lucide-react';

const FloatingActions = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center space-y-3">
      {/* Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Back to Top"
          title="Back to Top"
          className="w-12 h-12 rounded-2xl bg-zinc-900/90 dark:bg-zinc-800/90 text-white border border-zinc-700/80 shadow-2xl flex items-center justify-center hover:bg-red-600 hover:border-red-500 hover:-translate-y-1 transition-all duration-300 backdrop-blur-md focus:outline-none"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating WhatsApp Action */}
      <a
        href="https://wa.me/918815682380?text=Hi%20Trinetra%20Digital,%20I%20want%20to%20know%20more%20about%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="relative w-14 h-14 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl shadow-emerald-600/40 flex items-center justify-center hover:scale-110 transition-all duration-300 group focus:outline-none"
      >
        <MessageCircle className="w-7 h-7 fill-current" />
        
        {/* Pulse Ring */}
        <span className="absolute inset-0 rounded-2xl bg-emerald-500/40 animate-ping pointer-events-none" />
      </a>
    </div>
  );
};

export default FloatingActions;
