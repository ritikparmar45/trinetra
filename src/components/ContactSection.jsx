import React, { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, Instagram, Facebook, Send, CheckCircle, AlertCircle, Loader2, Sparkles } from 'lucide-react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Social Media Post Design',
    message: '',
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in your Name, Phone Number, and Message.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    // Simulate backend submission / API integration point
    setTimeout(() => {
      setStatus('success');
      // Build WhatsApp message redirect for seamless conversion
      const waMessage = `*New Inquiry via Trinetra Website*%0A%0A*Name:* ${encodeURIComponent(formData.name)}%0A*Email:* ${encodeURIComponent(formData.email || 'N/A')}%0A*Phone:* ${encodeURIComponent(formData.phone)}%0A*Service:* ${encodeURIComponent(formData.service)}%0A*Message:* ${encodeURIComponent(formData.message)}`;
      
      // Auto open WhatsApp after brief delay
      setTimeout(() => {
        window.open(`https://wa.me/918815682380?text=${waMessage}`, '_blank');
      }, 1000);

      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'Social Media Post Design',
        message: '',
      });
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 bg-zinc-900/60 dark:bg-zinc-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Start Your <span className="text-red-500">Project Today</span>
          </h2>
          <div className="w-20 h-1 bg-red-600 mx-auto my-4 rounded-full" />
          <p className="text-base sm:text-lg text-zinc-300 dark:text-zinc-400 font-normal">
            Have a question or need a customized design package? Contact us via WhatsApp, phone, email, or fill out the form below.
          </p>
        </div>

        {/* Quick Action Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          {/* WhatsApp Direct Action */}
          <a
            href="https://wa.me/918815682380?text=Hi%20Trinetra%20Digital,%20I%20want%20to%20start%20a%20new%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-950/40 border border-emerald-500/40 hover:border-emerald-400 p-6 rounded-2xl flex items-center space-x-4 hover:-translate-y-1 transition-all shadow-xl group"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Instant Chat</span>
              <h3 className="text-base font-extrabold text-white">WhatsApp Us</h3>
              <p className="text-xs text-zinc-400">+91 8815682380</p>
            </div>
          </a>

          {/* Call Direct Action */}
          <a
            href="tel:+918815682380"
            className="bg-red-950/40 border border-red-500/40 hover:border-red-400 p-6 rounded-2xl flex items-center space-x-4 hover:-translate-y-1 transition-all shadow-xl group"
          >
            <div className="w-12 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-red-400 uppercase tracking-wider">Direct Call</span>
              <h3 className="text-base font-extrabold text-white">Call Business Line</h3>
              <p className="text-xs text-zinc-400">+91 8815682380</p>
            </div>
          </a>

          {/* Email Direct Action */}
          <a
            href="mailto:rbgraphicssjp@gmail.com"
            className="bg-blue-950/40 border border-blue-500/40 hover:border-blue-400 p-6 rounded-2xl flex items-center space-x-4 hover:-translate-y-1 transition-all shadow-xl group"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Send Email</span>
              <h3 className="text-base font-extrabold text-white">Official Email</h3>
              <p className="text-xs text-zinc-400 truncate max-w-[180px]">rbgraphicssjp@gmail.com</p>
            </div>
          </a>
        </div>

        {/* Main Grid: Form + Info/Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Interactive Contact Form */}
          <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl">
            <h3 className="text-2xl font-black text-white mb-2">Send an Inquiry</h3>
            <p className="text-xs text-zinc-400 mb-6">Fill out the details below for a quick response and quote.</p>

            {status === 'success' && (
              <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-semibold flex items-center gap-3">
                <CheckCircle className="w-5 h-5 shrink-0" />
                <span>Thank you! Your message has been sent. Redirecting to WhatsApp for instant confirmation...</span>
              </div>
            )}

            {status === 'error' && (
              <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs sm:text-sm font-semibold flex items-center gap-3">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-red-500 transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-red-500 transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-red-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">Select Service</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-red-500 transition-colors"
                  >
                    <option value="Social Media Post Design">Social Media Post Design</option>
                    <option value="Political Banner Design">Political Banner Design</option>
                    <option value="Festival & Greeting Post">Festival & Greeting Post</option>
                    <option value="Instagram Reel Editing">Instagram Reel Editing</option>
                    <option value="YouTube Shorts & Thumbnail">YouTube Shorts & Thumbnail</option>
                    <option value="Logo & Business Branding">Logo & Business Branding</option>
                    <option value="Product Packaging & Label">Product Packaging & Label</option>
                    <option value="Custom Agency Package">Custom Agency Package</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">Project Message / Requirements *</label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your design requirements, quantity, or vision..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-red-500 transition-colors resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-red-600 hover:bg-red-700 disabled:bg-zinc-800 text-white font-bold py-4 px-6 rounded-xl shadow-xl shadow-red-600/30 flex items-center justify-center space-x-2 transition-all duration-200"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Submitting Message...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Inquiry</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Column: Location & Google Map Embed */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Business Contact Cards */}
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">Agency Headquarters</h3>
              
              <div className="flex items-start space-x-3 text-xs text-zinc-300">
                <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block text-sm">Location</span>
                  <span>Shujalpur, Madhya Pradesh, India</span>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs text-zinc-300">
                <Phone className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block text-sm">Call & WhatsApp</span>
                  <a href="tel:+918815682380" className="hover:text-red-400">+91 8815682380</a>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs text-zinc-300">
                <Mail className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block text-sm">Email Address</span>
                  <a href="mailto:rbgraphicssjp@gmail.com" className="hover:text-red-400 block">rbgraphicssjp@gmail.com</a>
                  <a href="mailto:sandeepparmar38513@gmail.com" className="hover:text-red-400 block">sandeepparmar38513@gmail.com</a>
                </div>
              </div>
            </div>

            {/* Google Map Frame */}
            <div className="bg-zinc-900 border border-zinc-800 p-2 rounded-3xl overflow-hidden shadow-2xl h-64">
              <iframe
                title="Trinetra Digital Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58739.02381283626!2d76.68000000000002!3d23.050000000000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397ce6f44d852cb7%3A0x89e02fb8dd3c9bd6!2sShujalpur%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '1.25rem', filter: 'grayscale(0.8) contrast(1.2)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
