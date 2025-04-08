import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
// import light from '../assets/light.png';
// import speaker from '../assets/speaker.png';
import finger from '../assets/finger.png';
import tis from '../assets/tis.png';
import siren from '../assets/siren.png';
import network from '../assets/icon1.png';
import light from '../assets/icon2.png';
import intercom from '../assets/icon3.png';
import sheild from '../assets/icon4.png';
import speaker from '../assets/icon5.png';
import cctv from '../assets/icon6.png';
import phoneHouse from '../assets/icon7.png';

const Services = () => {
  const { t } = useTranslation();

  // List of services with predefined paths
  const services = [
    { name: t('services.list.0'), path: '/access-points', img: network },
    { name: t('services.list.1'), path: '/hikvision', img: cctv },
    { name: t('services.list.2'), path: '/sound-systems', img: speaker },
    { name: t('services.list.3'), path: '/business-solutions', img: sheild },
    { name: t('services.list.4'), path: '/smoke-detection', img: phoneHouse },
    { name: t('services.list.5'), path: '/smart-lighting', img: light },
    { name: t('services.list.6'), path: '/smart-lighting', img: intercom }, // ✅ Service with an image
  ];

  return (
    <div className="py-16 px-6 text-center">
      <h2 className="text-3xl font-bold text-gray-900">
        {t('services.title')}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {services.map((service, index) => (
          <Link
            key={index}
            to={service.path}
            className="p-6 bg-white shadow rounded block hover:bg-gray-100 flex items-center justify-center"
          >
            {/* Service Name */}
            <h3 className="text-xl font-semibold">{service.name}</h3>

            {/* ✅ Conditionally Render Image (Aligned to Right) */}
            {service.img && (
              <img
                src={service.img}
                alt={service.name}
                className="w-16 h-16 object-contain ml-4"
              />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Services;
