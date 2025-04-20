// import React from 'react';
// import { useTranslation } from 'react-i18next';
// import HeroBg from '../assets/bg1.webp'; // Replace with your image path
// import Img1 from '../assets/workflow/4.png'; // Replace with your image path

// const ClientWorkflowAr = () => {
//   const { t } = useTranslation();

//   const steps = [
//     { title: t('workflow.step1'), image: Img1 },
//     { title: t('workflow.step2'), icon: '💡' },
//     { title: t('workflow.step3'), icon: '📑' },
//     { title: t('workflow.step4'), icon: '✍️' },
//     { title: t('workflow.step5'), icon: '🏗️' },
//     { title: t('workflow.step6'), icon: '🚚' },
//     { title: t('workflow.step7'), icon: '✅' },
//     { title: t('workflow.step8'), icon: '🔧' },
//   ];

//   return (
//     <div
//       className="py-12 px-4 bg-gray-100 text-center rtl"
//       style={{
//         backgroundImage: `url(${HeroBg})`,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         backgroundRepeat: 'no-repeat',
//       }}
//     >
//       <h2 className="text-3xl font-bold text-gray-900 mb-8">
//         {t('workflow.title')}
//       </h2>

//       {/* Step-by-Step Workflow (One Column) */}
//       <div className="relative flex flex-col items-center space-y-10">
//         {steps.map((step, index) => (
//           <div key={index} className="relative flex flex-col items-center">
//             {/* Step Icon */}
//             <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center bg-white border-4 border-red-500 rounded-full shadow-lg text-3xl">
//               {step.image}
//             </div>

//             {/* Step Title */}
//             <p className="mt-3 text-lg font-semibold text-gray-800 w-64 text-center">
//               {step.title}
//             </p>

//             {/* Connector Line (Only Show If It's NOT the Last Step) */}
//             {index !== steps.length - 1 && (
//               <div className="w-1 h-12 md:h-16 bg-red-500 absolute top-full"></div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ClientWorkflowAr;
import React from 'react';
import { useTranslation } from 'react-i18next';
import HeroBg from '../assets/bg1.webp';
// import HeroBg from '../assets/bg100.jpeg';

import Img1 from '../assets/workflow/4.png';
import Img2 from '../assets/workflow/3.png';
import Img3 from '../assets/workflow/2.png';
import Img4 from '../assets/workflow/1.png';
import Img5 from '../assets/workflow/8.png';
import Img6 from '../assets/workflow/7.png';
import Img7 from '../assets/workflow/6.png';
import Img8 from '../assets/workflow/5.png';

const ClientWorkflowAr = () => {
  const { t } = useTranslation();

  const steps = [
    { title: t('workflow.step1'), image: Img1 },
    { title: t('workflow.step2'), image: Img2 },
    { title: t('workflow.step3'), image: Img3 },
    { title: t('workflow.step4'), image: Img4 },
    { title: t('workflow.step5'), image: Img5 },
    { title: t('workflow.step6'), image: Img6 },
    { title: t('workflow.step7'), image: Img7 },
    { title: t('workflow.step8'), image: Img8 },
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

      <div className="relative flex flex-col items-center space-y-10">
        {steps.map((step, index) => (
          <div key={index} className="relative flex flex-col items-center">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-white border-4 border-red-500 rounded-full shadow-lg flex items-center justify-center overflow-hidden">
              <img
                src={step.image}
                alt={step.title}
                className="object-contain w-full h-full"
              />
            </div>

            <p className="mt-3 text-lg font-semibold text-gray-800 w-64 text-center">
              {step.title}
            </p>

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
