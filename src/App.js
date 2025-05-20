import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './pages/Header';
import Hero from './pages/Hero';
import About from './pages/About';
import Services from './pages/Services';
import OurClients from './pages/OurClients';
import OurPartners from './pages/OurPartners';
import Contact from './pages/Contact';
import Login from './pages/Login';
import FeedBack from './pages/FeedBack';
import RequestService from './pages/RequestService';
import TestimonialsCarousel from './pages/Testimonials';
import ClientWorkflowEn from './pages/ClientWorkflowEn';
import ClientWorkflowAr from './pages/ClientWorkflowAr';
import Dashboard from './pages/Dashboard';

import Hikvision from './services/Hikvision';
import SoundSystems from './services/SoundSystems';
import BusinessSolutions from './services/BusinessSolutions';
import SmokeDetection from './services/SmokeDetection';
import SmartControl from './services/SmartControl';
import AccessPoints from './services/AccessPoints';
import AccessControl from './services/AccessControll';
import Lighting from './services/Lighting';
import { FaDollarSign } from 'react-icons/fa';

// Lighting;
function Home() {
  const { i18n } = useTranslation();
  const [isArabic, setIsArabic] = useState(i18n.language === 'ar');

  useEffect(() => {
    const handleLanguageChange = () => {
      setIsArabic(i18n.language === 'ar');
    };
    i18n.on('languageChanged', handleLanguageChange);
    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, [i18n]);

  console.log(isArabic); // ✅ Will now update on language change

  return (
    <>
      <Hero />
      <About />
      <TestimonialsCarousel />
      <Services />
      {isArabic ? <ClientWorkflowAr /> : <ClientWorkflowEn />}
      <OurClients />
      <OurPartners />
      <Contact />
    </>
  );
}

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cctv" element={<Hikvision />} />
        <Route path="/sound-systems" element={<SoundSystems />} />
        <Route path="/business-solutions" element={<BusinessSolutions />} />
        <Route path="/smoke-detection" element={<SmokeDetection />} />
        <Route path="/smart-control" element={<SmartControl />} />
        <Route path="/access-points" element={<AccessPoints />} />
        <Route path="/access-control" element={<AccessControl />} />
        <Route path="/lighting" element={<Lighting />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/feedback" element={<FeedBack />} />
        <Route path="/request-service" element={<RequestService />} />
      </Routes>
    </Router>
  );
}

export default App;
