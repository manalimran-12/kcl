import React from 'react';
import { motion } from 'framer-motion';
import { 
  Biohazard, 
  Heart, 
  Microscope, 
  Activity, 
  FlaskConical, 
  AlertCircle, 
  Wind, 
  Shield, 
  Zap, 
  Stethoscope,
  Dna,
  Droplet,
  Pill
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const ServicesSection = () => {
  const { toast } = useToast();

  const services = [
    {
      icon: Biohazard,
      title: 'COVID-19',
      description: 'Comprehensive RT-PCR and rapid antigen testing solutions for SARS-CoV-2. Accurate detection of active infections with fast turnaround times.',
      color: '#dc2626'
    },
    {
      icon: Heart,
      title: 'HIV/AIDS',
      description: 'Confidential and precise screening for HIV antibodies and antigens. Early detection and viral load monitoring to support effective treatment.',
      color: '#b91c1c'
    },
    {
      icon: Microscope,
      title: 'Tuberculosis (TB)',
      description: 'Advanced diagnostic testing including sputum smear microscopy and culture tests. Rapid molecular detection for timely treatment initiation.',
      color: '#ef4444'
    },
    {
      icon: Activity,
      title: 'Malaria',
      description: 'Specialized blood smear examination and rapid diagnostic tests for malaria parasites. Essential screening for febrile illnesses.',
      color: '#dc2626'
    },
    {
      icon: FlaskConical,
      title: 'Viral Hepatitis',
      description: 'Comprehensive panel for Hepatitis A, B, and C viral markers. Liver function assessments to monitor liver health and disease progression.',
      color: '#b91c1c'
    },
    {
      icon: AlertCircle,
      title: 'Measles',
      description: 'Serological testing for measles-specific antibodies. Confirmation of acute infection and immunity status assessment for this contagious disease.',
      color: '#ef4444'
    },
    {
      icon: Wind,
      title: 'Influenza',
      description: 'Rapid diagnostic tests for Influenza A and B viruses. Seasonal flu screening to distinguish from other respiratory illnesses.',
      color: '#dc2626'
    },
    {
      icon: Shield,
      title: 'Sexually Transmitted Infections (STIs)',
      description: 'Discreet and thorough panel testing for common bacterial and viral STIs. Promoting sexual health through accurate diagnosis.',
      color: '#b91c1c'
    },
    {
      icon: Zap,
      title: 'Dengue',
      description: 'NS1 antigen and antibody testing for early and late-stage Dengue detection. Critical monitoring of platelet counts for patient management.',
      color: '#ef4444'
    },
    {
      icon: Stethoscope,
      title: 'Lower Respiratory Infections',
      description: 'Diagnostic evaluation for bacterial and viral causes of pneumonia. Sputum culture and sensitivity testing to guide effective therapy.',
      color: '#dc2626'
    },
    {
      icon: Microscope,
      title: 'Molecular Oncology',
      description: 'Analyzes cancer markers in the blood. Utilizes advanced molecular techniques to detect and monitor various types of malignancies.',
      color: '#b91c1c'
    },
    {
      icon: Dna,
      title: 'Genetic Testing',
      description: 'Evaluates DNA to detect inherited diseases. Provides crucial insights into genetic predispositions and hereditary conditions.',
      color: '#ef4444'
    },
    {
      icon: Droplet,
      title: 'Specialized Hematology',
      description: 'Checks for clotting disorders (coagulation panel) or specific anemia markers (e.g., ferritin). Comprehensive blood analysis.',
      color: '#dc2626'
    },
    {
      icon: Pill,
      title: 'Therapeutic Drug Monitoring',
      description: 'Measures medication levels to adjust dosages. Ensures optimal therapeutic efficacy while minimizing potential toxicity.',
      color: '#b91c1c'
    },
    {
      icon: Activity,
      title: 'Endocrine Panels',
      description: 'Measures hormones like ACTH, TSH, or testosterone. detailed assessment of hormonal balance and endocrine system function.',
      color: '#ef4444'
    },
    {
      icon: Shield,
      title: 'Advanced Immunology/Serology',
      description: 'Detects specific antigens/antibodies for infection or organ transplant compatibility. Specialized immune system evaluation.',
      color: '#dc2626'
    }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLearnMore = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
      duration: 4000,
    });
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-[#dc2626]">Testing Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive diagnostic solutions ranging from infectious diseases to advanced molecular testing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 group"
              >
                <div
                  className="w-16 h-16 rounded-lg mb-6 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: `${service.color}15` }}
                >
                  <Icon className="w-8 h-8" style={{ color: service.color }} />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#dc2626] transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-[#dc2626] font-semibold hover:text-[#b91c1c] transition-colors duration-200 flex items-center gap-2 group/btn"
                >
                  Learn More
                  <span className="group-hover/btn:translate-x-1 transition-transform duration-300">→</span>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;