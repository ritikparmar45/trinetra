import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import logo from '../assets/logo/logotrinetra2.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-zinc-950/90 dark:bg-zinc-950/95 bg-white/90 backdrop-blur-md shadow-xl border-b border-zinc-200 dark:border-zinc-800/80 py-2.5'
          : 'bg-zinc-950 dark:bg-zinc-950 bg-white border-b border-zinc-200 dark:border-zinc-900 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo & Brand Name */}
          <Link
            to="/"
            className="flex items-center space-x-3 group focus:outline-none"
          >
            <div className="relative w-11 h-11 rounded-xl bg-gradient-to-tr from-red-600 to-black p-0.5 shadow-md shadow-red-950/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center overflow-hidden">
                <img
                  src={logo}
                  alt="Trinetra Digital Logo"
                  fetchPriority="high"
                  decoding="async"
                  className="w-9 h-9 object-contain transform group-hover:rotate-6 transition-transform duration-300"
                />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight dark:text-white text-zinc-900 flex items-center gap-1.5">
                <span className="text-red-600 dark:text-red-500">Trinetra</span> Digital
                <Sparkles className="w-3.5 h-3.5 text-red-500 opacity-80 animate-pulse hidden sm:inline-block" />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Design & Digital Agency
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    active
                      ? 'text-red-600 dark:text-red-500 bg-red-500/10 font-bold'
                      : 'text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Header Right Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <ThemeToggle />
            <a
              href="https://wa.me/918815682380?text=Hi%20Trinetra%20Digital,%20I%20want%20to%20discuss%20a%20design%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg shadow-red-600/25 hover:shadow-red-600/40 transform hover:-translate-y-0.5 transition-all duration-200"
            >
              <span>Get Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Actions & Menu Toggle */}
          <div className="flex md:hidden items-center space-x-2">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 focus:outline-none transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800 shadow-2xl transition-all duration-300 animate-fadeIn">
          <div className="max-w-7xl mx-auto px-4 py-6 space-y-2">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                    active
                      ? 'bg-red-600 text-white font-bold shadow-md shadow-red-600/20'
                      : 'text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 hover:text-red-600 dark:hover:text-red-400'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800/80 mt-4">
              <a
                href="https://wa.me/918815682380?text=Hi%20Trinetra%20Digital,%20I%20want%20to%20discuss%20a%20design%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-red-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-red-600/30"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
