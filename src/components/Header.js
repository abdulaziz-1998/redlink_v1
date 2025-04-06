import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import LOGO from '../assets/LOGO2.png';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect scroll and update state
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all ${
        isScrolled ? 'bg-white text-black shadow-md' : 'bg-gray-900 text-white'
      }`}
    >
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <Link to="/" className="hover:text-red-500 transition">
          <img src={LOGO} alt="REDLINK" className="w-32 h-12 md:w-40 md:h-16" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-4">
          {/* Language Toggle Button */}
          <button
            onClick={() => {
              const newLang = i18n.language === 'ar' ? 'en' : 'ar';
              i18n.changeLanguage(newLang);
            }}
            className={`px-4 py-2 rounded w-28 text-center transition ${
              isScrolled
                ? 'bg-gray-300 hover:bg-gray-400'
                : 'bg-gray-700 hover:bg-gray-600 text-white'
            }`}
          >
            {i18n.language === 'ar' ? '🇬🇧 English' : '🇸🇦 عربي'}
          </button>
        </nav>

        {/* Mobile Menu Button (Unicode Icons) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden text-2xl transition ${
            isScrolled ? 'text-black' : 'text-white'
          }`}
        >
          {isOpen ? '✖' : '☰'}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-center space-y-4 mt-4 p-4 bg-white text-black shadow-md">
          <button
            onClick={() => {
              const newLang = i18n.language === 'ar' ? 'en' : 'ar';
              i18n.changeLanguage(newLang);
            }}
            className="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded w-28 text-center"
          >
            {i18n.language === 'ar' ? '🇬🇧 English' : '🇸🇦 عربي'}
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
