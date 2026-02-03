import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const InternshipDiscountSection = () => {
  const {
    toast
  } = useToast();
  
  const handleApply = () => {
    toast({
      title: "Applications Opening Soon!",
      description: "Keep an eye on our careers page for the next intake.",
      duration: 4000
    });
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{
            opacity: 0,
            y: 30
          }} 
          whileInView={{
            opacity: 1,
            y: 0
          }} 
          viewport={{
            once: true
          }} 
          transition={{
            duration: 0.7
          }} 
          className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative h-64 lg:h-auto">
              <img 
                src="https://horizons-cdn.hostinger.com/688a2c11-9884-4810-a333-35ce773f1ec4/919022a75eabad3d4206b20641dd771b.jpg" 
                alt="Students internship team" 
                className="absolute inset-0 w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-[#dc2626]/20 mix-blend-multiply"></div>
            </div>
            
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6">
                <GraduationCap className="w-8 h-8 text-[#dc2626]" />
              </div>
              
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Student <span className="text-[#dc2626]">Internship Program</span>
              </h2>
              
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                We offer special discounts and opportunities for internship students. Join our program to gain hands-on experience in a world-class diagnostic environment and jumpstart your career in healthcare sciences.
              </p>
              
              <button onClick={handleApply} className="w-fit bg-[#dc2626] text-white px-8 py-3 rounded-lg font-bold shadow-lg hover:shadow-xl hover:bg-[#b91c1c] transition-all duration-300 flex items-center gap-2 group">
                Apply for Internship
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
export default InternshipDiscountSection;