import { PageHeader } from '../components/PageHeader';
import { motion } from 'motion/react';

const products = [
  { name: "Denim Jacket", image: "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?q=80&w=2071&auto=format&fit=crop" },
  { name: "Chino Pants", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1974&auto=format&fit=crop" },
  { name: "Formal Shirt", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1976&auto=format&fit=crop" },
  { name: "Cargo Shorts", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=2070&auto=format&fit=crop" },
  { name: "Blazer", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071&auto=format&fit=crop" },
  { name: "Casual Trousers", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1974&auto=format&fit=crop" },
];

export default function WovenMens() {
  return (
    <div className="pb-20">
      <PageHeader 
        title="Woven - Men's Wear" 
        subtitle="Durable and stylish woven apparel for men, from casual to formal."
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
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <h3 className="text-xl font-bold text-white">{product.name}</h3>
              </div>
              <div className="p-4 bg-white">
                <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                <p className="text-sm text-gray-500">Premium Woven Fabric</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
