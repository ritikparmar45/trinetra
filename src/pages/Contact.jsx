import { MapPin, Phone, Mail, MessageCircle, Instagram, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-red-600">Touch</span>
          </h1>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We’d love to hear from you! Reach out via phone, email, or social media.
          </p>
        </div>

        {/* Contact & Social Info */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Side - Contact Info */}
          <div>
            <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-red-600 text-white p-3 rounded-lg mr-4">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Location</h3>
                  <p className="text-gray-600">Shujalpur, Madhya Pradesh, India</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-red-600 text-white p-3 rounded-lg mr-4">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Phone</h3>
                  <a href="tel:+918815682380" className="text-gray-600 hover:text-red-600">
                    +91 8815682380
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-red-600 text-white p-3 rounded-lg mr-4">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Email</h3>
                  <a
                    href="mailto:rbgraphicssjp@gmail.com"
                    className="text-gray-600 hover:text-red-600 block"
                  >
                    rbgraphicssjp@gmail.com
                  </a>
                  <a
                    href="mailto:sandeepparmar38513@gmail.com"
                    className="text-gray-600 hover:text-red-600 block"
                  >
                    sandeepparmar38513@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Social Links */}
          <div>
            <h2 className="text-3xl font-bold mb-6">Follow Us</h2>
            <p className="text-gray-600 mb-6">
              Stay connected with us on social media for updates and offers.
            </p>

            <div className="flex flex-col space-y-6">
              <a
                href="https://www.instagram.com/trinetradigitalindia?igsh=MW51dWhtbGlhY2l3Yg=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 hover:text-red-600 transition-all"
              >
                <div className="bg-gradient-to-r from-pink-500 to-yellow-500 text-white p-3 rounded-lg">
                  <Instagram size={24} />
                </div>
                <span className="text-lg font-semibold">Instagram</span>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61568500974951"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 hover:text-blue-600 transition-all"
              >
                <div className="bg-blue-600 text-white p-3 rounded-lg">
                  <Facebook size={24} />
                </div>
                <span className="text-lg font-semibold">Facebook</span>
              </a>

              <a
                href="https://wa.me/918815682380"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 hover:text-green-600 transition-all"
              >
                <div className="bg-green-600 text-white p-3 rounded-lg">
                  <MessageCircle size={24} />
                </div>
                <span className="text-lg font-semibold">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Business Hours */}
        <div className="mt-16 bg-gradient-to-br from-black to-red-900 text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4">Business Hours</h3>
          <div className="space-y-2">
            <p className="text-lg">
              <span className="font-semibold">Open:</span> 24 Hours a Day
            </p>
            <p className="text-lg">
              <span className="font-semibold">Days:</span> Monday – Sunday (24×7)
            </p>
          </div>
        </div>

        {/* Back to Home Button */}
        <section className="text-center py-10 bg-gray-50">
          <Link
            to="/"
            className="inline-flex items-center bg-red-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-700 transform hover:scale-105 transition-all duration-300"
          >
            ← Back to Home
          </Link>
        </section>
      </div>
    </div>
  );
}

export default Contact;
