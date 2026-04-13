import { PageHeader } from '../components/PageHeader';
import { motion } from 'motion/react';
import { Target, Eye, ShieldCheck } from 'lucide-react';

export default function MissionVisionValues() {
  return (
    <div className="pb-20">
      <PageHeader 
        title="Mission, Vision & Values" 
        subtitle="The core principles that drive SB Sourcing LTD forward."
      />
      <div className="max-w-7xl mx-auto px-4 mt-16 space-y-20">
        {/* Mission */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
              <Target className="text-blue-600" size={32} />
            </div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Mission</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              To provide world-class apparel sourcing solutions by bridging the gap between global brands and high-quality manufacturing in Bangladesh. We aim to deliver exceptional value through quality, innovation, and ethical practices.
            </p>
          </motion.div>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
              alt="Mission" 
              className="w-full h-64 object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Vision */}
        <div className="grid md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
          <div className="order-2 md:order-1 rounded-2xl overflow-hidden shadow-lg">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop" 
              alt="Vision" 
              className="w-full h-64 object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
              <Eye className="text-green-600" size={32} />
            </div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Vision</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              To be the most preferred and trusted sourcing partner globally, recognized for our commitment to sustainability, technological advancement, and excellence in the apparel industry.
            </p>
          </motion.div>
        </div>

        {/* Values */}
        <div className="bg-gray-50 p-12 rounded-3xl">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 mx-auto">
              <ShieldCheck className="text-purple-600" size={32} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Our Core Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-xl font-bold mb-3">Integrity</h3>
              <p className="text-gray-600">We maintain the highest ethical standards in all our business dealings.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Innovation</h3>
              <p className="text-gray-600">We constantly seek new ways to improve products and processes.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Sustainability</h3>
              <p className="text-gray-600">We are committed to reducing our environmental footprint and promoting fair labor.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
