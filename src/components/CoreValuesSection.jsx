import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Lightbulb, Zap, CheckCircle } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: "MISSION DRIVEN",
    description: "We are united by our purpose to improve health and save lives through accurate diagnostics. Every test we perform is a step towards better patient outcomes and a healthier community."
  },
  {
    icon: Users,
    title: "CUSTOMER CENTERED",
    description: "We place our patients and healthcare partners at the heart of everything we do. We listen, care, and deliver services with empathy, respect, and unwavering dedication to their well-being."
  },
  {
    icon: Lightbulb,
    title: "INNOVATIVE",
    description: "We relentlessly pursue scientific advancement. By embracing cutting-edge technologies and new methodologies, we constantly elevate the standard of diagnostic care."
  },
  {
    icon: Zap,
    title: "AGILE",
    description: "In a rapidly changing healthcare landscape, we remain flexible and responsive. We adapt quickly to new challenges to ensure continuous, high-quality service delivery."
  },
  {
    icon: CheckCircle,
    title: "OPERATIONALLY EXCELLENT",
    description: "We strive for perfection in our processes. Through rigorous quality control and efficient workflows, we ensure precision, reliability, and speed in every result we deliver."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

const CoreValuesSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-red-50 rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gray-100 rounded-full blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            OUR <span className="text-[#dc2626]">CORE VALUES</span>
          </h2>
          <h3 className="text-xl md:text-2xl font-semibold text-gray-700 mb-6">
            SERVE AS THE FOUNDATION OF OUR CULTURE.
          </h3>
          <p className="text-gray-600 leading-relaxed text-lg">
            These values guide our decisions, shape our interactions, and define our commitment to excellence in healthcare diagnostics. They are the principles that empower us to serve our community with integrity and purpose.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.03, y: -5 }}
              className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-red-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#dc2626] transition-colors duration-300">
                <value.icon className="w-7 h-7 text-[#dc2626] group-hover:text-white transition-colors duration-300" />
              </div>
              
              <h4 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#dc2626] transition-colors duration-300">
                {value.title}
              </h4>
              
              <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CoreValuesSection;