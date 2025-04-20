import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import HeroImage from './../assets/hikvision/R.jpeg';
import CCTVImage from './../assets/hikvision/bCAM.webp';
import NVRImage from './../assets/hikvision/nvr.jpg';
import Image4 from './../assets/hikvision/indoorc.jpg';

import CategorySelector from './../components/CategorySelector';
import ServiceGrid from './../components/ServiceGrid';

const HikvisionServices = () => {
  const { t } = useTranslation();

  const allServices = [
    {
      category: t('hikvision.categories.0.title'),
      title: t('hikvision.services.0.title'),
      desc: t('hikvision.services.0.desc'),
      image: CCTVImage,
    },
    {
      category: t('hikvision.categories.0.title'),
      title: t('hikvision.services.1.title'),
      desc: t('hikvision.services.1.desc'),
      image: Image4,
    },
    {
      category: t('hikvision.categories.0.title'),
      title: t('hikvision.services.3.title'),
      desc: t('hikvision.services.3.desc'),
      image: NVRImage,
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
          <h1 className="text-5xl font-bold">{t('hikvision.title')}</h1>
          <p className="text-lg max-w-2xl pt-8">{t('hikvision.desc')}</p>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-6xl mx-auto py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          {t('hikvision.servicesTitle')}
        </h2>

        <CategorySelector
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        <ServiceGrid
          services={filteredServices}
          ctaText={t('hikvision.ctaButton')}
        />
      </div>

      {/* CTA */}
      <div className="bg-red-600 py-10 text-center text-white">
        <h2 className="text-3xl font-bold">{t('hikvision.ctaTitle')}</h2>
        <p className="text-lg mt-2">{t('hikvision.ctaDesc')}</p>
        <button className="mt-4 bg-white text-red-600 px-6 py-3 font-semibold rounded-md hover:bg-gray-200">
          {t('hikvision.ctaButton')}
        </button>
      </div>
    </div>
  );
};

export default HikvisionServices;
