import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const ISOBadgeBanner = () => {
  return (
    <div className="fixed top-1/2 left-0 -translate-y-1/2 z-40 hidden md:block w-auto max-w-full">
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1, type: 'spring', bounce: 0.4 }}
      >
        <div className="w-[90px] flex flex-col rounded-r-lg overflow-hidden shadow-[2px_4px_12px_rgba(0,0,0,0.15)] bg-white hover:scale-105 transition-transform duration-300 border-y border-r border-pink-100/50">
          
          {/* Top Section - Light Pink Background */}
          <div className="bg-white flex flex-col items-center justify-center py-3 px-1">
            
            {/* Checkmark Circle - Red Background with White Check */}
            <div className="w-7 h-7 rounded-full bg-[#dc2626] flex items-center justify-center mb-1.5 shadow-sm ring-2 ring-white/60">
              <Check className="w-4 h-4 text-white stroke-[4]" />
            </div>

            {/* ISO Text */}
            <div className="flex flex-col items-center leading-tight text-center">
              <span className="text-[11px] font-black text-[#dc2626] tracking-tight">ISO 15189</span>
              <span className="text-[8px] font-bold text-[#dc2626] tracking-wide scale-90">ACCREDITATION</span>
            </div>
          </div>

          {/* Bottom Section - Red Banner */}
          <div className="bg-[#dc2626] text-white py-2 px-1 text-center">
            <p className="text-[8px] font-bold leading-tight tracking-wider">
              MEDICAL<br/>LABORATORY
            </p>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default ISOBadgeBanner;