import { PageHeader } from '../components/PageHeader';
import { motion } from 'motion/react';

const products = [
  { name: "Men's Pullover", image: "https://images.unsplash.com/photo-1544923246-77307dd654ca?q=80&w=1974&auto=format&fit=crop" },
  { name: "Men's Cardigan", image: "https://images.unsplash.com/photo-1544923246-77307dd654ca?q=80&w=1974&auto=format&fit=crop" },
  { name: "Men's Turtleneck", image: "https://images.unsplash.com/photo-1544923246-77307dd654ca?q=80&w=1974&auto=format&fit=crop" },
];

export default function SweaterMens() {
  return (
    <div className="pb-20">
      <PageHeader 
        title="Sweater - Men's Wear" 
        subtitle="Warm and stylish sweaters for men."
      />
      <div className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-4 bg-white">
                <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                <p className="text-sm text-gray-500">Premium Wool Blend</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
