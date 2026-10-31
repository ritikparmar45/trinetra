import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, MessageCircle, ArrowUpRight, Sparkles } from 'lucide-react';
import logo from '../assets/logo/logotrinetra2.png';
import LegalModal from './LegalModal';

const Footer = () => {
  const [legalType, setLegalType] = useState(null); // null | 'privacy' | 'terms'

  return (
    <footer className="bg-zinc-950 text-white border-t border-zinc-900 pt-16 pb-8 mt-auto relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-zinc-900">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 to-black p-0.5 shadow-md">
                <div className="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center overflow-hidden">
                  <img src={logo} alt="Trinetra Digital Logo" loading="lazy" decoding="async" className="w-8 h-8 object-contain" />
                </div>
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                <span className="text-red-600">Trinetra</span> Digital India
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-sm">
              Trinetra Digital India is a premier creative studio in Shujalpur, MP, delivering high-impact graphic designs, flex hoardings, viral reel edits, branding, and digital marketing.
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://www.instagram.com/trinetradigitalindia?igsh=MW51dWhtbGlhY2l3Yg=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-red-500 hover:bg-gradient-to-tr hover:from-purple-600 hover:to-pink-600 text-zinc-300 hover:text-white flex items-center justify-center transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61568500974951"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-blue-500 hover:bg-blue-600 text-zinc-300 hover:text-white flex items-center justify-center transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/918815682380?text=Hi%20I%20want%20to%20know%20more%20about%20your%20banner%20designs"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500 hover:bg-emerald-600 text-zinc-300 hover:text-white flex items-center justify-center transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs font-semibold text-zinc-400">
              <li><Link to="/" className="hover:text-red-500 transition-colors">Home</Link></li>
              <li><Link to="/services" className="hover:text-red-500 transition-colors">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-red-500 transition-colors">Portfolio</Link></li>
              <li><Link to="/reels" className="hover:text-red-500 transition-colors">Reels Showcase</Link></li>
              <li><Link to="/about" className="hover:text-red-500 transition-colors">About Agency</Link></li>
              <li><Link to="/contact" className="hover:text-red-500 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Core Services Column */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Services</h4>
            <ul className="space-y-2 text-xs font-semibold text-zinc-400">
              <li><Link to="/services" className="hover:text-red-500 transition-colors">Graphic Design</Link></li>
              <li><Link to="/services" className="hover:text-red-500 transition-colors">Political Banners</Link></li>
              <li><Link to="/services" className="hover:text-red-500 transition-colors">Instagram Reel Editing</Link></li>
              <li><Link to="/services" className="hover:text-red-500 transition-colors">YouTube Thumbnails</Link></li>
              <li><Link to="/services" className="hover:text-red-500 transition-colors">Packaging & Labels</Link></li>
              <li><Link to="/services" className="hover:text-red-500 transition-colors">Social Media Management</Link></li>
            </ul>
          </div>

          {/* Preserved Business Contact Column */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Contact Info</h4>
            <div className="space-y-2 text-xs text-zinc-400">
              <p className="text-white font-medium">Shujalpur, MP, India</p>
              <p>
                <a href="tel:+918815682380" className="hover:text-red-500 transition-colors">+91 8815682380</a>
              </p>
              <p>
                <a href="mailto:rbgraphicssjp@gmail.com" className="hover:text-red-500 transition-colors block">rbgraphicssjp@gmail.com</a>
                <a href="mailto:sandeepparmar38513@gmail.com" className="hover:text-red-500 transition-colors block">sandeepparmar38513@gmail.com</a>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Credit & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2025-2026 Trinetra Digital India. All Rights Reserved.</p>
          
          <div className="flex items-center space-x-6">
            <button
              onClick={() => setLegalType('privacy')}
              className="hover:text-zinc-300 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setLegalType('terms')}
              className="hover:text-zinc-300 transition-colors"
            >
              Terms & Conditions
            </button>
            
            {/* Preserved Manager Attribution */}
            <span>
              Managed by{' '}
              <a
                href="https://www.instagram.com/sandeep.mi13?igsh=MXZkdXcyYTlsbnFsZQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-500 hover:text-red-400 font-bold transition-colors"
              >
                Sandeep Panwar
              </a>
            </span>
          </div>
        </div>

      </div>

      {/* Legal Policy Modal */}
      <LegalModal
        isOpen={!!legalType}
        onClose={() => setLegalType(null)}
        type={legalType}
      />
    </footer>
  );
};

export default Footer;
