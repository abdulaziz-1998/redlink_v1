import React from 'react';
import { useTranslation } from 'react-i18next';

const Testimonials = () => {
  const { t } = useTranslation();
  const description = t('about.description');

  return (
    <div className="py-16 px-6 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        {t('about.title')}
      </h2>

      {/* Centered Card */}
      <div className="flex justify-center">
        <div className="bg-white shadow-lg rounded-lg p-6 border border-gray-200 max-w-2xl text-lg text-gray-700">
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
