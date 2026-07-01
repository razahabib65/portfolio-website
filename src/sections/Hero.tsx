import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/common/Button";
import { useMousePosition } from "@/hooks/useMousePosition";
import avatarPath from "@/assets/avatar.png";
import { useState, useEffect } from "react";
import { Star, MapPin, Briefcase, Download, FileText, X } from "lucide-react";
import { TechOrbit } from "@/components/common/TechOrbit";

const TYPEWRITER_WORDS = [
  "React Developer",
  "TypeScript Engineer",
  "Angular Expert",
  "UI/UX Craftsman",
  "Ionic Mobile Dev"
];

export function Hero() {
  const { x, y } = useMousePosition();
  const [wordIndex, setWordIndex] = useState(0);
  const [cvOpen, setCvOpen]       = useState(false);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((current) => (current + 1) % TYPEWRITER_WORDS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);
  
  // Subtle parallax effect
  const xOffset = (x - (typeof window !== "undefined" ? window.innerWidth : 0) / 2) * 0.05;
  const yOffset = (y - (typeof window !== "undefined" ? window.innerHeight : 0) / 2) * 0.05;

  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const name = "Raza Habib".split(" ");

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden px-6 md:px-12 bg-background pt-20">
      {/* Abstract floating elements */}
      <motion.div 
        className="absolute w-[500px] h-[500px] border border-primary/10 rounded-full blur-[100px] top-[-100px] right-[-100px]"
        animate={{ 
          x: xOffset * -1, 
          y: yOffset * -1,
        }}
        transition={{ type: "spring", stiffness: 20, damping: 30 }}
      />
      
      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 pt-12 md:pt-0">
        
        {/* Left Column — text + avatar stacked */}
        <div className="flex flex-col items-start justify-center md:w-[55%]">

          {/* Avatar row — small, inline with text on mobile */}
          <motion.div
            className="flex items-center gap-4 mb-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary/50 shadow-[0_0_20px_rgba(201,162,39,0.3)] shrink-0">
              <img src={avatarPath} alt="Raza Habib" className="w-full h-full object-cover object-center" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest">Frontend Developer</p>
              <p className="text-sm font-semibold text-foreground">Raza Habib</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-primary tracking-[0.3em] uppercase text-sm font-semibold mb-6 flex items-center gap-3">
              <span className="w-8 h-px bg-primary inline-block"></span>
              Frontend Developer
            </h2>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 tracking-tighter flex flex-wrap gap-x-4 gap-y-2 overflow-hidden">
            {name.map((word, wordIdx) => (
              <div key={wordIdx} className="flex">
                {word.split("").map((letter, letterIdx) => (
                  <motion.span
                    key={`${wordIdx}-${letterIdx}`}
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.4 + (wordIdx * 0.1) + (letterIdx * 0.05),
                      ease: [0.2, 0.65, 0.3, 0.9] as [number, number, number, number],
                    }}
                    className="inline-block"
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
            ))}
          </h1>

          <motion.p 
            className="text-xl md:text-2xl text-foreground font-medium mb-4 max-w-2xl tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            Frontend Developer crafting premium digital experiences from Pakistan.
          </motion.p>

          <motion.div
            className="h-8 mb-6 overflow-hidden flex items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <span className="text-muted-foreground mr-2">I am a</span>
            <motion.span
              key={wordIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="text-primary font-mono"
            >
              {TYPEWRITER_WORDS[wordIndex]}
            </motion.span>
            <motion.span 
              animate={{ opacity: [1, 0] }} 
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="w-2 h-5 bg-primary ml-1 inline-block align-middle"
            />
          </motion.div>

          <motion.div 
            className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-10 font-mono uppercase tracking-wider"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <span className="border border-border/50 px-3 py-1 rounded-full bg-card/30">1+ yr @ Learn2Earn</span>
            <span className="border border-border/50 px-3 py-1 rounded-full bg-card/30">10+ Projects</span>
            <span className="border border-border/50 px-3 py-1 rounded-full bg-card/30">BSc Software Eng. (In Progress)</span>
          </motion.div>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 mb-8 flex-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.4 }}
          >
            <Button onClick={() => scrollTo('#projects')} variant="primary">
              View Projects
            </Button>
            <Button onClick={() => scrollTo('#contact')} variant="outline">
              Contact Me
            </Button>
            {/* CV button — opens preview modal */}
            <button
              onClick={() => setCvOpen(true)}
              className="relative inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium tracking-wide border border-primary/40 text-primary hover:bg-primary/10 hover:border-primary transition-all duration-300 overflow-hidden group"
            >
              <FileText className="w-4 h-4" />
              View CV
            </button>
          </motion.div>

          {/* Trust Signals */}
          <motion.div
            className="flex flex-wrap items-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.6 }}
          >
            <div className="flex items-center gap-2 text-sm bg-green-500/10 text-green-500 border border-green-500/20 px-3 py-1.5 rounded-full font-medium">
              <Briefcase className="w-4 h-4" />
              <span>Open to Work</span>
            </div>
            <a href="https://www.fiverr.com/users/razahabib2" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm bg-primary/10 text-primary border border-primary/20 px-3 py-1.5 rounded-full font-medium hover:bg-primary/20 transition-colors">
              <Star className="w-4 h-4 fill-primary" />
              <span>Fiverr: Top Rated</span>
            </a>
            <div className="flex items-center gap-2 text-sm bg-card/50 text-foreground border border-border px-3 py-1.5 rounded-full font-medium">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span>Pakistan 🇵🇰</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column — Avatar with CSS effects */}
        <motion.div
          className="md:w-[40%] relative flex justify-center items-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8, type: "spring" }}
        >
          {/* CSS glow rings — zero GPU cost */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              className="absolute w-[340px] h-[340px] rounded-full border border-primary/15"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute w-[430px] h-[430px] rounded-full border border-primary/08"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute w-[260px] h-[260px] rounded-full bg-primary/5 blur-[60px]" />
          </div>

          {/* TechOrbit */}
          <div className="absolute inset-0 flex items-center justify-center scale-[0.6] sm:scale-75 md:scale-90 lg:scale-100 opacity-60 mix-blend-screen pointer-events-none">
            <TechOrbit />
          </div>

          {/* Avatar */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 z-10 group mt-12 md:mt-0">
            <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-primary/50 transition-all duration-300 group-hover:-translate-x-2 group-hover:-translate-y-2" />
            <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-primary/50 transition-all duration-300 group-hover:translate-x-2 group-hover:-translate-y-2" />
            <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-primary/50 transition-all duration-300 group-hover:-translate-x-2 group-hover:translate-y-2" />
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-primary/50 transition-all duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />
            <motion.div
              className="w-full h-full rounded-2xl overflow-hidden border border-border bg-card relative shadow-[0_0_40px_rgba(0,0,0,0.5),0_0_20px_rgba(201,162,39,0.1)]"
              whileHover={{ rotateY: 5, rotateX: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10 pointer-events-none mix-blend-overlay" />
              <img
                src={avatarPath}
                alt="Raza Habib"
                className="w-full h-full object-cover object-center scale-105"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-xs text-muted-foreground uppercase tracking-widest mb-4">Scroll</span>
        <div className="w-px h-12 bg-border relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 w-full h-1/2 bg-primary"
            animate={{ y: [0, 48, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

      {/* CV Preview Modal */}
      <AnimatePresence>
        {cvOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="cv-backdrop"
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[300]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCvOpen(false)}
            />

            {/* Modal */}
            <motion.div
              key="cv-modal"
              className="fixed inset-0 z-[301] flex items-center justify-center p-4 sm:p-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="relative bg-card border border-border rounded-sm w-full max-w-4xl flex flex-col shadow-2xl"
                style={{ height: "90vh" }}
                initial={{ scale: 0.93, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.93, y: 20 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm font-bold text-foreground">Raza Habib — CV</p>
                      <p className="text-xs text-muted-foreground">Frontend Developer</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href="/raza-habib-cv.pdf"
                      download="Raza_Habib_CV.pdf"
                      className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors rounded-sm"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </a>
                    <button
                      data-modal-close="true"
                      onClick={() => setCvOpen(false)}
                      className="w-8 h-8 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                      aria-label="Close CV preview"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* PDF Viewer */}
                <div className="flex-1 overflow-hidden rounded-b-sm">
                  <iframe
                    src="/raza-habib-cv.pdf#toolbar=0&navpanes=0&scrollbar=1"
                    className="w-full h-full"
                    title="Raza Habib CV"
                  />
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}