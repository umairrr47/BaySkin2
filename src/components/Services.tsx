import { motion } from 'framer-motion';
import { Zap, Droplets, Shield, Clock, Heart, Scissors } from 'lucide-react';
import LaserH from "../assets/laserhair.webp"
import Acne from "../assets/acne-scar.webp"
import Anti from "../assets/anti-aging.webp"
import Pig from "../assets/Pigmen.webp"
import HairF from "../assets/Hair.jpg"

const Services = () => {
  const services = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Laser Hair Removal',
      description: 'Permanent hair reduction with advanced laser technology',
      image: LaserH,
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Acne & Scarring',
      description: 'Complete acne treatment and scar reduction solutions',
      image: Acne,
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Anti-aging',
      description: 'Advanced treatments to restore youthful appearance',
      image: Anti,
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Pigmentation Treatment',
      description: 'Platelet-rich plasma therapy for skin rejuvenation',
      image: Pig,
    },
    {
      icon: <Scissors className="w-8 h-8" />,
      title: 'Hair Fall Treatment',
      description: 'Comprehensive solutions for hair loss and thinning',
      image: HairF,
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Premium Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experience world-class treatments designed to enhance your natural beauty
            with the latest technology and expert care
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute top-4 left-4 p-3 bg-white rounded-full text-[#d43804]">
                  {service.icon}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-3 px-6 rounded-full font-semibold hover:from-blue-700 hover:to-teal-700 transition-colors duration-200"
                >
                  Book Now
                </motion.button>

              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;