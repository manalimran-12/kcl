import React from 'react';
import { motion } from 'framer-motion';
import { Users, UserCheck } from 'lucide-react';

const OurPeopleSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            OUR <span className="text-[#dc2626]">PEOPLE</span>
          </h2>
          <p className="text-xl text-gray-600 font-medium">
            We come together from around the world with a shared mission.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gray-50 rounded-xl p-8 border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="w-12 h-12 bg-[#dc2626]/10 rounded-lg flex items-center justify-center mb-6">
              <Users className="w-6 h-6 text-[#dc2626]" />
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">
              Our Pathologists, Medical Laboratory Technologists, Scientists, and Medical researchers are performing their professional duties in a modern and Highly Technological Working Environment.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gray-50 rounded-xl p-8 border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="w-12 h-12 bg-[#dc2626]/10 rounded-lg flex items-center justify-center mb-6">
              <UserCheck className="w-6 h-6 text-[#dc2626]" />
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">
              We are people first. People looking to science for the answers that will lead to better, healthier lives for everyone in our community.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OurPeopleSection;