import { motion } from "framer-motion";
import { ChevronDown, Anchor } from "lucide-react";
import OceanScene from "./OceanScene";

const HeroSection = () => {
  const scrollToOrigin = () => {
    const element = document.getElementById("origin");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <OceanScene />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4">
        {/* Anime Title Style */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-6"
        >
          <Anchor className="w-16 h-16 mx-auto text-primary animate-pulse-glow" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <p className="text-secondary font-display text-xl md:text-2xl tracking-[0.3em] mb-4">
            THE GRAND LINE OF
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="font-display text-6xl md:text-8xl lg:text-9xl tracking-wider mb-6"
        >
          <span className="text-gradient-gold">RIYA KAUSHAL</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
          <p className="font-display text-xl md:text-2xl tracking-[0.2em] text-accent">
            FRONTEND ADVENTURER
          </p>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="max-w-xl mx-auto text-muted-foreground text-lg mb-12"
        >
          Sailing through the vast ocean of code, creating digital treasures 
          and conquering new frontiers of web development.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToOrigin}
          className="group relative px-8 py-4 font-display text-lg tracking-wider anime-border rounded-lg bg-card/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
        >
          START ADVENTURE
          <motion.span
            className="absolute -bottom-2 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-5 h-5 text-primary group-hover:text-primary-foreground" />
          </motion.span>
        </motion.button>
      </div>

      {/* Speed Lines Effect */}
      <motion.div
        className="absolute inset-0 speed-lines opacity-0"
        animate={{ opacity: [0, 0.1, 0] }}
        transition={{ duration: 3, repeat: Infinity, repeatDelay: 5 }}
      />
    </section>
  );
};

export default HeroSection;