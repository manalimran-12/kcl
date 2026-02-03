import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const WorldClassDiagnosticsSection = () => {
  const { toast } = useToast();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="py-20 bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1607398027635-ef1b467144f5" 
          alt="World Class Diagnostics Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              WORLD-CLASS <span className="text-[#dc2626]">DIAGNOSTICS</span>
            </h2>
            <div className="w-20 h-1 bg-[#dc2626] mb-8"></div>
            
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              Our world-class diagnostic tests help enable and accelerate a patient's care and access to innovative treatments, medicines, and new technologies that can change outcomes and lives.
            </p>

            <button 
              onClick={() => scrollToSection('services')}
              className="bg-white text-gray-900 hover:bg-[#dc2626] hover:text-white px-8 py-4 rounded-lg font-bold transition-all duration-300 flex items-center gap-2 group"
            >
              View Diagnostic Tests
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </motion.div>
          
          {/* Image visual for larger screens */}
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="hidden lg:block relative"
          >
             <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
               <img 
                 src="https://images.unsplash.com/photo-1607398027635-ef1b467144f5" 
                 alt="Scientist working in lab" 
                 className="w-full h-[400px] object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#dc2626]/40 to-transparent"></div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WorldClassDiagnosticsSection;