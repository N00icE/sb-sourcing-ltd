import { motion } from 'motion/react';
import { User, Mail, Phone, FileText } from 'lucide-react';

export function HomeContact() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">When You Make it</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-gray-900 leading-tight">
              Lets Make Today Your Business
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Your business will be better forever. We are here to help you scale and succeed in the global apparel market.
            </p>
            <a 
              href="/contact-us" 
              className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all shadow-lg"
            >
              Contact Us
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50 p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 relative z-10"
          >
            <div className="mb-8">
              <h6 className="text-blue-600 font-bold uppercase text-xs tracking-widest mb-2">Get quick response</h6>
              <h3 className="text-3xl font-bold text-gray-900">Request for a Callback</h3>
            </div>

            <form className="space-y-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Your name" 
                  className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Your phone" 
                  className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
              <div className="relative">
                <FileText className="absolute left-4 top-4 text-gray-400" size={18} />
                <textarea 
                  placeholder="Your message" 
                  rows={4}
                  className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full py-4 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl transition-all shadow-lg uppercase tracking-widest"
              >
                Send Request
              </button>
            </form>
          </motion.div>
        </div>

        {/* Decorative elements from HTML */}
        <div className="absolute bottom-0 right-0 -z-10 opacity-10 pointer-events-none">
          <img src="https://www.rmglobalsourcingbd.com/wp-content/uploads/2021/01/h4-shape-section-03.png" alt="" />
        </div>
      </div>
    </section>
  );
}
