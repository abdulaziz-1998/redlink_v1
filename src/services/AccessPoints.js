import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

// Import Images
import HeroImage from './../assets/hikvision/hero.webp';
import Image1 from './../assets/s33266.webp';
import Image2 from './../assets/s366.png';
import Image7 from './../assets/s33.jpg';

import Image3 from './../assets/network switches/Hik18P.webp';
import Image4 from './../assets/network switches/cisco24P.jpg';
import Image5 from './../assets/network switches/dlink18P.png';
import Image6 from './../assets/network switches/tplink24P.jpg';
import CategorySelector from './../components/CategorySelector';
import ServiceGrid from './../components/ServiceGrid';

const accessPoints = () => {
  const { t } = useTranslation();

  const allServices = [
    {
      category: t('accessPoints.categories.0.title'),
      title: t('accessPoints.services.0.title'),
      desc: t('accessPoints.services.0.desc'),
      image: Image1,
    },
    {
      category: t('accessPoints.categories.0.title'),
      title: t('accessPoints.services.1.title'),
      desc: t('accessPoints.services.1.desc'),
      image: Image2,
    },
    {
      category: t('accessPoints.categories.0.title'),
      title: t('accessPoints.services.2.title'),
      desc: t('accessPoints.services.2.desc'),
      image: Image7,
    },

    {
      category: t('accessPoints.categories.1.title'),
      title: t('accessPoints.services.3.title'),
      desc: t('accessPoints.services.3.desc'),
      image: Image3,
    },

    {
      category: t('accessPoints.categories.1.title'),
      title: t('accessPoints.services.4.title'),
      desc: t('accessPoints.services.4.desc'),
      image: Image4,
    },
    {
      category: t('accessPoints.categories.1.title'),
      title: t('accessPoints.services.5.title'),
      desc: t('accessPoints.services.5.desc'),
      image: Image5,
    },
    {
      category: t('accessPoints.categories.1.title'),
      title: t('accessPoints.services.6.title'),
      desc: t('accessPoints.services.6.desc'),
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
          <h1 className="text-5xl font-bold">{t('accessPoints.title')}</h1>
          <p className="text-lg max-w-2xl pt-8">{t('accessPoints.desc')}</p>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-6xl mx-auto py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          {t('accessPoints.servicesTitle')}
        </h2>

        <CategorySelector
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        <ServiceGrid
          services={filteredServices}
          ctaText={t('accessPoints.ctaButton')}
        />
      </div>

      {/* CTA */}
      <div className="bg-red-600 py-10 text-center text-white">
        <h2 className="text-3xl font-bold">{t('accessPoints.ctaTitle')}</h2>
        <p className="text-lg mt-2">{t('accessPoints.ctaDesc')}</p>
        <button className="mt-4 bg-white text-red-600 px-6 py-3 font-semibold rounded-md hover:bg-gray-200">
          {t('accessPoints.ctaButton')}
        </button>
      </div>
    </div>
  );
};

export default accessPoints;

// const AccessPoints = () => {
//   const { t } = useTranslation();

//   const services = [
//     {
//       title: t('accessPoints.services.2.title'),
//       desc: t('accessPoints.services.2.desc'),
//       image: Image1,
//     },
//     {
//       title: t('accessPoints.services.1.title'),
//       desc: t('accessPoints.services.1.desc'),
//       image: Image2,
//     },
//     {
//       title: t('accessPoints.services.0.title'),
//       desc: t('accessPoints.services.0.desc'),
//       image: Image3,
//     },
//   ];

//   return (
//     <div className="bg-white">
//       {/* Hero Section */}
//       <div className="relative w-full h-[540px]">
//         <img
//           src={HeroImage}
//           alt="accessPoints Hero"
//           className="w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white text-center px-6">
//           <h1 className="text-5xl font-bold">{t('accessPoints.title')}</h1>
//           <p className="text-lg max-w-2xl pt-8">{t('accessPoints.desc')}</p>
//         </div>
//       </div>

//       {/* Service Categories */}
//       <div className="max-w-6xl mx-auto py-16">
//         <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
//           {t('accessPoints.servicesTitle')}
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {services.map((service, index) => (
//             <div
//               key={index}
//               className="group relative bg-white-100 p-4 rounded-lg shadow-lg"
//             >
//               <img
//                 src={service.image}
//                 alt={service.title}
//                 className="w-48 h-32 object-contain mx-auto"
//               />

//               <div className="mt-4 text-center">
//                 <h3 className="text-xl font-semibold text-red-600">
//                   {service.title}
//                 </h3>
//                 <p className="text-gray-700 mt-2">{service.desc}</p>
//               </div>
//               <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-lg font-semibold transition-opacity">
//                 <span>{t('accessPoints.ctaButton')}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Call to Action */}
//       <div className="bg-red-600 py-10 text-center text-white">
//         <h2 className="text-3xl font-bold">{t('accessPoints.ctaTitle')}</h2>
//         <p className="text-lg mt-2">{t('accessPoints.ctaDesc')}</p>
//         <button className="mt-4 bg-white text-red-600 px-6 py-3 font-semibold rounded-md hover:bg-gray-200">
//           {t('accessPoints.ctaButton')}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default AccessPoints;
