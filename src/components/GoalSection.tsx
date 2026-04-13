import { motion } from 'motion/react';
import { Users, ShieldCheck, Heart } from 'lucide-react';

const goals = [
  {
    title: "Develop Strong Supplier Relationships",
    image: "https://www.rmglobalsourcingbd.com/wp-content/uploads/2021/01/business-01.jpg",
    icon: Users,
    delay: 0.1
  },
  {
    title: "Ensure Product Quality",
    image: "https://www.rmglobalsourcingbd.com/wp-content/uploads/2021/01/business-02.jpg",
    icon: ShieldCheck,
    delay: 0.2
  },
  {
    title: "Enhance Customer Satisfaction",
    image: "https://www.rmglobalsourcingbd.com/wp-content/uploads/2021/01/business-03.jpg",
    icon: Heart,
    delay: 0.3
  }
];

export function GoalSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Our Goal</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-gray-900">
            "Quality, Precision, Commitment – Delivering Excellence Every Time."
          </h2>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
            Our goal is to deliver exceptional quality, timely production, and innovative solutions, ensuring complete satisfaction for our global clients.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {goals.map((goal, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: goal.delay }}
              className="group relative overflow-hidden rounded-3xl shadow-xl h-[400px]"
            >
              <img 
                src={goal.image} 
                alt={goal.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/40 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <goal.icon className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white leading-tight">
                  {goal.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
