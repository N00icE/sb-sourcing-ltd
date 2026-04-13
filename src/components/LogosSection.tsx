import { motion } from 'motion/react';

interface LogoItem {
  name: string;
  url: string;
}

interface LogosSectionProps {
  title: string;
  subtitle?: string;
  logos: LogoItem[];
  bgGray?: boolean;
}

export function LogosSection({ title, subtitle, logos, bgGray }: LogosSectionProps) {
  return (
    <section className={`py-20 ${bgGray ? 'bg-gray-50' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-blue-600" />
          <div className="w-2 h-2 rounded-full bg-blue-600" />
          <div className="w-2 h-2 rounded-full bg-blue-600" />
          <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">{title}</span>
        </div>
        {subtitle && <h2 className="text-3xl font-bold mb-16">{subtitle}</h2>}
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center justify-items-center opacity-70">
          {logos.map((logo, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, opacity: 1 }}
              className="grayscale hover:grayscale-0 transition-all cursor-pointer"
            >
              <img 
                src={logo.url} 
                alt={logo.name} 
                className="max-h-16 object-contain"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
