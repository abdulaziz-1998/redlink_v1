import React from 'react';
import { useTranslation } from 'react-i18next';
import HeroBg from '../assets/bg1.webp'; // Replace with your image path

const ClientWorkflowAr = () => {
  const { t } = useTranslation();

  const steps = [
    { title: t('workflow.step1'), icon: '📋' },
    { title: t('workflow.step2'), icon: '💡' },
    { title: t('workflow.step3'), icon: '📑' },
    { title: t('workflow.step4'), icon: '✍️' },
    { title: t('workflow.step5'), icon: '🏗️' },
    { title: t('workflow.step6'), icon: '🚚' },
    { title: t('workflow.step7'), icon: '✅' },
    { title: t('workflow.step8'), icon: '🔧' },
  ];

  return (
    <div
      className="py-12 px-4 bg-gray-100 text-center rtl"
      style={{
        backgroundImage: `url(${HeroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        {t('workflow.title')}
      </h2>

      {/* Step-by-Step Workflow (One Column) */}
      <div className="relative flex flex-col items-center space-y-10">
        {steps.map((step, index) => (
          <div key={index} className="relative flex flex-col items-center">
            {/* Step Icon */}
            <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center bg-white border-4 border-red-500 rounded-full shadow-lg text-3xl">
              {step.icon}
            </div>

            {/* Step Title */}
            <p className="mt-3 text-lg font-semibold text-gray-800 w-64 text-center">
              {step.title}
            </p>

            {/* Connector Line (Only Show If It's NOT the Last Step) */}
            {index !== steps.length - 1 && (
              <div className="w-1 h-12 md:h-16 bg-red-500 absolute top-full"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientWorkflowAr;
