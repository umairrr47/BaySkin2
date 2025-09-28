import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${isScrolled ? 'bg-white shadow-lg' : 'bg-transparent backdrop-blur-[2px]'}
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            className="flex-shrink-0 select-none"
            aria-label="Bayskin Home"
          >
            <span className={`text-2xl font-bold ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
              Bayskin
            </span>
          </motion.a>

          {/* CTA (tel link) */}
          <motion.a
            href="tel:+919810991225"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Call Bayskin"
            className="inline-flex items-center px-5 py-2.5 rounded-full 
                       bg-gradient-to-r from-blue-600 to-teal-600 text-white 
                       text-sm font-semibold shadow-lg
                       hover:from-blue-700 hover:to-teal-700 transition-colors duration-200"
          >
            <Phone className="w-4 h-4 mr-2" />
            Book Now
          </motion.a>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
