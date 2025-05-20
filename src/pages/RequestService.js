import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import API_ENDPOINTS from '../somewhere/dontlook';

const RequestService = () => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: '',
    service: '',
    phone: '',
    comment: '',
    rating: 0, // ⭐ new field for stars
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: formData.name,
      phone: formData.phone,
      serviceType: formData.service,
      comment: formData.comment,
      rating: formData.rating, // ⭐ now included
    };

    try {
      await axios.post(API_ENDPOINTS.services.add, payload);
      alert('Thank you for your feedback!');
      navigate('/');
    } catch (err) {
      console.error('Submission failed:', err);
      alert('Failed to send feedback. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-8 w-full max-w-md mt-40"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          {/* Feedback Form */}
          {t('RequestService.title')}
        </h2>

        <label className="block mb-4">
          <span className="text-gray-700">
            {t('RequestService.name')}
            {/* Name */}
          </span>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-red-500 focus:border-red-500"
            required
          />
        </label>

        <label className="block mb-4">
          <span className="text-gray-700">
            {t('RequestService.serviceType')}
          </span>
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-red-500 focus:border-red-500"
            required
          >
            <option value="">{t('RequestService.subServiceType')}</option>

            <option value={t('RequestService.services.1.title')}>
              {t('RequestService.services.1.title')}
            </option>

            <option value={t('RequestService.services.0.title')}>
              {t('RequestService.services.0.title')}
            </option>
          </select>
        </label>

        <label className="block mb-4">
          <span className="text-gray-700">{t('RequestService.phone')}</span>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-red-500 focus:border-red-500"
          />
        </label>

        <label className="block mb-4">
          <span className="text-gray-700">{t('RequestService.problem')}</span>
          <textarea
            name="problem"
            value={formData.problem}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 h-24 resize-none focus:outline-none focus:ring-red-500 focus:border-red-500"
          ></textarea>
        </label>

        <label className="block mb-4">
          <span className="text-gray-700">{t('RequestService.location')}</span>
          <textarea
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 h-24 resize-none focus:outline-none focus:ring-red-500 focus:border-red-500"
          ></textarea>
        </label>

        {/* <label className="block mb-4">
          <span className="text-gray-700">{t('feedback.rating')}</span>
          <div className="flex mt-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setFormData({ ...formData, rating: star })}
                className="text-2xl focus:outline-none"
              >
                <span
                  className={
                    star <= formData.rating
                      ? 'text-yellow-400'
                      : 'text-gray-300'
                  }
                >
                  ★
                </span>
              </button>
            ))}
          </div>
        </label> */}

        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-md transition"
        >
          {t('RequestService.submit')}
          {/* Submit Feedback */}
        </button>
      </form>
    </div>
  );
};

export default RequestService;
