import { motion } from 'motion/react';
import { Search, BarChart3, Users, Settings, Package, Truck } from 'lucide-react';

const services = [
  {
    title: "Supplier Credibility",
    description: "RS Attires Sourcing Ltd. developing team take great care to ensure the quality, desired weight, construction and color, we evaluate the capacity and capability of every factory.",
    icon: Search,
    delay: 0.1
  },
  {
    title: "Sourcing",
    description: "RS Attires Sourcing Ltd. maintains strong exclusive relationships with many of the yarn and fabric mills and the accessories suppliers.",
    icon: BarChart3,
    delay: 0.2
  },
  {
    title: "Sampling",
    description: "We develop and provide samples as per buyers’ design, fabric quality, weight, shrinkage, color fastness, specifications etc.",
    icon: Users,
    delay: 0.3
  },
  {
    title: "Quality Control / Assurance",
    description: "Our Quality Controllers visit the factory regularly to make sure we meet our buyer’s requirements. Our quality control personal are stationed at all manufacturing sites.",
    icon: Settings,
    delay: 0.4
  },
  {
    title: "Packaging",
    description: "Only approved goods are packed and buyer is assured of getting quality merchandise. Care is also taken to see whether all packing instructions of the buyer are respected.",
    icon: Package,
    delay: 0.5
  },
  {
    title: "Shipment/Cargo Handling",
    description: "All shipping documents are reviewed and verified as per buyer instruction. All cargo is handled by reputable forwarder to obtain correct information regarding ETD and ETA.",
    icon: Truck,
    delay: 0.6
  }
];

export function Services() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Services</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-gray-900">What we do</h2>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            We RS Attires Sourcing Ltd. is a leading 100% export-oriented readymade clothing supplier and apparel sourcing agent based in Dhaka, Bangladesh.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: service.delay }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group"
            >
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                <service.icon className="text-blue-600 group-hover:text-white transition-colors" size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
              <div className="mt-6">
                <a href="#" className="text-blue-600 font-bold text-sm hover:underline">View Service</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
