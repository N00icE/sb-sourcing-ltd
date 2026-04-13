import { motion } from 'motion/react';
import { Globe, Users, TrendingUp } from 'lucide-react';

const stats = [
  {
    label: "World wide Business Automation",
    value: "50+",
    icon: Globe,
    color: "text-blue-600"
  },
  {
    label: "World wide Business Partners",
    value: "20K",
    icon: Users,
    color: "text-green-600"
  },
  {
    label: "World wide Business Profit",
    value: "30%",
    icon: TrendingUp,
    color: "text-purple-600"
  }
];

export function CounterSection() {
  return (
    <section className="py-20 bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mb-6 backdrop-blur-sm">
                <stat.icon size={40} />
              </div>
              <h3 className="text-5xl font-bold mb-2">{stat.value}</h3>
              <p className="text-blue-200 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
