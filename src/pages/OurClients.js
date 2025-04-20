import React from 'react';
import { useTranslation } from 'react-i18next';

import client1 from '../assets/clients/1.jpg';
import client2 from '../assets/clients/2.jpg';
import client3 from '../assets/clients/3.jpg';
import client4 from '../assets/clients/4.jpg';
import client5 from '../assets/clients/5.png';
import client6 from '../assets/clients/6.png';
import client7 from '../assets/clients/7.jpg';
import client8 from '../assets/clients/8.png';
// import client8 from '../assets/clients/';
import client9 from '../assets/clients/9.jpg';
import client10 from '../assets/clients/10.jpg';
import client11 from '../assets/clients/11.jpg';
import client12 from '../assets/clients/12.jpg';
import client13 from '../assets/clients/13.jpg';
import client14 from '../assets/clients/14.jpg';
import client15 from '../assets/clients/15.jpg';

const OurClients = () => {
  const { t } = useTranslation();

  const clients = [
    { name: 'Client 1', logo: client1 },
    { name: 'Client 2', logo: client2 },
    { name: 'Client 3', logo: client3 },
    { name: 'Client 4', logo: client4 },
    { name: 'Client 4', logo: client5 },
    { name: 'Client 4', logo: client6 },
    { name: 'Client 4', logo: client7 },
    { name: 'Client 4', logo: client8 },
    { name: 'Client 9', logo: client9 },
    { name: 'Client 10', logo: client10 },
    { name: 'Client 11', logo: client11 },
    { name: 'Client 12', logo: client12 },
    { name: 'Client 13', logo: client13 },
    { name: 'Client 14', logo: client14 },
    { name: 'Client 15', logo: client15 },
  ];

  return (
    <div className="py-16 px-6 text-center">
      <h2 className="text-3xl font-bold text-gray-900">{t('clients.title')}</h2>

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

export default OurClients;
