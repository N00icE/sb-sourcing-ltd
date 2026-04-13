import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Stive Jhonson",
    role: "Web Developer",
    text: "Working with several word press themes and templates the last years, I only can say this is the best in every level. I use it for my company and the reviews that I have already are all excellent.",
    image: "https://www.rmglobalsourcingbd.com/wp-content/uploads/2020/11/testimonial-02.jpg"
  },
  {
    name: "Alina Lora",
    role: "Formar Manager",
    text: "This is one of the BEST THEMES I have ever worked with. The extra bells and whistles added to it are amazing. Elementor features add extra flavor. The customer support is very responsive and amazing.",
    image: "https://www.rmglobalsourcingbd.com/wp-content/uploads/2020/11/testimonial-01.jpg"
  }
];

export function Testimonials() {
  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-gray-900">What People Say</h2>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            We value the experimentation, the reformation of the message, and the smart incentives. We offer a variety of services and solutions Worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-sm border relative group hover:shadow-xl transition-all"
            >
              <Quote className="absolute top-8 right-8 text-blue-100 group-hover:text-blue-200 transition-colors" size={60} />
              <p className="text-gray-600 text-lg leading-relaxed mb-8 relative z-10 italic">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={t.image} 
                  alt={t.name} 
                  className="w-16 h-16 rounded-full object-cover shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{t.name}</h4>
                  <p className="text-blue-600 text-sm font-semibold">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
