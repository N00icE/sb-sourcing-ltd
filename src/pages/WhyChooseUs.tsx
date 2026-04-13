import { PageHeader } from '../components/PageHeader';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const reasons = [
  {
    title: "Quality Assurance",
    description: "We have a dedicated QA team that monitors every stage of production to ensure zero-defect delivery."
  },
  {
    title: "Competitive Pricing",
    description: "Our strong relationships with factories allow us to negotiate the best prices without compromising quality."
  },
  {
    title: "On-Time Delivery",
    description: "We understand the importance of lead times and have a proven track record of meeting deadlines."
  },
  {
    title: "Ethical Sourcing",
    description: "We only work with factories that comply with international social and environmental standards."
  },
  {
    title: "Design Support",
    description: "Our in-house design team helps clients with trend analysis, fabric selection, and sample development."
  },
  {
    title: "Transparent Communication",
    description: "We provide regular updates and maintain full transparency throughout the sourcing process."
  }
];

export default function WhyChooseUs() {
  return (
    <div className="pb-20">
      <PageHeader 
        title="Why Choose Us" 
        subtitle="Your trusted partner for apparel sourcing and manufacturing in Bangladesh."
      />
      <div className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-white border rounded-2xl hover:shadow-xl transition-shadow"
            >
              <CheckCircle2 className="text-blue-600 mb-4" size={32} />
              <h3 className="text-xl font-bold mb-3 text-gray-900">{reason.title}</h3>
              <p className="text-gray-600 leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
