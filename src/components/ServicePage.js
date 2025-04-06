import React from 'react';
import { useParams } from 'react-router-dom';

const ServicePage = () => {
  const { serviceName } = useParams();

  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold">{serviceName}</h2>
      <p className="mt-4">Details about {serviceName} will go here.</p>
    </div>
  );
};

export default ServicePage;
