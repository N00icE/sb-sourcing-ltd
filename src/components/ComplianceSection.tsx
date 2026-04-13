import { motion } from 'motion/react';

const complianceLogos = [
  { name: "Accord", src: "https://www.rmglobalsourcingbd.com/wp-content/uploads/elementor/thumbs/accord-radjgo3xr5os7gabx7rvjpaxhkeb0ipbr4rc4ectts.png" },
  { name: "Amfori", src: "https://www.rmglobalsourcingbd.com/wp-content/uploads/elementor/thumbs/Amfori-radjgp1rxzq2j28yrq6i472e2y9o87t239etlobfnk.jpg" },
  { name: "GOTS", src: "https://www.rmglobalsourcingbd.com/wp-content/uploads/elementor/thumbs/gots-radjgp1rxzq2j28yrq6i472e2y9o87t239etlobfnk.png" },
  { name: "ICS", src: "https://www.rmglobalsourcingbd.com/wp-content/uploads/elementor/thumbs/ics-radjgo3xr5os7gabx7rvjpaxhkeb0ipbr4rc4ectts.jpg" },
  { name: "Organic", src: "https://www.rmglobalsourcingbd.com/wp-content/uploads/elementor/thumbs/organic-radjgn63kbnhvubp2pd8z7jgw6ixstllf03un4e800.jpg" },
  { name: "Recycled", src: "https://www.rmglobalsourcingbd.com/wp-content/uploads/elementor/thumbs/recycled_logo-radjgo3xr5os7gabx7rvjpaxhkeb0ipbr4rc4ectts.png" },
  { name: "RWS", src: "https://www.rmglobalsourcingbd.com/wp-content/uploads/elementor/thumbs/rws-radjgo3xr5os7gabx7rvjpaxhkeb0ipbr4rc4ectts.jpg" },
  { name: "Sedex", src: "https://www.rmglobalsourcingbd.com/wp-content/uploads/elementor/thumbs/sedex-radjgo3xr5os7gabx7rvjpaxhkeb0ipbr4rc4ectts.png" },
];

const membershipLogos = [
  { name: "BGMEA", src: "https://www.rmglobalsourcingbd.com/wp-content/uploads/elementor/thumbs/bgmea-radjgo3xr5os7gabx7rvjpaxhkeb0ipbr4rc4ectts.png" },
  { name: "BGBA", src: "https://www.rmglobalsourcingbd.com/wp-content/uploads/elementor/thumbs/bgba-radjgo3xr5os7gabx7rvjpaxhkeb0ipbr4rc4ectts.png" },
  { name: "BKMEA", src: "https://www.rmglobalsourcingbd.com/wp-content/uploads/elementor/thumbs/Untitled-radjgn63kbnhvubp2pd8z7jgw6ixstllf03un4e800.jpg" },
];

export function ComplianceSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900">Our Compliance</h3>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
            {complianceLogos.map((logo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex justify-center grayscale hover:grayscale-0 transition-all duration-300"
              >
                <img src={logo.src} alt={logo.name} className="max-h-16 object-contain" referrerPolicy="no-referrer" />
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900">Our Membership</h3>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
          </div>
          <div className="flex flex-wrap justify-center gap-12 items-center">
            {membershipLogos.map((logo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex justify-center grayscale hover:grayscale-0 transition-all duration-300"
              >
                <img src={logo.src} alt={logo.name} className="max-h-20 object-contain" referrerPolicy="no-referrer" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
