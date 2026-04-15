import { useState } from 'react';
import { Hero } from './sections/Hero';
import { Problems } from './sections/Problems';
import { Solutions } from './sections/Solutions';
import { Services } from './sections/Services';
import { Testimonials } from './sections/Testimonials';
import { Pricing } from './sections/Pricing';
import { Gallery } from './sections/Gallery';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { WhatsAppModal } from './components/modals/WhatsAppModal';
import { StickyWhatsApp } from './components/ui-custom/StickyWhatsApp';
import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openWhatsApp = () => {
    setIsModalOpen(true);
  };

  const closeWhatsApp = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <main>
        <Hero onOpenWhatsApp={openWhatsApp} />
        <Problems onOpenWhatsApp={openWhatsApp} />
        <Solutions onOpenWhatsApp={openWhatsApp} />
        <Services onOpenWhatsApp={openWhatsApp} />
        <Testimonials onOpenWhatsApp={openWhatsApp} />
        <Pricing onOpenWhatsApp={openWhatsApp} />
        <Gallery />
        <About onOpenWhatsApp={openWhatsApp} />
        <Contact onOpenWhatsApp={openWhatsApp} />
      </main>

      {/* Footer */}
      <Footer onOpenWhatsApp={openWhatsApp} />

      {/* Sticky WhatsApp Button */}
      <StickyWhatsApp onClick={openWhatsApp} />

      {/* WhatsApp Modal */}
      <WhatsAppModal 
        isOpen={isModalOpen} 
        onClose={closeWhatsApp} 
      />
    </div>
  );
}

export default App;
