import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// === Existing Components ===
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CursorTrail from "./components/CursorTrail";
import CreativeDirection from "./components/CreativeDirection";
import Education from "./components/Education";
import FashionShowCostume from './components/FashionShowCostume';
import Experience from './components/Experience';

// === NEW Features ===
import PageTransition from "./components/PageTransition";
import BackToTop from "./components/BackToTop";
import Lightbox from "./components/Lightbox";
import Awards from "./components/Awards";
import ClientLogos from "./components/ClientLogos";

function App() {
  // State for Lightbox
  const [lightboxImage, setLightboxImage] = useState(null);

  // Function to open lightbox (will be passed to Portfolio)
  const openLightbox = (image, alt) => {
    setLightboxImage({ src: image, alt });
  };

  // Function to close lightbox
  const closeLightbox = () => {
    setLightboxImage(null);
  };

  return (
    <div className="relative overflow-x-hidden">
      {/* === Interactive Elements === */}
      <CursorTrail />
      <BackToTop />

      {/* === Main Content with Page Transition === */}
      <PageTransition>
        {/* Navigation */}
        <Navbar />

        {/* Main Sections */}
        <Hero />
        <About />

        {/* Client Logos - Social Proof early */}
        <ClientLogos />

        <Services />
        <CreativeDirection />

        {/* Portfolio with Lightbox support */}
        <Portfolio onImageClick={openLightbox} />

        <FashionShowCostume />
        <Experience />
        <Education />

        {/* Awards - Credibility booster */}
        <Awards />

        <Testimonials />
        <Contact />
        <Footer />
      </PageTransition>

      {/* === Lightbox Modal (Global) === */}
      <AnimatePresence>
        {lightboxImage && (
          <Lightbox
            image={lightboxImage.src}
            alt={lightboxImage.alt}
            onClose={closeLightbox}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;