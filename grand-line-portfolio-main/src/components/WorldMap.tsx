import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Home, User, Scroll, Sword, MessageCircle, Compass } from "lucide-react";

interface Island {
  id: string;
  name: string;
  subtitle: string;
  icon: React.ElementType;
  path: string;
  x: number;
  y: number;
  size: "small" | "medium" | "large";
  unlocked: boolean;
  color: string;
}

const WorldMap = () => {
  const navigate = useNavigate();
  const [hoveredIsland, setHoveredIsland] = useState<string | null>(null);
  const [selectedIsland, setSelectedIsland] = useState<Island | null>(null);

  const islands: Island[] = [
    { id: "origin", name: "ORIGIN ISLAND", subtitle: "Your Story Begins", icon: User, path: "/character", x: 15, y: 55, size: "large", unlocked: true, color: "from-green-500 to-emerald-700" },
    { id: "training", name: "TRAINING GROUNDS", subtitle: "Master Your Skills", icon: Sword, path: "/skills", x: 35, y: 30, size: "medium", unlocked: true, color: "from-blue-500 to-cyan-700" },
    { id: "quests", name: "QUEST ARCHIPELAGO", subtitle: "Epic Projects", icon: Scroll, path: "/quests", x: 60, y: 50, size: "large", unlocked: true, color: "from-primary to-accent" },
    { id: "port", name: "FINAL PORT", subtitle: "Contact & Connect", icon: MessageCircle, path: "/contact", x: 80, y: 25, size: "medium", unlocked: true, color: "from-purple-500 to-pink-600" },
  ];

  const handleIslandClick = (island: Island) => {
    if (island.unlocked) {
      setSelectedIsland(island);
      setTimeout(() => navigate(island.path), 800);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-ocean-surface via-ocean-deep to-background">
      {/* Ocean Texture */}
      <div className="absolute inset-0">
        <svg className="absolute inset-0 w-full h-full opacity-30">
          <defs>
            <pattern id="waves" patternUnits="userSpaceOnUse" width="100" height="20">
              <path d="M0 10 Q25 0 50 10 T100 10" fill="none" stroke="hsl(200 70% 40%)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#waves)" />
        </svg>
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-20 p-6 flex items-center justify-between"
      >
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 px-4 py-2 card-glass rounded-lg hover:bg-primary/10 transition-colors"
        >
          <Home className="w-5 h-5 text-primary" />
          <span className="font-display text-sm text-primary">MAIN MENU</span>
        </button>

        <div className="flex items-center gap-4">
          <Compass className="w-8 h-8 text-primary animate-pulse" />
          <div>
            <h1 className="font-display text-2xl text-gradient-gold">WORLD MAP</h1>
            <p className="text-xs text-muted-foreground">Select your destination</p>
          </div>
        </div>

        <div className="card-glass px-4 py-2 rounded-lg">
          <p className="text-xs text-muted-foreground">ISLANDS DISCOVERED</p>
          <p className="font-display text-primary">{islands.filter(i => i.unlocked).length}/{islands.length}</p>
        </div>
      </motion.div>

      {/* Map Container */}
      <div className="relative z-10 w-full h-[calc(100vh-120px)]">
        {/* Dotted Route Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
              <path d="M0,0 L10,5 L0,10 Z" fill="hsl(42 90% 55% / 0.5)" />
            </marker>
          </defs>
          {islands.slice(0, -1).map((island, i) => {
            const next = islands[i + 1];
            return (
              <motion.path
                key={island.id}
                d={`M${island.x}% ${island.y}% Q${(island.x + next.x) / 2}% ${Math.min(island.y, next.y) - 10}% ${next.x}% ${next.y}%`}
                fill="none"
                stroke="hsl(42 90% 55% / 0.3)"
                strokeWidth="2"
                strokeDasharray="8 4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: i * 0.5 }}
              />
            );
          })}
        </svg>

        {/* Ship traveling animation */}
        <motion.div
          className="absolute z-30 pointer-events-none"
          initial={{ left: "10%", top: "60%" }}
          animate={{
            left: hoveredIsland ? `${islands.find(i => i.id === hoveredIsland)?.x}%` : "10%",
            top: hoveredIsland ? `${islands.find(i => i.id === hoveredIsland)?.y}%` : "60%",
          }}
          transition={{ duration: 1.5, type: "spring" }}
          style={{ transform: "translate(-50%, -50%)" }}
        >
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [-3, 3, -3] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <svg width="60" height="50" viewBox="0 0 60 50">
              <path d="M5 35 L15 42 L45 42 L55 35 L50 35 L45 30 L15 30 L10 35 Z" fill="hsl(25 50% 30%)" stroke="hsl(42 90% 55%)" strokeWidth="1" />
              <rect x="27" y="8" width="3" height="25" fill="hsl(25 50% 35%)" />
              <path d="M12 10 L28 5 L28 28 L12 25 Z" fill="hsl(45 30% 95%)" stroke="hsl(42 90% 55%)" strokeWidth="0.5" />
              <motion.path
                d="M28 5 L45 10 L28 18 Z"
                fill="hsl(0 80% 45%)"
                animate={{ d: ["M28 5 L45 10 L28 18 Z", "M28 5 L42 11 L28 18 Z"] }}
                transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
              />
            </svg>
          </motion.div>
        </motion.div>

        {/* Islands */}
        {islands.map((island, index) => {
          const Icon = island.icon;
          const isHovered = hoveredIsland === island.id;
          const sizeClasses = {
            small: "w-20 h-20",
            medium: "w-28 h-28",
            large: "w-36 h-36",
          };

          return (
            <motion.div
              key={island.id}
              className="absolute cursor-pointer"
              style={{
                left: `${island.x}%`,
                top: `${island.y}%`,
                transform: "translate(-50%, -50%)",
              }}
              initial={{ opacity: 0, scale: 0, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.2, type: "spring" }}
              onMouseEnter={() => setHoveredIsland(island.id)}
              onMouseLeave={() => setHoveredIsland(null)}
              onClick={() => handleIslandClick(island)}
            >
              {/* Island Glow */}
              <motion.div
                className={`absolute inset-0 rounded-full bg-gradient-to-br ${island.color} blur-2xl opacity-30`}
                animate={isHovered ? { scale: 1.5, opacity: 0.5 } : { scale: 1, opacity: 0.3 }}
              />

              {/* Island Base */}
              <motion.div
                className={`relative ${sizeClasses[island.size]} flex flex-col items-center justify-center`}
                animate={isHovered ? { y: -10 } : { y: 0 }}
                transition={{ type: "spring" }}
              >
                {/* Island Shape */}
                <div className={`relative ${sizeClasses[island.size]}`}>
                  <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl">
                    {/* Island body */}
                    <ellipse cx="50" cy="70" rx="45" ry="25" fill="hsl(35 60% 40%)" />
                    <ellipse cx="50" cy="65" rx="40" ry="22" fill="hsl(35 50% 50%)" />
                    {/* Grass top */}
                    <ellipse cx="50" cy="55" rx="35" ry="20" fill="hsl(120 40% 35%)" />
                    <ellipse cx="50" cy="50" rx="30" ry="18" fill="hsl(120 45% 40%)" />
                    {/* Trees */}
                    <circle cx="35" cy="40" r="10" fill="hsl(120 50% 30%)" />
                    <circle cx="55" cy="35" r="12" fill="hsl(120 50% 35%)" />
                    <circle cx="65" cy="45" r="8" fill="hsl(120 50% 30%)" />
                  </svg>

                  {/* Icon Overlay */}
                  <motion.div
                    className={`absolute inset-0 flex items-center justify-center`}
                    animate={isHovered ? { scale: 1.2 } : { scale: 1 }}
                  >
                    <div className="w-12 h-12 rounded-full bg-card/90 backdrop-blur flex items-center justify-center border-2 border-primary shadow-lg">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </motion.div>
                </div>

                {/* Island Label */}
                <motion.div
                  className="absolute -bottom-16 left-1/2 -translate-x-1/2 text-center whitespace-nowrap"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 + index * 0.2 }}
                >
                  <motion.div
                    className={`px-4 py-2 rounded-lg transition-all ${
                      isHovered ? "card-glass anime-border" : "bg-transparent"
                    }`}
                  >
                    <p className="font-display text-sm text-primary tracking-wider">{island.name}</p>
                    <p className="text-xs text-muted-foreground">{island.subtitle}</p>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Ripple Effect on Hover */}
              {isHovered && (
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-primary/50"
                  initial={{ scale: 1, opacity: 1 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 1, repeat: Infinity }}
                  style={{ transform: "translate(-50%, -50%)" }}
                />
              )}
            </motion.div>
          );
        })}

        {/* Decorative sea creatures */}
        <motion.div
          className="absolute bottom-20 left-[20%] text-4xl opacity-30"
          animate={{ y: [0, -20, 0], x: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        >
          🐋
        </motion.div>
        <motion.div
          className="absolute bottom-32 right-[25%] text-3xl opacity-20"
          animate={{ y: [0, -15, 0], x: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
        >
          🦈
        </motion.div>
      </div>

      {/* Selected Island Transition */}
      {selectedIsland && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-background flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring" }}
            className="text-center"
          >
            <selectedIsland.icon className="w-20 h-20 text-primary mx-auto mb-4" />
            <h2 className="font-display text-4xl text-gradient-gold">{selectedIsland.name}</h2>
            <p className="text-muted-foreground mt-2">Arriving at destination...</p>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default WorldMap;