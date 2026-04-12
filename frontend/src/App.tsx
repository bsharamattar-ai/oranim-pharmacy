import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Cannabis } from './components/Cannabis';
import { Products } from './components/Products';
import { Partners } from './components/Partners';
import { Reviews } from './components/Reviews';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FaWhatsapp } from 'react-icons/fa';

function App() {
  return (
    <div className="min-h-screen bg-[#f6f6f6]" dir="rtl">
      <Header />
      <main>
        <Hero />
        <Services />
        <Cannabis />
        <Products />
        <Partners />
        <Reviews />
        <Contact />
      </main>
      <Footer />

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/972508210340"
        target="_blank"
        rel="noopener noreferrer"
        className="
          fixed bottom-6 left-6 z-50
          w-16 h-16 bg-green-500 hover:bg-green-600
          rounded-full shadow-lg hover:shadow-xl
          flex items-center justify-center
          transition-all duration-300 hover:scale-110
          animate-bounce-subtle
        "
        aria-label="שלח הודעה בוואטסאפ"
        title="דבר איתנו בוואטסאפ"
      >
        <FaWhatsapp size={32} className="text-white" />
      </a>
    </div>
  );
}

export default App;
