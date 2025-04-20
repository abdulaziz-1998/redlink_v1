import React from 'react';
import ServiceCard from './ServiceCard';

const ServiceGrid = ({ services, ctaText }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((s, idx) => (
        <ServiceCard
          key={idx}
          image={s.image}
          title={s.title}
          desc={s.desc}
          ctaText={ctaText}
        />
      ))}
    </div>
  );
};

export default ServiceGrid;
