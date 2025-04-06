import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import HeroBg from '../assets/BG.jpeg'; // Replace with your image path

const Hero = () => {
  const { t } = useTranslation();
  const footerRef = useRef(null);

  // Function to scroll to the bottom smoothly
  const scrollToFooter = () => {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {/* Hero Section with Background Image */}
      <div
        className="h-screen flex flex-col items-center justify-center text-white text-center relative"
        style={{
          backgroundImage: `url(${HeroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Dark Overlay for Better Text Visibility */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        {/* Content */}
        <div className="relative z-10">
          <h1 className="text-5xl font-bold">{t('hero.h1')}</h1>
          <p className="text-xl mt-8">{t('hero.h2')}</p>
          <button
            onClick={scrollToFooter}
            className="mt-6 px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded transition-all duration-300"
          >
            {t('QButton.title')}
          </button>
        </div>
      </div>
    </>
  );
};

export default Hero;
