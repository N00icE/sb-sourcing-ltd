import { PageHeader } from '../components/PageHeader';
import { motion } from 'motion/react';

export default function CompanyProfile() {
  return (
    <div className="pb-20">
      <PageHeader 
        title="Company Profile" 
        subtitle="SB Sourcing LTD is a leading garment sourcing and manufacturing company in Bangladesh."
      />
      <div className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Who We Are</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              SB Sourcing LTD is a dynamic and professional garment sourcing and manufacturing agency based in Dhaka, Bangladesh. We specialize in providing comprehensive sourcing solutions to global apparel brands and retailers.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              With years of experience in the textile industry, we have built a robust network of compliant and high-quality factories. Our team of experts ensures that every product meets the highest standards of quality, sustainability, and ethical manufacturing.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="text-2xl font-bold text-blue-600">10+</h3>
                <p className="text-sm text-gray-600">Years Experience</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="text-2xl font-bold text-blue-600">50+</h3>
                <p className="text-sm text-gray-600">Partner Factories</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1974&auto=format&fit=crop" 
              alt="Office" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
