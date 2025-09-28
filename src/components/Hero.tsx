import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import Heroo from "../assets/hero1.webp";

const Hero = () => {
  return (
    // add padding-top to offset fixed header height, and make hero height responsive
    <section
      id="home"
      className="relative pt-24 sm:pt-28 min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <img
          src={Heroo}
          alt="Luxury clinic interior"
          className="w-full h-full object-cover object-center"
          aria-hidden="true"
        />
        {/* stronger gradient overlay for legibility on phones */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl md:max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight"
        >
          Reveal Your Most
          <span className="text-white"> Radiant Skin</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-xl md:text-2xl text-gray-200 mb-6 sm:mb-8 leading-relaxed"
        >
          Advanced laser treatments and premium skincare solutions
          for lasting confidence and natural beauty
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4
                       bg-gradient-to-r from-blue-600 to-teal-600 text-white text-base sm:text-lg
                       font-semibold rounded-full hover:from-blue-700 hover:to-teal-700
                       transition-all duration-200 shadow-lg"
          >
            <Calendar className="w-5 h-5 mr-2" />
            Book Free Consultation
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4
                       bg-transparent border-2 border-white text-white text-base sm:text-lg font-semibold
                       rounded-full hover:bg-white hover:text-gray-900 transition-all duration-200"
          >
            Explore Services
            <ArrowRight className="w-5 h-5 ml-2" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
