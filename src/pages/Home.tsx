import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { About } from '../components/About';
import { GoalSection } from '../components/GoalSection';
import { HowWeWork } from '../components/HowWeWork';
import { CounterSection } from '../components/CounterSection';
import { HomeContact } from '../components/HomeContact';
import { Testimonials } from '../components/Testimonials';
import { ComplianceSection } from '../components/ComplianceSection';
import { FAQSection } from '../components/FAQSection';
import { LogosSection } from '../components/LogosSection';
import { MapSection } from '../components/MapSection';

const clients = [
  { name: 'Piccolo Sport', url: 'https://cdn.worldvectorlogo.com/logos/p-1.svg' },
  { name: 'Miroglio Fashion', url: 'https://cdn.worldvectorlogo.com/logos/m-1.svg' },
  { name: 'Amer Sports', url: 'https://cdn.worldvectorlogo.com/logos/a-1.svg' },
  { name: 'Melon Fashion Group', url: 'https://cdn.worldvectorlogo.com/logos/m-2.svg' },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <About />
      <GoalSection />
      <HowWeWork />
      <CounterSection />
      <HomeContact />
      <Services />
      <Testimonials />
      <ComplianceSection />
      <FAQSection />
      <LogosSection 
        title="Our Client" 
        subtitle="We have many partners with outstanding growth." 
        logos={clients} 
      />
      <MapSection />
    </div>
  );
}
