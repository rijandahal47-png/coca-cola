import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProductShowcase from './components/ProductShowcase';
import EmotionalStorytelling from './components/EmotionalStorytelling';
import SocialProof from './components/SocialProof';
import ConversionCTA from './components/ConversionCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <ProductShowcase />
        <EmotionalStorytelling />
        <SocialProof />
        <ConversionCTA />
      </main>
      <Footer />
    </div>
  );
}
