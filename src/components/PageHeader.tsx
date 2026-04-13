import { motion } from 'motion/react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  image?: string;
}

export function PageHeader({ title, subtitle, image }: PageHeaderProps) {
  return (
    <section className="relative h-[300px] md:h-[400px] overflow-hidden flex items-center">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url('${image || 'https://images.unsplash.com/photo-1558444479-c8482933074e?q=80&w=2070&auto=format&fit=crop'}')`,
          filter: 'brightness(0.5)'
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{title}</h1>
          {subtitle && <p className="text-xl text-gray-200 max-w-2xl">{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  );
}
