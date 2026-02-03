import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ChevronRight } from 'lucide-react';
const Footer = () => {
  const currentYear = new Date().getFullYear();
  const coreValues = ["Mission Driven", "Customer Centered", "Innovative", "Agile", "Operationally Excellent"];
  return <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Core Values */}
          <div>
            <span className="text-lg font-bold text-white mb-4 block">Core Values</span>
            <ul className="space-y-2">
              {coreValues.map(value => <li key={value} className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-[#06b6d4]" />
                  <span className="text-gray-400 text-sm">{value}</span>
                </li>)}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <span className="text-lg font-bold text-white mb-4 block">Quick Links</span>
            <ul className="space-y-2">
              {['Home', 'Services', 'About', 'Contact'].map(link => <li key={link}>
                  <button className="text-gray-400 hover:text-[#06b6d4] transition-colors duration-200 text-sm">
                    {link}
                  </button>
                </li>)}
            </ul>
          </div>

          {/* Services */}
          <div>
            <span className="text-lg font-bold text-white mb-4 block">Our Services</span>
            <ul className="space-y-2">
              {['Blood Tests', 'COVID-19 Testing', 'Pathology', 'Radiology', 'Ultrasound', 'Health Checkups'].map(service => <li key={service}>
                  <span className="text-gray-400 text-sm">{service}</span>
                </li>)}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <span className="text-lg font-bold text-white mb-4 block">Contact Us</span>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#06b6d4] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Sector P-7, Opposite Chiniot Hospital, Karachi</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#06b6d4] flex-shrink-0" />
                <span className="text-gray-400 text-sm">+92-333-3017741</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#06b6d4] flex-shrink-0" />
                <span className="text-gray-400 text-sm">waqas@kcl-pk.com</span>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex gap-3 mt-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => <button key={index} className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#1e40af] transition-colors duration-300">
                  <Icon className="w-5 h-5" />
                </button>)}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Korangi City Laboratory. All rights reserved.
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;