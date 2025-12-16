import { motion } from "framer-motion";
import { Compass, Anchor, Map, Scroll, MessageCircle } from "lucide-react";

interface GameHUDProps {
  currentSection: string;
  xp: number;
  level: number;
}

const GameHUD = ({ currentSection, xp, level }: GameHUDProps) => {
  const navItems = [
    { id: "origin", label: "Origin", icon: Anchor },
    { id: "training", label: "Training", icon: Scroll },
    { id: "powers", label: "Powers", icon: Compass },
    { id: "quests", label: "Quests", icon: Map },
    { id: "port", label: "Port", icon: MessageCircle },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
      className="fixed top-0 left-0 right-0 z-50 p-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Player Info */}
        <div className="card-glass rounded-lg px-4 py-2 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center font-display text-primary-foreground text-lg">
            {level}
          </div>
          <div>
            <p className="font-display text-primary text-sm tracking-wider">ADVENTURER</p>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-gold-glow"
                  initial={{ width: 0 }}
                  animate={{ width: `${xp}%` }}
                  transition={{ duration: 1, delay: 1.5 }}
                />
              </div>
              <span className="text-xs text-muted-foreground">{xp}%</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="card-glass rounded-lg px-2 py-1 flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-2 rounded-md flex items-center gap-2 transition-all duration-300 ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-display text-sm tracking-wider hidden md:block">
                  {item.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-primary/10 border border-primary/30 rounded-md -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Quest Status */}
        <div className="card-glass rounded-lg px-4 py-2 hidden lg:block">
          <p className="text-xs text-muted-foreground">CURRENT QUEST</p>
          <p className="font-display text-primary text-sm tracking-wider">
            {currentSection.toUpperCase()} ARC
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default GameHUD;