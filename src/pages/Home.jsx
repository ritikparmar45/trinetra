import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import logo from '../assets/logo/logotrinetra2.png'; // 👈 adjust path if needed

function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-black via-red-900 to-black overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-40"></div>

        {/* Background glow circles */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-red-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        </div>

        {/* Main content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          {/* 👇 LOGO */}
          <div className="flex justify-center mb-4">
            <img
              src={logo}
              alt="Trinetra Digital India Logo"
              className="w-64 h-64 md:w-80 md:h-80 object-contain animate-pulse"
            />
          </div>

          {/* Title */}
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="text-red-600 mr-2" size={32} />
            <h1 className="text-5xl md:text-7xl font-bold text-white">
              <span className="text-red-600">Trinetra</span> Digital India
            </h1>
            <Sparkles className="text-red-600 ml-2" size={32} />
          </div>

          {/* Subtitle */}
          <p className="text-2xl md:text-3xl text-gray-200 mb-12 font-light">
            Creative Designs for Every Vision
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/portfolio"
              className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-700 transform hover:scale-105 transition-all duration-300 flex items-center justify-center shadow-lg"
            >
              View Portfolio
              <ArrowRight className="ml-2" size={20} />
            </Link>
            <Link
              to="/contact"
              className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose <span className="text-red-600">Trinetra Digital India</span>?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 hover:shadow-xl transition-shadow duration-300 rounded-lg">
              <div className="bg-red-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-bold mb-2">Professional Designs</h3>
              <p className="text-gray-600">
                High-quality designs crafted with attention to detail using industry-standard tools.
              </p>
            </div>

            <div className="text-center p-6 hover:shadow-xl transition-shadow duration-300 rounded-lg">
              <div className="bg-red-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-bold mb-2">Quick Turnaround</h3>
              <p className="text-gray-600">
                Fast delivery without compromising on quality. Your vision, realized promptly.
              </p>
            </div>

            <div className="text-center p-6 hover:shadow-xl transition-shadow duration-300 rounded-lg">
              <div className="bg-red-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-bold mb-2">Customer Satisfaction</h3>
              <p className="text-gray-600">
                Dedicated to bringing your creative ideas to life with unlimited revisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== NEXT BUTTON (Go to About) ===== */}
      <section className="text-center py-10 bg-gray-50">
        <Link
          to="/about"
          className="inline-flex items-center bg-red-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-700 transform hover:scale-105 transition-all duration-300"
        >
          Go to About →
        </Link>
      </section>
    </div>
  );
}

export default Home;
