import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import OurClients from './components/OurClients';
import OurPartners from './components/OurPartners';
import Contact from './components/Contact';
import Login from './components/Login';
import FeedBack from './components/FeedBack';
import TestimonialsCarousel from './components/Testimonials';
import ClientWorkflowEn from './components/ClientWorkflowEn';
import ClientWorkflowAr from './components/ClientWorkflowAr';

import Hikvision from './components/services/Hikvision';
import SoundSystems from './components/services/SoundSystems';
import BusinessSolutions from './components/services/BusinessSolutions';
import SmokeDetection from './components/services/SmokeDetection';
import SmartControl from './components/services/SmartControl';
import AccessPoints from './components/services/AccessPoints';
import AccessControl from './components/services/AccessControll';
import Lighting from './components/services/Lighting';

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
        <Route path="/hikvision" element={<Hikvision />} />
        <Route path="/sound-systems" element={<SoundSystems />} />
        <Route path="/business-solutions" element={<BusinessSolutions />} />
        <Route path="/smoke-detection" element={<SmokeDetection />} />
        <Route path="/smart-control" element={<SmartControl />} />
        <Route path="/access-points" element={<AccessPoints />} />
        <Route path="/access-control" element={<AccessControl />} />
        <Route path="/lighting" element={<Lighting />} />
        <Route path="/login" element={<Login />} />
        <Route path="/feedback" element={<FeedBack />} />
      </Routes>
    </Router>
  );
}

export default App;
