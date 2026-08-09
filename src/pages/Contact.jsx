import React from 'react';
import ContactSection from '../components/ContactSection';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';

function Contact() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header Banner */}
      <section className="py-16 bg-gradient-to-b from-zinc-900 to-zinc-950 border-b border-zinc-800 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            <span>24×7 Client Support</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Contact <span className="text-red-500">Trinetra Digital</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-300">
            Reach out via WhatsApp, phone, email, or send us your inquiry directly through the form below.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <ContactSection />

      {/* Back to Home Button */}
      <section className="py-12 bg-zinc-900 border-t border-zinc-800 text-center">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-8 py-4 rounded-xl font-bold transition-all hover:scale-105"
        >
          <ArrowLeft className="w-5 h-5 text-red-500" />
          <span>Back to Home</span>
        </Link>
      </section>
    </div>
  );
}

export default Contact;
