import React from 'react';
import { motion } from 'framer-motion';
import { Microscope } from 'lucide-react';

const GlobalDrugDevelopmentSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
             className="order-2 lg:order-1 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
               <img 
                 src="https://images.unsplash.com/photo-1701848055770-effbdb148e15" 
                 alt="Global Drug Development" 
                 className="w-full h-[500px] object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-tr from-[#dc2626]/20 to-transparent"></div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block">
              <div className="flex items-center gap-4">
                <div className="bg-red-50 p-3 rounded-lg">
                  <Microscope className="w-8 h-8 text-[#dc2626]" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Clinical Research</p>
                  <p className="text-sm text-gray-600">Leading the way</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              GLOBAL DRUG <span className="text-[#dc2626]">DEVELOPMENT</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              We generate more safety and efficacy data to support drug approvals than any other company.
            </p>
            
            <p className="text-lg text-gray-600 leading-relaxed bg-gray-50 p-6 rounded-lg border-l-4 border-[#dc2626]">
              We help patients of all backgrounds find and participate in trials that can improve their health—broadening access to information, choices, and advancements in science to our global population.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default GlobalDrugDevelopmentSection;