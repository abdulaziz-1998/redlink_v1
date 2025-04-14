import React from 'react';
import { useTranslation } from 'react-i18next';

// Import Images
import HeroImage from '../../assets/hikvision/hero.webp';
import Image1 from '../../assets/lighting/1.jpg';
import Image4 from '../../assets/lighting/4.jpg';
import Image5 from '../../assets/lighting/5.jpg';
import Image6 from '../../assets/lighting/6.jpg';
import Image7 from '../../assets/lighting/7.jpg';
import Image8 from '../../assets/lighting/8.jpg';
import Image9 from '../../assets/lighting/9.jpg';
import Image10 from '../../assets/lighting/10.jpg';
import Image11 from '../../assets/lighting/11.jpg';
import Image12 from '../../assets/lighting/12.jpg';

const Lighting = () => {
  const { t } = useTranslation();

  const services = [
    {
      title: t('lighting.services.0.title'),
      desc: t('lighting.services.0.desc'),
      image: Image12,
    },
    {
      title: t('lighting.services.1.title'),
      desc: t('lighting.services.1.desc'),
      image: Image1,
    },
    {
      title: t('lighting.services.2.title'),
      desc: t('lighting.services.2.desc'),
      image: Image5,
    },
    // {
    //   title: t('lighting.services.1.title'),
    //   desc: t('lighting.services.1.desc'),
    //   image: Image4,
    // },
    // {
    //   title: t('lighting.services.3.title'),
    //   desc: t('lighting.services.3.desc'),
    //   image: Image7,
    // },
    {
      title: t('lighting.services.3.title'),
      desc: t('lighting.services.3.desc'),
      image: Image8,
    },
    // {
    //   title: t('lighting.services.0.title'),
    //   desc: t('lighting.services.0.desc'),
    //   image: Image9,
    // },
    // {
    //   title: t('lighting.services.0.title'),
    //   desc: t('lighting.services.0.desc'),
    //   image: Image11,
    // },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative w-full h-[540px]">
        <img
          src={HeroImage}
          alt="lighting Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white text-center px-6">
          <h1 className="text-5xl font-bold">{t('lighting.title')}</h1>
          <p className="text-lg max-w-2xl pt-8">{t('lighting.desc')}</p>
        </div>
      </div>

      {/* Service Categories */}
      <div className="max-w-6xl mx-auto py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          {t('lighting.servicesTitle')}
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
                <span>{t('lighting.ctaButton')}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-red-600 py-10 text-center text-white">
        <h2 className="text-3xl font-bold">{t('lighting.ctaTitle')}</h2>
        <p className="text-lg mt-2">{t('lighting.ctaDesc')}</p>
        <button className="mt-4 bg-white text-red-600 px-6 py-3 font-semibold rounded-md hover:bg-gray-200">
          {t('lighting.ctaButton')}
        </button>
      </div>
    </div>
  );
};

export default Lighting;
