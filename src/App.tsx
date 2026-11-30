/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PlotToHomeJourney } from './components/PlotToHomeJourney';
import { PortfolioSection } from './components/PortfolioSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { AboutSection } from './components/AboutSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { SERVICES } from './data/siteData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0B1D3A]">
        <Preloader />
        <Navbar />
        <ScrollProgressBar />
        <main>
          <HeroSection />
          <ServicesSection onSelectServiceForInquiry={setSelectedService} />
          <PlotToHomeJourney />
          <PortfolioSection />
          <WhyChooseSection />
          <AboutSection />
          <ProcessSection />
          <ContactSection preselectedService={selectedService} />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
