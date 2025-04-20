import React from 'react';
import { useTranslation } from 'react-i18next';

import client1 from '../assets/tis.png';
import client2 from '../assets/hik.png';
import client3 from '../assets/zkt.png';
import client4 from '../assets/tecnim.png';
import client5 from '../assets/axis.png';
import client6 from '../assets/R.png';
import client7 from '../assets/c.png';
import client8 from '../assets/bose1.png';
// import client8 from '../assets/bose1.png';
import client9 from '../assets/clients/9.jpg';
import client10 from '../assets/clients/10.jpg';
import client11 from '../assets/clients/11.jpg';
import client12 from '../assets/clients/12.jpg';
import client13 from '../assets/clients/13.jpg';
import client14 from '../assets/clients/14.jpg';
import client15 from '../assets/clients/15.jpg';

// import client8 from '../assets/clients/';

const OurPartners = () => {
  const { t } = useTranslation();

  const clients = [
    { name: 'Client 1', logo: client1 },
    { name: 'Client 2', logo: client2 },
    { name: 'Client 3', logo: client3 },
    { name: 'Client 4', logo: client4 },
    { name: 'Client 5', logo: client5 },
    { name: 'Client 6', logo: client6 },
    { name: 'Client 7', logo: client7 },
    { name: 'Client 8', logo: client8 },
  ];

  return (
    <div className="py-16 px-6 text-center">
      <h2 className="text-3xl font-bold text-gray-900">
        {t('partners.title')}
      </h2>

      {/* Clients Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 items-center">
        {clients.map((client, index) => (
          <div key={index} className="flex justify-center">
            <img
              src={client.logo}
              alt={client.name}
              className="w-36 h-36 object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurPartners;
