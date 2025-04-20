import React, { useState } from 'react';

import { useTranslation } from 'react-i18next';

// Import Images
import HeroImage from './../assets/hikvision/hero.webp';
import Image1 from './../assets/kx1000.jpg';
import Image2 from './../assets/TSD-5135.png';
import Image3 from './../assets/TSS-5790B.png';
import Image4 from './../assets/TSP-5444.png';
import Image5 from './../assets/TSK-5710.png';
import Image6 from './../assets/gasPipe.jpg';
import Image7 from './../assets/gasSensor.jpeg';

import CategorySelector from './../components/CategorySelector';
import ServiceGrid from './../components/ServiceGrid';
// TSK-5710
// import AlarmImage from '../../assets/hikvision/alarm.jpg';

const HikvisionServices = () => {
  const { t } = useTranslation();

  const allServices = [
    {
      // category: 'Fire and Anti-theft System',
      category: t('alarm.categories.0.title'),
      title: t('alarm.services.0.title'),
      desc: t('alarm.services.0.desc'),
      image: Image1,
    },
    {
      // category: 'Fire and Anti-theft System',
      category: t('alarm.categories.0.title'),

      title: t('alarm.services.1.title'),
      desc: t('alarm.services.1.desc'),
      image: Image2,
    },
    {
      // category: 'Fire and Anti-theft System',
      category: t('alarm.categories.0.title'),

      title: t('alarm.services.2.title'),
      desc: t('alarm.services.2.desc'),
      image: Image3,
    },
    {
      // category: 'Fire and Anti-theft System',
      category: t('alarm.categories.0.title'),

      title: t('alarm.services.3.title'),
      desc: t('alarm.services.3.desc'),
      image: Image4,
    },
    {
      // category: 'Fire and Anti-theft System',
      category: t('alarm.categories.0.title'),

      title: t('alarm.services.4.title'),
      desc: t('alarm.services.4.desc'),
      image: Image5,
    },

    {
      // category: 'Gas Detection System',
      category: t('alarm.categories.1.title'),

      title: t('alarm.services.5.title'),
      desc: t('alarm.services.5.desc'),
      image: Image7,
    },
    {
      // category: 'Gas Detection System',
      category: t('alarm.categories.1.title'),

      title: t('alarm.services.6.title'),
      desc: t('alarm.services.6.desc'),
      image: Image6,
    },
    // {
    //   title: t('alarm.services.4.title'),
    //   desc: t('alarm.services.4.desc'),
    //   image: AlarmImage,
    // },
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
          <h1 className="text-5xl font-bold">{t('alarm.title')}</h1>
          <p className="text-lg max-w-2xl pt-8">{t('alarm.desc')}</p>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-6xl mx-auto py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          {t('alarm.servicesTitle')}
        </h2>

        <CategorySelector
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        <ServiceGrid
          services={filteredServices}
          ctaText={t('alarm.ctaButton')}
        />
      </div>

      {/* CTA */}
      <div className="bg-red-600 py-10 text-center text-white">
        <h2 className="text-3xl font-bold">{t('alarm.ctaTitle')}</h2>
        <p className="text-lg mt-2">{t('alarm.ctaDesc')}</p>
        <button className="mt-4 bg-white text-red-600 px-6 py-3 font-semibold rounded-md hover:bg-gray-200">
          {t('alarm.ctaButton')}
        </button>
      </div>
    </div>
  );
};

export default HikvisionServices;
