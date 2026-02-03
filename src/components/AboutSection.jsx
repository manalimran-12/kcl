import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';
const AboutSection = () => {
  const highlights = ['State-of-the-art laboratory equipment', 'Highly qualified and experienced staff', 'Fast and accurate test results', 'Affordable and transparent pricing', 'Strict quality control measures', 'Patient-centered care approach'];
  return <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-[#dc2626]">Korangi City Laboratory</span>
            </h2>

            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              We are a reputable life sciences and healthcare company harnessing science for human good. 
              Every day, our mission is to improve health and improve lives. With the highest ethics and 
              integrity, we bring expertise and care to every endeavor.
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              For over 20 years, our discoveries and insights have shattered the norm and helped make real, 
              meaningful differences for people around the world. We give everything our all as everything 
              we do has the potential to change lives.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {highlights.map((highlight, index) => <motion.div key={index} initial={{
              opacity: 0,
              x: -20
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.4,
              delay: index * 0.1
            }} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#ef4444] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{highlight}</span>
                </motion.div>)}
            </div>

            {/* Image Gallery Grid for Mobile/Tablet Only */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8 lg:hidden">
              <motion.div initial={{
              opacity: 0,
              scale: 0.9
            }} whileInView={{
              opacity: 1,
              scale: 1
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.5,
              delay: 0.1
            }} className="overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
                <img src="https://horizons-cdn.hostinger.com/688a2c11-9884-4810-a333-35ce773f1ec4/iso-15189-medical-laboratory-aRmxH.webp" alt="Female lab technician carefully examining blood test samples" className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500" />
              </motion.div>
              
              <motion.div initial={{
              opacity: 0,
              scale: 0.9
            }} whileInView={{
              opacity: 1,
              scale: 1
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.5,
              delay: 0.2
            }} className="overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
                <img src="https://horizons-cdn.hostinger.com/688a2c11-9884-4810-a333-35ce773f1ec4/lab-body-new-e1633436371235-ur5nG.jpg" alt="Healthcare professional drawing blood from a patient's arm" className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500" />
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side Image Grid for Desktop Only (lg and up) */}
          <div className="hidden lg:grid grid-cols-1 gap-8">
             <motion.div initial={{
            opacity: 0,
            x: 50
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="grid grid-rows-2 gap-8 h-full">
                <div className="overflow-hidden rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 h-64 w-full">
                  <img src="https://horizons-cdn.hostinger.com/688a2c11-9884-4810-a333-35ce773f1ec4/iso-15189-medical-laboratory-5USSl.webp" alt="Female lab technician carefully examining blood test samples" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                {/* Updated the second image's src and alt text */}
                <div className="overflow-hidden rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 h-64 w-full">
                  <img src="https://horizons-cdn.hostinger.com/688a2c11-9884-4810-a333-35ce773f1ec4/lab-body-new-e1633436371235-7oJnZ.jpg" alt="Healthcare professional drawing blood from a patient's arm" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              </motion.div>
          </div>
        </div>
      </div>
    </section>;
};
export default AboutSection;