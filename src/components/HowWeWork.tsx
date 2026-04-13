import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export function HowWeWork() {
  return (
    <section className="py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img 
              src="https://www.rmglobalsourcingbd.com/wp-content/uploads/2025/07/how_we_work.png" 
              alt="How We Work" 
              className="w-full max-w-md mx-auto"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">SB Sourcing LTD</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8 text-gray-900">How We Work</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              SB Sourcing LTD developing team take great care to ensure the quality, desired weight, construction and color, we evaluate the capacity and capability of every factory. We also check environmental control, safety laws, labor practices and adherence to labor laws. We make sure that our supplier can meet our requirements when it comes to reaching the average number of pieces produced as per buyer’s requirement at a given period to meet schedule.
            </p>
            <Link 
              to="/our-service" 
              className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full transition-all shadow-lg hover:shadow-xl"
            >
              Our Services
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
