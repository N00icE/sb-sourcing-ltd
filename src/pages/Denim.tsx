import { PageHeader } from '../components/PageHeader';
import { motion } from 'motion/react';

const products = [
  { name: "Denim Jeans", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=2052&auto=format&fit=crop" },
  { name: "Denim Jacket", image: "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?q=80&w=2071&auto=format&fit=crop" },
  { name: "Denim Shirt", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=2052&auto=format&fit=crop" },
];

export default function Denim() {
  return (
    <div className="pb-20">
      <PageHeader 
        title="Denim" 
        subtitle="High-quality denim products for all ages."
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
                <p className="text-sm text-gray-500">Authentic Denim Wear</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
