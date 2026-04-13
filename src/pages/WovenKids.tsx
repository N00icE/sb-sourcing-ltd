import { PageHeader } from '../components/PageHeader';
import { motion } from 'motion/react';

const products = [
  { name: "Kids Chinos", image: "https://images.unsplash.com/photo-1519233922483-81782916d58b?q=80&w=2070&auto=format&fit=crop" },
  { name: "Kids Shirt", image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?q=80&w=2080&auto=format&fit=crop" },
  { name: "Kids Shorts", image: "https://images.unsplash.com/photo-1519233922483-81782916d58b?q=80&w=2070&auto=format&fit=crop" },
];

export default function WovenKids() {
  return (
    <div className="pb-20">
      <PageHeader 
        title="Woven - Kid's Wear" 
        subtitle="Durable and comfortable woven clothes for children."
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
                <p className="text-sm text-gray-500">High Durability Woven</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
