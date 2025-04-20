import React from 'react';

const ServiceCard = ({ image, title, desc, ctaText }) => {
  return (
    <div className="group relative bg-white p-4 rounded-lg shadow-lg">
      <img
        src={image}
        alt={title}
        className="w-48 h-32 object-contain mx-auto"
      />
      <div className="mt-4 text-center">
        <h3 className="text-xl font-semibold text-red-600">{title}</h3>
        <p className="text-gray-700 mt-2">{desc}</p>
      </div>
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-lg font-semibold transition-opacity">
        <span>{ctaText}</span>
      </div>
    </div>
  );
};

export default ServiceCard;
