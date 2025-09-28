import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Award, Users, Clock, Star } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const [counts, setCounts] = useState({
    patients: 0,
    experience: 0,
    treatments: 0,
    rating: 0
  });

  const stats = [
    { icon: <Users className="w-8 h-8" />, label: 'Happy Patients', value: 2000, suffix: '+' },
    { icon: <Clock className="w-8 h-8" />, label: 'Years Experience', value: 10, suffix: '+' },
    { icon: <Award className="w-8 h-8" />, label: 'Treatments', value: 5000, suffix: '+' },
    { icon: <Star className="w-8 h-8" />, label: 'Rating', value: 4.9, suffix: '/5' }
  ];

  useEffect(() => {
    if (isInView) {
      stats.forEach((stat, index) => {
        const timer = setTimeout(() => {
          const increment = stat.value / 50;
          let current = 0;
          const counter = setInterval(() => {
            current += increment;
            if (current >= stat.value) {
              current = stat.value;
              clearInterval(counter);
            }
            setCounts(prev => ({
              ...prev,
              [index === 0 ? 'patients' : index === 1 ? 'experience' : index === 2 ? 'treatments' : 'rating']: current
            }));
          }, 30);
        }, index * 200);

        return () => clearTimeout(timer);
      });
    }
  }, [isInView]);

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Dr. at Bayskin Clinic"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-blue-600 to-teal-600 text-white p-6 rounded-2xl shadow-lg">
              <p className="text-2xl font-bold">10+</p>
              <p className="text-sm">Years of Excellence</p>
            </div>

          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                About Bayskin Clinic
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Located in the heart of Lajpat Nagar, Bayskin Clinic stands as Delhi's
                premier destination for advanced skincare and laser treatments. Our
                state-of-the-art facility combines cutting-edge technology with
                personalized care to deliver exceptional results.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                With over a decade of experience, our expert team is dedicated to
                helping you achieve your skin goals through safe, effective, and
                scientifically-proven treatments tailored to your unique needs.
              </p>
            </div>

            {/* Stats */}
            <motion.div
              ref={ref}
              className="grid grid-cols-2 gap-6 pt-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center p-4 bg-gray-50 rounded-xl"
                >
                  <div className="text-[#d43804] mb-2 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    {index === 0 ? Math.round(counts.patients) :
                      index === 1 ? Math.round(counts.experience) :
                        index === 2 ? Math.round(counts.treatments) :
                          counts.rating.toFixed(1)}{stat.suffix}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;