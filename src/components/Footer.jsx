import { Facebook, Instagram, MessageCircle } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-black text-white py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-4">
          {/* Social Icons */}
          <div className="flex space-x-6">
            <a
              href="https://www.instagram.com/trinetradigitalindia?igsh=MW51dWhtbGlhY2l3Yg=="
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-600 transition-colors duration-300"
              aria-label="Instagram"
            >
              <Instagram size={24} />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61568500974951"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-600 transition-colors duration-300"
              aria-label="Facebook"
            >
              <Facebook size={24} />
            </a>
            <a
              href="https://wa.me/918815682380?text=Hi%20I%20want%20to%20know%20more%20about%20your%20banner%20designs"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-600 transition-colors duration-300"
              aria-label="WhatsApp"
            >
              <MessageCircle size={24} />
            </a>
          </div>

          {/* Copyright & Credit */}
          <div className="text-center text-sm text-gray-400 space-y-2">
            <p>© 2025 Trinetra Digital India. All Rights Reserved.</p>
            <p>
              Managed by{' '}
              <a
                href="https://www.instagram.com/sandeep.mi13?igsh=MXZkdXcyYTlsbnFsZQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-500 hover:text-red-700 font-semibold transition-colors duration-300"
              >
                Sandeep Panwar
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
