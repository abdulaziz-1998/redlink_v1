import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import API_ENDPOINTS from '../somewhere/dontlook';
const TestimonialsCarousel = () => {
  const [feedback, setFeedback] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const res = await axios.get(API_ENDPOINTS.feedback.all);
        const approved = res.data.filter((f) => f.approval === 'Approved');
        setFeedback(approved);
      } catch (err) {
        console.error('Error fetching testimonials:', err);
      }
    };

    fetchFeedback();
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === feedback.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? feedback.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="py-16 px-4 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        {t('Testimonials.title')}
      </h2>

      {feedback.length > 0 && (
        <div className="relative max-w-xl mx-auto">
          <div className="transition-opacity duration-500 ease-in-out bg-white p-6 rounded shadow text-gray-800 min-h-[200px]">
            <p className="font-semibold text-red-600">
              - {feedback[currentIndex].name}
            </p>
            <p className="italic text-lg mb-3">
              "{feedback[currentIndex].comment}"
            </p>
            <p className="italic text-lg mb-3">
              {feedback[currentIndex].serviceType}
            </p>
            <div className="flex justify-center mt-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`text-2xl ${
                    star <= feedback[currentIndex].rating
                      ? 'text-yellow-400'
                      : 'text-gray-300'
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-between mt-6">
            <button
              onClick={prevSlide}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
            >
              {t('Testimonials.Prev')}
            </button>
            <button
              onClick={nextSlide}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
            >
              {t('Testimonials.Next')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestimonialsCarousel;
