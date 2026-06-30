import { motion } from "framer-motion";
import "lenis/dist/lenis.css";
import About from "./components/About";
import Contact from "./components/Contact";
import Credibility from "./components/Credibility";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import GazeboScroll from "./components/GazeboScroll";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Process from "./components/Process";
import Services from "./components/Services";
import Stats from "./components/Stats";
import { useLenisSmoothScroll } from "./hooks/useLenisSmoothScroll";
import { usePrefersReducedMotion } from "./hooks/useMediaQueries";

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion();

  useLenisSmoothScroll(prefersReducedMotion);

  return (
    <motion.main
      className="min-h-screen bg-[#F5F0E8] text-[#2C2420]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: "easeOut" }}
    >
      <Nav />
      <Hero />
      <Stats />
      <About />
      <Services />
      <GazeboScroll />
      <Gallery />
      <Process />
      <Credibility />
      <Contact />
      <Footer />
    </motion.main>
  );
}
