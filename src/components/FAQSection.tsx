import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

const faqs = [
  {
    question: "What are your Minimum Order Quantities (MOQ)?",
    answer: "We have no MOQ requirements; our buyer can offer us any quantity without any additional charges."
  },
  {
    question: "What are your sampling lead-times?",
    answer: "Typically 7-10 days depending on the complexity of the design and fabric availability."
  },
  {
    question: "What are your production lead-times?",
    answer: "Usually 60-90 days for fresh orders and 45-60 days for repeat orders."
  },
  {
    question: "What types of fabrics are you able to source?",
    answer: "We source all kinds of knit, woven, and sweater fabrics including organic cotton, recycled polyester, and more."
  },
  {
    question: "Factory/production unit are environmentally friendly?",
    answer: "Yes, all our partner factories are compliant with international environmental standards and hold certifications like LEED, GOTS, etc."
  }
];

export function FAQSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-bold mb-10">Learn more from frequently asked question</h2>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-white border px-6 rounded-lg">
                  <AccordionTrigger className="text-left font-bold hover:no-underline py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-blue-600 p-12 text-white relative overflow-hidden rounded-lg"
          >
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-2">We make business successful!</h2>
              <p className="mb-8 opacity-90">Make a free consultation with us.</p>
              
              <form className="space-y-4">
                <Input placeholder="Your name*" className="bg-white text-black h-14 border-none" />
                <Input placeholder="Your mail*" className="bg-white text-black h-14 border-none" />
                <Input placeholder="Phone*" className="bg-white text-black h-14 border-none" />
                <Textarea placeholder="Message" className="bg-white text-black min-h-[120px] border-none" />
                <Button className="w-full bg-black hover:bg-gray-900 h-14 font-bold uppercase tracking-widest">
                  Submit
                </Button>
              </form>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
