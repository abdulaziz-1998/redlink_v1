import React from 'react';
import { useTranslation } from 'react-i18next';

// Import Images
// import HeroImage from '../../assets/hikvision/hero.webp';
import HeroImage from '../../assets/tis/en_banner08.jpg';
import Image1 from '../../assets/tis/1.png';
import Image2 from '../../assets/tis/2.png';
import Image3 from '../../assets/tis/3.png';
import Image4 from '../../assets/tis/4.png';

const SmartControl = () => {
  const { t } = useTranslation();

  const services = [
    {
      title: t('tis.services.0.title'),
      desc: t('tis.services.0.desc'),
      image: Image2,
    },
    {
      title: t('tis.services.1.title'),
      desc: t('tis.services.1.desc'),
      image: Image1,
    },
    {
      title: t('tis.services.2.title'),
      desc: t('tis.services.2.desc'),
      image: Image3,
    },
    {
      title: t('tis.services.3.title'),
      desc: t('tis.services.3.desc'),
      image: Image4,
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative w-full h-[540px]">
        <img
          src={HeroImage}
          alt="tis Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white text-center px-6">
          <h1 className="text-5xl font-bold">{t('tis.title')}</h1>
          <p className="text-lg max-w-2xl pt-8">{t('tis.desc')}</p>
        </div>
      </div>

      {/* Service Categories */}
      <div className="max-w-6xl mx-auto py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          {t('tis.servicesTitle')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white-100 p-4 rounded-lg shadow-lg"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-48 h-32 object-contain mx-auto"
              />

              <div className="mt-4 text-center">
                <h3 className="text-xl font-semibold text-red-600">
                  {service.title}
                </h3>
                <p className="text-gray-700 mt-2">{service.desc}</p>
              </div>
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-lg font-semibold transition-opacity">
                <span>{t('tis.ctaButton')}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-red-600 py-10 text-center text-white">
        <h2 className="text-3xl font-bold">{t('tis.ctaTitle')}</h2>
        <p className="text-lg mt-2">{t('tis.ctaDesc')}</p>
        <button className="mt-4 bg-white text-red-600 px-6 py-3 font-semibold rounded-md hover:bg-gray-200">
          {t('tis.ctaButton')}
        </button>
      </div>
    </div>
  );
};

export default SmartControl;
