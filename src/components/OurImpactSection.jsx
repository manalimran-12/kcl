import React from 'react';
import { motion } from 'framer-motion';
import { Globe2, Sparkles } from 'lucide-react';

const OurImpactSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 border-l-4 border-[#dc2626] pl-6">
            OUR <span className="text-[#dc2626]">IMPACT</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group bg-white rounded-xl p-8 shadow-md border border-gray-100 hover:shadow-2xl hover:border-[#dc2626]/20 transition-all duration-300"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 group-hover:bg-[#dc2626] transition-colors duration-300">
                <Globe2 className="w-5 h-5 text-[#dc2626] group-hover:text-white transition-colors duration-300" />
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                We believe we have a responsibility to all humankind to provide accessible, accurate, and timely healthcare diagnostics.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group bg-white rounded-xl p-8 shadow-md border border-gray-100 hover:shadow-2xl hover:border-[#dc2626]/20 transition-all duration-300"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 group-hover:bg-[#dc2626] transition-colors duration-300">
                <Sparkles className="w-5 h-5 text-[#dc2626] group-hover:text-white transition-colors duration-300" />
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                For over 20 years, our discoveries and insights have shattered the norm and helped make real, meaningful differences for people around the world.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OurImpactSection;