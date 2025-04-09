// // import React from 'react';
// // import { useTranslation } from 'react-i18next';

// // const Testimonials = () => {
// //   const { t } = useTranslation();
// //   const description = t('about.description');

// //   return (
// //     <div className="py-16 px-6 bg-gray-100 text-center">
// //       <h2 className="text-3xl font-bold text-gray-900 mb-8">
// //         {t('about.title')}
// //       </h2>

// //       {/* Centered Card */}
// //       <div className="flex justify-center">
// //         <div className="bg-white shadow-lg rounded-lg p-6 border border-gray-200 max-w-2xl text-lg text-gray-700">
// //           <p>{description}</p>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Testimonials;
// import React, { useEffect, useState } from 'react';
// import { useTranslation } from 'react-i18next';
// import axios from "axios"
// const Testimonials = () => {
//   const { t } = useTranslation();
//   const [feedback, setFeedback] = useState([]);

//   // Fetch testimonials on mount
//   useEffect(() => {
//     const fetchFeedback = async () => {
//       try {
//         const res = await axios('http://127.0.0.1:5055/api/feedback/all');
//         // const data = await res.json();
//         setFeedback(res); // Assuming API returns array of { name, comment }
//       } catch (err) {
//         console.error('Failed to fetch testimonials:', err);
//       }
//     };

//     fetchFeedback();
//   }, []);

//   return (
//     <div className="py-16 px-6 bg-gray-100 text-center">
//       <h2 className="text-3xl font-bold text-gray-900 mb-8">
//         {t('testimonials.title', 'What Our Clients Say')}
//       </h2>

//       <div className="grid gap-6 max-w-4xl mx-auto">
//         {feedback.map((item, index) => (
//           <div
//             key={index}
//             className="bg-white shadow-lg rounded-lg p-6 border border-gray-200 text-gray-700"
//           >
//             <p className="text-lg italic mb-2">"{item.comment}"</p>
//             <p className="font-semibold text-red-600">- {item.name}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Testimonials;
// import React, { useEffect, useState } from 'react';
// import { useTranslation } from 'react-i18next';
// import axios from "axios";

// const Testimonials = () => {
//   const { t } = useTranslation();
//   const [feedback, setFeedback] = useState([]);

//   // Fetch testimonials on mount
//   useEffect(() => {
//     const fetchFeedback = async () => {
//       try {
//         const res = await axios('http://127.0.0.1:5055/api/feedback/all');
//         setFeedback(res.data); // ✅ Extract the actual array of feedback
//       } catch (err) {
//         console.error('Failed to fetch testimonials:', err);
//       }
//     };

//     fetchFeedback();
//   }, []);

//   return (
//     <div className="py-16 px-6 bg-gray-100 text-center">
//       <h2 className="text-3xl font-bold text-gray-900 mb-8">
//         {t('testimonials.title', 'What Our Clients Say')}
//       </h2>

//       <div className="grid gap-6 max-w-4xl mx-auto">
//         {feedback.map((item, index) => (
//           <div
//             key={index}
//             className="bg-white shadow-lg rounded-lg p-6 border border-gray-200 text-gray-700"
//           >
//             <p className="text-lg italic mb-2">"{item.comment}"</p>
//             <p className="font-semibold text-red-600">- {item.name}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Testimonials;
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// const TestimonialsCarousel = () => {
//   const [feedback, setFeedback] = useState([]);
//   const [currentIndex, setCurrentIndex] = useState(0);

//   useEffect(() => {
//     const fetchFeedback = async () => {
//       try {
//         const res = await axios.get('http://127.0.0.1:5055/api/feedback/all');
//         setFeedback(res.data);
//       } catch (err) {
//         console.error('Error fetching testimonials:', err);
//       }
//     };

//     fetchFeedback();
//   }, []);

//   const nextSlide = () => {
//     setCurrentIndex((prevIndex) =>
//       prevIndex === feedback.length - 1 ? 0 : prevIndex + 1
//     );
//   };

//   const prevSlide = () => {
//     setCurrentIndex((prevIndex) =>
//       prevIndex === 0 ? feedback.length - 1 : prevIndex - 1
//     );
//   };

//   return (
//     <div className="py-16 px-4 bg-gray-100 text-center">
//       <h2 className="text-3xl font-bold text-gray-900 mb-8">
//         What Our Clients Say
//       </h2>

//       {feedback.length > 0 && (
//         <div className="relative max-w-xl mx-auto">
//           <div className="transition-opacity duration-500 ease-in-out bg-white p-6 rounded shadow text-gray-800 min-h-[200px]">
//             <p className="italic text-lg mb-3">"{feedback[currentIndex].comment}"</p>
//             <p className="font-semibold text-red-600">- {feedback[currentIndex].name}</p>
//           </div>

//           {/* Controls */}
//           <div className="flex justify-between mt-6">
//             <button
//               onClick={prevSlide}
//               className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
//             >
//               ← Prev
//             </button>
//             <button
//               onClick={nextSlide}
//               className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
//             >
//               Next →
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TestimonialsCarousel;


import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import axios from 'axios';

const TestimonialsCarousel = () => {
  const [feedback, setFeedback] = useState([]);

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:5055/api/feedback/all');
        setFeedback(res.data); // Must be .data if using axios
      } catch (err) {
        console.error('Error fetching feedback:', err);
      }
    };

    fetchFeedback();
  }, []);

  return (
    <div className="container py-16 px-4">
      <h2 className="text-center text-3xl font-bold mb-8">What Our Clients Say</h2>

      <div id="carouselExampleFade" className="carousel slide carousel-fade" data-bs-ride="carousel">
        <div className="carousel-inner">
          {feedback.map((item, index) => (
            <div className={`carousel-item ${index === 0 ? 'active' : ''}`} key={index}>
              <div className="d-block w-100 bg-white p-5 shadow rounded text-center">
                <p className="text-lg text-gray-800 mb-3">"{item.comment}"</p>
                <h5 className="text-red-600 font-semibold">- {item.name}</h5>
              </div>
            </div>
          ))}
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleFade"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleFade"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
};

export default TestimonialsCarousel;
