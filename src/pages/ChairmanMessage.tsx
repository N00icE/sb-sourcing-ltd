import { PageHeader } from '../components/PageHeader';
import { motion } from 'motion/react';

export default function ChairmanMessage() {
  return (
    <div className="pb-20">
      <PageHeader 
        title="Chairman/MD Message" 
        subtitle="A message from our leadership team."
      />
      <div className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Message from the Chairman</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed italic">
              <p>
                "At SB Sourcing LTD, our commitment is to provide the highest quality apparel sourcing solutions while maintaining ethical standards and sustainability. We believe in building long-term relationships with our clients and partners based on trust and excellence."
              </p>
              <p>
                "Bangladesh has a rich history in the textile industry, and we are proud to be a part of its growth and evolution. Our team is dedicated to innovation and continuous improvement to meet the dynamic needs of the global market."
              </p>
            </div>
            <div className="mt-8">
              <h4 className="text-xl font-bold text-gray-900">Tariqul Islam</h4>
              <p className="text-blue-600 font-semibold">Chairman & Managing Director</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop" 
              alt="Chairman" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
