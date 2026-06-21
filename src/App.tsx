import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Toaster } from 'sonner';
import { CartProvider } from './context/CartContext';
import { Navigation } from './sections/shared/Navigation';
import { HeroSection } from './sections/HeroSection';
import { TiersSection } from './sections/TiersSection';
import { ScienceSection } from './sections/ScienceSection';
import { HealthSection } from './sections/HealthSection';
import { AutomatedSection } from './sections/AutomatedSection';
import { DesignsSection } from './sections/DesignsSection';
import { ShopSection } from './sections/ShopSection';
import { PlantLibrary } from './sections/PlantLibrary';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function AppContent() {
  return (
    <div className="relative">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      <Navigation />
      
      <main id="main-content">
        <HeroSection />
        <TiersSection />
        <ScienceSection />
        <HealthSection />
        <AutomatedSection />
        <DesignsSection />
        <ShopSection />
        <PlantLibrary />
        <ContactSection />
      </main>
      
      <Footer />
      <Toaster position="bottom-right" richColors closeButton />
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
