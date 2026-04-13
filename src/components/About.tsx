import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';

export function About() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-blue-600" />
              <div className="w-2 h-2 rounded-full bg-blue-600" />
              <div className="w-2 h-2 rounded-full bg-blue-600" />
              <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Welcome to</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-8 leading-tight">
              SB Sourcing LTD
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              It is our pleasure to take the opportunity to introduce our company to you, we, the "SB Sourcing" is one of the manufacturing oriented and committed apparel sourcing agent in Bangladesh. We offer cutting edge fashion solutions to the global clients with high quality products.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              Our current client base consists of fashion retailers from Australia, UK, Canada, Brazil, Russia, Middle East and many Europian Countries.
            </p>
            <Button className="bg-black hover:bg-gray-800 text-white px-8 py-6 rounded-none font-bold">
              Read More
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2070&auto=format&fit=crop" 
                alt="Manufacturing" 
                className="w-full h-[500px] object-cover rounded-lg shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-blue-600 text-white p-10 z-20 max-w-[250px]">
              <div className="text-4xl font-bold mb-2">22 Years</div>
              <div className="text-xl font-semibold mb-4">Experiences</div>
              <p className="text-sm opacity-90">
                Consultio has been optimized to give your visitors the best.
              </p>
            </div>
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-32 h-32 bg-gray-100 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
