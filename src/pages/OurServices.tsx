import { PageHeader } from '../components/PageHeader';
import { motion } from 'motion/react';
import { ShoppingBag, Search, ShieldCheck, Truck, Palette, Users } from 'lucide-react';

const services = [
  {
    title: "Sourcing & Procurement",
    description: "We identify and partner with the best factories in Bangladesh to source high-quality fabrics and accessories at competitive prices.",
    icon: Search,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Product Development",
    description: "Our team assists in developing samples, tech packs, and trend-based designs to bring your vision to life.",
    icon: Palette,
    color: "bg-purple-100 text-purple-600"
  },
  {
    title: "Quality Control",
    description: "Rigorous inspections at every stage—from raw material to final packing—to ensure international quality standards.",
    icon: ShieldCheck,
    color: "bg-green-100 text-green-600"
  },
  {
    title: "Production Management",
    description: "We monitor production timelines daily to ensure on-time delivery and smooth operations.",
    icon: ShoppingBag,
    color: "bg-orange-100 text-orange-600"
  },
  {
    title: "Logistics & Shipping",
    description: "Comprehensive support for documentation, freight forwarding, and ensuring your goods reach you safely.",
    icon: Truck,
    color: "bg-red-100 text-red-600"
  },
  {
    title: "Compliance Audit",
    description: "We ensure all partner factories adhere to social, ethical, and environmental compliance standards.",
    icon: Users,
    color: "bg-cyan-100 text-cyan-600"
  }
];

export default function OurServices() {
  return (
    <div className="pb-20">
      <PageHeader 
        title="Our Services" 
        subtitle="End-to-end apparel sourcing solutions tailored to your business needs."
      />
      <div className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-white border rounded-3xl hover:border-blue-500 transition-all group"
            >
              <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
