import { PageHeader } from '../components/PageHeader';
import { motion } from 'motion/react';

const directors = [
  { name: "Tariqul Islam", role: "Chairman & MD", image: "https://picsum.photos/seed/director1/400/500" },
  { name: "Director Name", role: "Director", image: "https://picsum.photos/seed/director2/400/500" },
  { name: "Director Name", role: "Director", image: "https://picsum.photos/seed/director3/400/500" },
];

export default function BoardOfDirector() {
  return (
    <div className="pb-20">
      <PageHeader 
        title="Board of Director" 
        subtitle="Meet the visionary leadership behind SB Sourcing LTD."
      />
      <div className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {directors.map((director, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-6 shadow-lg group-hover:shadow-2xl transition-all">
                <img 
                  src={director.image} 
                  alt={director.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{director.name}</h3>
              <p className="text-blue-600 font-semibold">{director.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
