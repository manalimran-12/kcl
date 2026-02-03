import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollToSection = sectionId => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      setIsMobileMenuOpen(false);
    }
  };
  const navLinks = [{
    name: 'Home',
    id: 'home'
  }, {
    name: 'Services',
    id: 'services'
  }, {
    name: 'About',
    id: 'about'
  }, {
    name: 'Contact',
    id: 'contact'
  }];
  return <motion.nav initial={{
    y: -100
  }} animate={{
    y: 0
  }} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('home')}>
            <img src="https://horizons-cdn.hostinger.com/688a2c11-9884-4810-a333-35ce773f1ec4/add-a-heading-2-NVLjc.png" alt="Korangi City Laboratory Logo" className="h-12 w-auto" />
            <span className="text-xl font-bold text-[#dc2626]">Korangi City Lab</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => <button key={link.id} onClick={() => scrollToSection(link.id)} className="text-gray-700 hover:text-[#dc2626] font-medium transition-colors duration-200 relative group">
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#dc2626] group-hover:w-full transition-all duration-300"></span>
              </button>)}
            <button onClick={() => scrollToSection('contact')} className="bg-gradient-to-r from-[#dc2626] to-[#b91c1c] text-white px-6 py-2.5 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
              Book Test
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200">
            {isMobileMenuOpen ? <X className="h-6 w-6 text-gray-700" /> : <Menu className="h-6 w-6 text-gray-700" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && <motion.div initial={{
        opacity: 0,
        height: 0
      }} animate={{
        opacity: 1,
        height: 'auto'
      }} exit={{
        opacity: 0,
        height: 0
      }} className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-3">
              {navLinks.map(link => <button key={link.id} onClick={() => scrollToSection(link.id)} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg font-medium transition-colors duration-200">
                  {link.name}
                </button>)}
              <button onClick={() => scrollToSection('contact')} className="w-full bg-gradient-to-r from-[#dc2626] to-[#b91c1c] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
                Book Test
              </button>
            </div>
          </motion.div>}
      </AnimatePresence>
    </motion.nav>;
};
export default Navigation;