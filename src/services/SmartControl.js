import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

// Import Images
// import HeroImage from '../../assets/hikvision/hero.webp';
import HeroImage from './../assets/tis/en_banner08.jpg';
import Image1 from './../assets/tis/1.png';
import Image2 from './../assets/tis/2.png';
import Image3 from './../assets/tis/3.png';
import Image4 from './../assets/tis/4.png';
import Image5 from './../assets/tis/zigbee.jpg';
import Image6 from './../assets/tis/51Kwifi.jpg';
import CategorySelector from './../components/CategorySelector';
import ServiceGrid from './../components/ServiceGrid';
const SmartControl = () => {
  const { t } = useTranslation();

  const allServices = [
    {
      category: t('tis.categories.0.title'),

      title: t('tis.services.0.title'),
      desc: t('tis.services.0.desc'),
      image: Image2,
    },
    {
      category: t('tis.categories.0.title'),

      title: t('tis.services.1.title'),
      desc: t('tis.services.1.desc'),
      image: Image1,
    },
    {
      category: t('tis.categories.0.title'),

      title: t('tis.services.2.title'),
      desc: t('tis.services.2.desc'),
      image: Image3,
    },
    {
      category: t('tis.categories.0.title'),

      title: t('tis.services.3.title'),
      desc: t('tis.services.3.desc'),
      image: Image4,
    },
    {
      category: t('tis.categories.1.title'),

      title: t('tis.services.4.title'),
      desc: t('tis.services.4.desc'),
      image: Image5,
    },
    {
      category: t('tis.categories.2.title'),

      title: t('tis.services.4.title'),
      desc: t('tis.services.4.desc'),
      image: Image6,
    },
  ];

  const categories = [...new Set(allServices.map((s) => s.category))];
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);

  const filteredServices = allServices.filter(
    (s) => s.category === selectedCategory
  );

  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="relative w-full h-[540px]">
        <img
          src={HeroImage}
          alt="Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white text-center px-6">
          <h1 className="text-5xl font-bold">{t('tis.title')}</h1>
          <p className="text-lg max-w-2xl pt-8">{t('tis.desc')}</p>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-6xl mx-auto py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          {t('tis.servicesTitle')}
        </h2>

        <CategorySelector
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        <ServiceGrid services={filteredServices} ctaText={t('tis.ctaButton')} />
      </div>

      {/* CTA */}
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
