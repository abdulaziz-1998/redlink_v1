// import React, { useState, useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
// import { Link } from 'react-router-dom';
// import LOGO from '../assets/LOGO2.png';

// const Header = () => {
//   const { t, i18n } = useTranslation();
//   const [isOpen, setIsOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);

//   // Detect scroll and update state
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 10);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//     };
//   }, []);

//   return (
//     <header
//       className={`fixed top-0 left-0 w-full z-50 transition-all ${
//         isScrolled ? 'bg-white text-black shadow-md' : 'bg-gray-900 text-white'
//       }`}
//     >
//       <div className="container mx-auto flex justify-between items-center p-4">
//         {/* Logo */}
//         <Link to="/" className="hover:text-red-500 transition">
//           <img src={LOGO} alt="REDLINK" className="w-32 h-12 md:w-40 md:h-16" />
//         </Link>

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex items-center space-x-4">
//           {/* Language Toggle Button */}
//           <button
//             onClick={() => {
//               const newLang = i18n.language === 'ar' ? 'en' : 'ar';
//               i18n.changeLanguage(newLang);
//             }}
//             className={`px-4 py-2 rounded w-28 text-center transition ${
//               isScrolled
//                 ? 'bg-gray-300 hover:bg-gray-400'
//                 : 'bg-gray-700 hover:bg-gray-600 text-white'
//             }`}
//           >
//             {i18n.language === 'ar' ? '🇬🇧 English' : '🇸🇦 عربي'}
//           </button>
//         </nav>

//         {/* Mobile Menu Button (Unicode Icons) */}
//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className={`md:hidden text-2xl transition ${
//             isScrolled ? 'text-black' : 'text-white'
//           }`}
//         >
//           {isOpen ? '✖' : '☰'}
//         </button>
//       </div>

//       {/* Mobile Navigation Dropdown */}
//       {isOpen && (
//         <div className="md:hidden flex flex-col items-center space-y-4 mt-4 p-4 bg-white text-black shadow-md">
//           <button
//             onClick={() => {
//               const newLang = i18n.language === 'ar' ? 'en' : 'ar';
//               i18n.changeLanguage(newLang);
//             }}
//             className="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded w-28 text-center"
//           >
//             {i18n.language === 'ar' ? '🇬🇧 English' : '🇸🇦 عربي'}
//           </button>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Header;
// import React, { useState, useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
// import { Link } from 'react-router-dom';
// import LOGO from '../assets/LOGO2.png';

// const Header = () => {
//   const { t, i18n } = useTranslation();
//   const [isOpen, setIsOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 10);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//     };
//   }, []);

//   return (
//     <header
//       className={`fixed top-0 left-0 w-full z-50 transition-all ${
//         isScrolled ? 'bg-white text-black shadow-md' : 'bg-gray-900 text-white'
//       }`}
//     >
//       <div className="container mx-auto flex justify-between items-center p-4">
//         {/* Logo */}
//         <Link to="/" className="hover:text-red-500 transition">
//           <img src={LOGO} alt="REDLINK" className="w-32 h-12 md:w-40 md:h-16" />
//         </Link>

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex items-center space-x-4">
//           {/* Language Toggle */}
//           <button
//             onClick={() => {
//               const newLang = i18n.language === 'ar' ? 'en' : 'ar';
//               i18n.changeLanguage(newLang);
//             }}
//             className={`px-4 py-2 rounded w-28 text-center transition ${
//               isScrolled
//                 ? 'bg-gray-300 hover:bg-gray-400'
//                 : 'bg-gray-700 hover:bg-gray-600 text-white'
//             }`}
//           >
//             {i18n.language === 'ar' ? '🇬🇧 English' : '🇸🇦 عربي'}
//           </button>

//           {/* ✅ Login Button */}
//           <Link
//             to="/login"
//             className="px-4 py-2 w-28 text-center rounded transition bg-red-600 text-white hover:bg-red-700"
//           >
//             {t('header.login') || 'Login'}
//           </Link>
//         </nav>

//         {/* Mobile Toggle Button */}
//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className={`md:hidden text-2xl transition ${
//             isScrolled ? 'text-black' : 'text-white'
//           }`}
//         >
//           {isOpen ? '✖' : '☰'}
//         </button>
//       </div>

//       {/* Mobile Navigation */}
//       {isOpen && (
//         <div className="md:hidden flex flex-col items-center space-y-4 mt-4 p-4 bg-white text-black shadow-md">
//           <button
//             onClick={() => {
//               const newLang = i18n.language === 'ar' ? 'en' : 'ar';
//               i18n.changeLanguage(newLang);
//             }}
//             className="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded w-28 text-center"
//           >
//             {i18n.language === 'ar' ? '🇬🇧 English' : '🇸🇦 عربي'}
//           </button>

//           {/* ✅ Mobile Login Button */}
//           <Link
//             to="/login"
//             className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded text-center"
//           >
//             {t('header.login') || 'Login'}
//           </Link>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Header;
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import LOGO from '../assets/LOGO2.png';
import { FaUserCircle } from 'react-icons/fa';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
    window.addEventListener('scroll', handleScroll);

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    navigate('/');
  };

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

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center space-x-4 relative"
          ref={dropdownRef}
        >
          {/* Language Toggle */}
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

          {/* Profile Dropdown */}
          {/* {isLoggedIn ? (
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="text-2xl hover:text-red-600"
              >
                <FaUserCircle />
              </button>
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow text-black">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setShowDropdown(false)}
                  >
                    {t('header.profile') || 'Profile'}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    {t('header.logout') || 'Logout'}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 w-28 text-center rounded transition bg-red-600 text-white hover:bg-red-700"
            >
              {t('header.login') || 'Login'}
            </Link>
          )} */}
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden text-2xl transition ${
            isScrolled ? 'text-black' : 'text-white'
          }`}
        >
          {isOpen ? '✖' : '☰'}
        </button>
      </div>

      {/* Mobile Dropdown */}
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

          {/* Mobile Auth Options */}
          {/* {isLoggedIn ? (
            <>
              <Link to="/profile" className="text-red-600 font-semibold">
                {t('header.profile') || 'Profile'}
              </Link>
              <button onClick={handleLogout} className="text-red-600 underline">
                {t('header.logout') || 'Logout'}
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded text-center"
            >
              {t('header.login') || 'Login'}
            </Link>
          )} */}
        </div>
      )}
    </header>
  );
};

export default Header;
