import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

const TestimonialsCarousel = () => {
  const [feedback, setFeedback] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:5055/api/feedback/all');
        setFeedback(res.data);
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
        {/* What Our Clients Say */}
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
              "{feedback[currentIndex].serviceType}"
            </p>
            {/* Star Rating Display */}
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

          {/* Controls */}
          <div className="flex justify-between mt-6">
            <button
              onClick={prevSlide}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
            >
              {/* ← Prev */}
              {t('Testimonials.Prev')}
            </button>
            <button
              onClick={nextSlide}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
            >
              {t('Testimonials.Next')}
              {/* Next → */}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestimonialsCarousel;
