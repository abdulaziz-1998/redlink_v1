import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaPhone, FaEnvelope, FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faGoogle } from '@fortawesome/free-brands-svg-icons';
// import { faInstagram } from '@fortawesome/free-brands-svg-icons';

const Contact = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar'; // Detect if Arabic is active

  return (
    <footer className="bg-gray-900 text-white py-12 px-6 text-center">
      <h2 className="text-3xl font-bold text-red-500">{t('contact.title')}</h2>
      <p className="text-gray-300 mt-4">{t('contact.description')}</p>

      {/* Contact Info Section */}
      <div className="mt-8 flex flex-col md:flex-row justify-center items-center space-y-6 md:space-y-0 md:space-x-12 text-lg">
        {/* WhatsApp Section */}
        <div className="flex flex-col items-center space-y-4">
          <a
            href="https://wa.me/96894944341"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-3 hover:text-red-400 transition"
          >
            <FaWhatsapp className="text-green-400 text-2xl" />
            {/* <span>+968 7996 9971</span> */}
            <span>+968 9494 4341</span>
          </a>

          <a
            href="https://wa.me/96879969971"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-3 hover:text-red-400 transition"
          >
            <FaWhatsapp className="text-green-400 text-2xl" />
            {/* <span>+968 7996 9971</span> */}
            <span>+968 7996 9971</span>
          </a>

          <a
            href="https://wa.me/96897390037"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-3 hover:text-red-400 transition"
          >
            <FaWhatsapp className="text-green-400 text-2xl" />
            {/* <span>+968 9739 0037</span> */}
            <span>+968 9739 0037</span>
          </a>
        </div>

        {/* Call Section */}
        <div className="flex flex-col items-center space-y-4">
          <a
            href="tel:+96894944341"
            className="flex items-center space-x-3 hover:text-red-400 transition"
          >
            <FaPhone className="text-red-500 text-2xl" />
            <span>+968 9494 4341</span>
          </a>

          <a
            href="tel:+96897390037"
            className="flex items-center space-x-3 hover:text-red-400 transition"
          >
            <FaPhone className="text-red-500 text-2xl" />
            <span>+968 9739 0037</span>
          </a>
        </div>

        {/* Email and Instagram Section */}
        <div className="flex flex-col items-center space-y-4">
          <a
            href="https://www.instagram.com/RedlinkOman"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-3 hover:text-red-400 transition"
          >
            <FontAwesomeIcon
              icon={faInstagram}
              style={{ color: '#c31313' }}
              fontSize="30px"
            />

            <span>@RedlinkOman</span>
          </a>
          <a
            href="mailto:linkred33@gmail.com"
            className="flex items-center space-x-3 hover:text-red-400 transition"
          >
            <FaEnvelope className="text-red-500 text-2xl" />
            <span>info@redlink.om</span>
          </a>

          <a
            href="https://maps.app.goo.gl/pfWf2uAAFPtGTicP8"
            className="flex items-center space-x-3 hover:text-red-400 transition"
          >
            {/* <FaEnvelope className="text-red-500 text-2xl" /> */}
            <FontAwesomeIcon
              icon={faGoogle}
              className="text-red-500 text-2xl"
            />
            <span>location</span>
          </a>
          {/* https://maps.app.goo.gl/pfWf2uAAFPtGTicP8 */}
        </div>
      </div>

      {/* Copyright Section with Proper RTL Handling */}
      <div
        className="mt-8 border-t border-gray-700 pt-6 text-gray-400 text-sm"
        dir={isArabic ? 'rtl' : 'ltr'} // Force correct text direction
      >
        {isArabic ? (
          <span>
            جميع الحقوق محفوظة &copy; {new Date().getFullYear()}{' '}
            <strong>عبدالعزيز الريامي</strong> | تم التطوير بواسطة{' '}
            <strong>الوصلة الحمراء</strong>.
          </span>
        ) : (
          <span>
            &copy; {new Date().getFullYear()}{' '}
            <strong>Abdulaziz Alriyami</strong> | Developed by{' '}
            <strong>Redlink</strong>. All Rights Reserved.
          </span>
        )}
      </div>
    </footer>
  );
};

export default Contact;

// AIzaSyBLOokE4pFZJ02d_FLzID3oWn4VzJWYMfM
