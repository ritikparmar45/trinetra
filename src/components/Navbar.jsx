import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import logo from '../assets/logo/logotrinetra2.png'; // 👈 adjust path if needed

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-black text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* ✅ LOGO + BRAND NAME */}
          <Link to="/" className="flex items-center space-x-2 text-2xl font-bold">
            <img
              src={logo}
              alt="Trinetra Digital India Logo"
              className="w-16 h-16 object-contain"
            />
            <span>
              <span className="text-red-600">Trinetra</span> Digital India
            </span>
          </Link>

          {/* ✅ NAV LINKS */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`hover:text-red-600 transition-colors duration-300 ${
                  isActive(link.path)
                    ? 'text-red-600 border-b-2 border-red-600'
                    : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* ✅ MOBILE MENU ICON */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* ✅ MOBILE MENU LINKS */}
        {isOpen && (
          <div className="md:hidden pb-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block py-2 hover:text-red-600 transition-colors duration-300 ${
                  isActive(link.path) ? 'text-red-600' : ''
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
