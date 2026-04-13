import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: 'https://www.rmglobalsourcingbd.com/website/wp-content/uploads/2025/07/download-scaled.webp',
    title: 'SB Sourcing LTD',
    subtitle: '100% export-oriented readymade clothing supplier and apparel sourcing agent based in Dhaka, Bangladesh'
  },
  {
    image: 'https://www.rmglobalsourcingbd.com/website/wp-content/uploads/2025/07/photo-1490481651871-ab68de25d43d.jpg',
    title: 'Quality Manufacturing',
    subtitle: 'Delivering Excellence in Every Stitch'
  }
];

export function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-[600px] md:h-[700px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ 
              backgroundImage: `url('${slides[current].image}')`,
              filter: 'brightness(0.6)'
            }}
          />
        </motion.div>
      </AnimatePresence>
      
      <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-center">
        <motion.div 
          key={`text-${current}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            {slides[current].title.split('SB Sourcing LTD').map((part, i, arr) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && <span className="text-blue-400">SB Sourcing LTD</span>}
              </span>
            ))}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8">{slides[current].subtitle}</p>
          <div className="flex gap-4">
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full transition-all">
              Our Services
            </button>
            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full backdrop-blur-sm transition-all border border-white/30">
              Contact Us
            </button>
          </div>
        </motion.div>

        {/* Controls */}
        <div className="absolute bottom-10 right-4 md:right-10 flex gap-4">
          <button 
            onClick={prev}
            className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-blue-600 transition-all"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={next}
            className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-blue-600 transition-all"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1 rounded-full transition-all ${current === i ? 'w-8 bg-blue-400' : 'w-4 bg-white/50'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
