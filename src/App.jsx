import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Cursor from './components/Cursor';
import ScrollProgress from './components/ScrollProgress';
import SpotlightCursor from './components/SpotlightCursor';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Process from './components/Process';
import CaseStudies from './components/CaseStudies';
import CaseStudyModal from './components/CaseStudyModal';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [modalData, setModalData] = useState(null);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Cursor />
        <ScrollProgress />
        <SpotlightCursor />
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Process />
          <CaseStudies onOpenModal={setModalData} />
          <Skills />
          <Contact />
        </main>
        <Footer />
        <CaseStudyModal project={modalData} onClose={() => setModalData(null)} />
      </motion.div>
    </AnimatePresence>
  );
}
