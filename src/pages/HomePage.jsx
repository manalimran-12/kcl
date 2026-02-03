import React from 'react';
import { Helmet } from 'react-helmet';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import OurPeopleSection from '@/components/OurPeopleSection';
import OurImpactSection from '@/components/OurImpactSection';
import OurApproachSection from '@/components/OurApproachSection';
import WorldClassDiagnosticsSection from '@/components/WorldClassDiagnosticsSection';
import GlobalDrugDevelopmentSection from '@/components/GlobalDrugDevelopmentSection';
import InternshipDiscountSection from '@/components/InternshipDiscountSection';
import CoreValuesSection from '@/components/CoreValuesSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Korangi City Laboratory - Professional Healthcare Services in Karachi</title>
        <meta 
          name="description" 
          content="Korangi City Laboratory offers world-class diagnostic services including blood tests, COVID-19 testing, pathology, radiology, ultrasound, and health checkups in Karachi, Pakistan. 20+ years of excellence." 
        />
      </Helmet>
      
      <div className="min-h-screen bg-white w-full overflow-x-hidden max-w-[100vw]">
        <Navigation />
        <div className="relative w-full overflow-hidden">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          
          {/* Other sections remain in their relative order */}
          <OurPeopleSection />
          <OurImpactSection />
          <OurApproachSection />
          <WorldClassDiagnosticsSection />
          <GlobalDrugDevelopmentSection />
          <InternshipDiscountSection />
          <CoreValuesSection />
          
          <ContactSection />
          <Footer />
        </div>
      </div>
    </>
  );
};

export default HomePage;