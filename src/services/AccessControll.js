import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

// Import Images
import HeroImage from './../assets/hikvision/hero.webp';
import Image2 from './../assets/IntercomScreen.png';
import Image1 from './../assets/sbell.png';
import Image3 from './../assets/hikvision/indoor_screen.png';
import Image4 from './../assets/hikvision/KIT2.jpg';
import Image5 from './../assets/hikvision/f322.jpg';
import Image6 from './../assets/hikvision/i3.png';
import Image7 from './../assets/hikvision/K24.png';

import Image8 from './../assets/pbx/bs-101.jpg';
import Image9 from './../assets/pbx/pabx exchanger.jpg';
import Image10 from './../assets/pbx/walltel.jpg';

import Image11 from './../assets/attendance/68.jpg';
import Image12 from './../assets/attendance/DS-K1T.png';
import Image13 from './../assets/attendance/F18.png';
import Image14 from './../assets/attendance/Img_2.jpg';
import Image16 from './../assets/attendance/hikat31.webp';
import Image15 from './../assets/attendance/k14.png';

import CategorySelector from './../components/CategorySelector';
import ServiceGrid from './../components/ServiceGrid';

const AccessControl = () => {
  const { t } = useTranslation();

  const allServices = [
    {
      // category: 'Intercom IP',
      category: t('accessControl.categories.0.title'),
      title: t('accessControl.services.0.title'),
      desc: t('accessControl.services.0.desc'),
      image: Image1,
    },
    {
      // category: 'Intercom IP',
      category: t('accessControl.categories.0.title'),
      title: t('accessControl.services.0.title'),
      desc: t('accessControl.services.0.desc'),
      image: Image4,
    },
    {
      // category: 'Intercom IP',
      category: t('accessControl.categories.0.title'),

      title: t('accessControl.services.1.title'),
      desc: t('accessControl.services.1.desc'),
      image: Image2,
    },
    {
      // category: 'Intercom IP',
      category: t('accessControl.categories.0.title'),

      title: t('accessControl.services.2.title'),
      desc: t('accessControl.services.2.desc'),
      image: Image3,
    },
    {
      // category: 'Intercom Analog',
      category: t('accessControl.categories.1.title'),

      title: t('accessControl.services.3.title'),
      desc: t('accessControl.services.3.desc'),
      image: Image5,
    },
    {
      // category: 'Intercom Analog',
      category: t('accessControl.categories.1.title'),

      title: t('accessControl.services.4.title'),
      desc: t('accessControl.services.4.desc'),
      image: Image7,
    },

    {
      // category: 'Smart DoorLock',
      category: t('accessControl.categories.2.title'),

      title: t('accessControl.services.4.title'),
      desc: t('accessControl.services.4.desc'),
      image: Image7,
    },

    {
      // category: 'Normal DoorLock',
      category: t('accessControl.categories.3.title'),

      title: t('accessControl.services.4.title'),
      desc: t('accessControl.services.4.desc'),
      image: Image11,
    },

    {
      // category: 'Attendance',
      category: t('accessControl.categories.4.title'),

      title: t('accessControl.services.7.title'),
      desc: t('accessControl.services.7.desc'),
      image: Image13,
    },
    {
      // category: 'Attendance',
      category: t('accessControl.categories.4.title'),
      title: t('accessControl.services.7.title'),
      desc: t('accessControl.services.7.desc'),
      image: Image15,
    },
    {
      // category: 'Attendance',
      category: t('accessControl.categories.4.title'),

      title: t('accessControl.services.8.title'),
      desc: t('accessControl.services.8.desc'),
      image: Image16,
    },
    {
      category: t('accessControl.categories.5.title'),

      // category: 'PABX System',
      title: t('accessControl.services.5.title'),
      desc: t('accessControl.services.5.desc'),
      image: Image8,
    },
    {
      // category: 'PABX System',
      category: t('accessControl.categories.5.title'),
      title: t('accessControl.services.6.title'),
      desc: t('accessControl.services.6.desc'),
      image: Image10,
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
          <h1 className="text-5xl font-bold">{t('accessControl.title')}</h1>
          <p className="text-lg max-w-2xl pt-8">{t('accessControl.desc')}</p>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-6xl mx-auto py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          {t('accessControl.servicesTitle')}
        </h2>

        <CategorySelector
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        <ServiceGrid
          services={filteredServices}
          ctaText={t('accessControl.ctaButton')}
        />
      </div>

      {/* Sticky CTA */}
      <div className="bg-red-600 py-10 text-center text-white">
        <h2 className="text-3xl font-bold">{t('accessControl.ctaTitle')}</h2>
        <p className="text-lg mt-2">{t('accessControl.ctaDesc')}</p>
        <button className="mt-4 bg-white text-red-600 px-6 py-3 font-semibold rounded-md hover:bg-gray-200">
          {t('accessControl.ctaButton')}
        </button>
      </div>
    </div>
  );
};

export default AccessControl;
