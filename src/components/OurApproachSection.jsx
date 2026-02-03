import React from 'react';
import { motion } from 'framer-motion';
import { Network, GitMerge } from 'lucide-react';

const OurApproachSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            OUR INTEGRATED APPROACH MAKES US <span className="text-[#dc2626]">UNIQUE</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gray-50 rounded-2xl p-8 shadow-lg border border-gray-200"
            >
              <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center mb-6 mx-auto md:mx-0">
                <Network className="w-8 h-8 text-[#dc2626]" />
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                From test results that give healthcare providers insights on individual patient care, to the ability to recruit participants and provide insights at scale for Clinical Trials.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gray-50 rounded-2xl p-8 shadow-lg border border-gray-200"
            >
              <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center mb-6 mx-auto md:mx-0">
                <GitMerge className="w-8 h-8 text-[#dc2626]" />
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                We help connect the dots between diagnostics and drug development, creating a seamless ecosystem for healthcare advancement.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurApproachSection;