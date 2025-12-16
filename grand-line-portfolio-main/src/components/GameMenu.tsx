import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Play, User, Map, Scroll, Sword, MessageCircle, Settings, Volume2, VolumeX } from "lucide-react";

const GameMenu = () => {
  const navigate = useNavigate();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  const menuItems = [
    { id: "start", label: "START JOURNEY", icon: Play, path: "/world-map", description: "Begin your adventure" },
    { id: "character", label: "CHARACTER", icon: User, path: "/character", description: "View your profile" },
    { id: "quests", label: "QUEST LOG", icon: Scroll, path: "/quests", description: "Browse your projects" },
    { id: "skills", label: "ABILITIES", icon: Sword, path: "/skills", description: "Check your powers" },
    { id: "contact", label: "DEN DEN MUSHI", icon: MessageCircle, path: "/contact", description: "Send a message" },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Ocean Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-sky-gradient-start via-ocean-surface to-ocean-deep" />
        
        {/* Animated Waves */}
        <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 400" preserveAspectRatio="none" style={{ height: "50%" }}>
          <motion.path
            fill="hsl(200 70% 20% / 0.5)"
            animate={{
              d: [
                "M0,200 C360,300 720,100 1080,200 C1260,250 1380,200 1440,200 L1440,400 L0,400 Z",
                "M0,250 C360,150 720,300 1080,200 C1260,150 1380,250 1440,200 L1440,400 L0,400 Z",
              ],
            }}
            transition={{ duration: 6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          />
          <motion.path
            fill="hsl(210 80% 15% / 0.7)"
            animate={{
              d: [
                "M0,280 C240,350 480,250 720,300 C960,350 1200,280 1440,300 L1440,400 L0,400 Z",
                "M0,320 C240,270 480,350 720,280 C960,250 1200,320 1440,280 L1440,400 L0,400 Z",
              ],
            }}
            transition={{ duration: 5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          />
          <motion.path
            fill="hsl(210 80% 10%)"
            animate={{
              d: [
                "M0,340 C180,380 360,340 540,360 C720,380 900,340 1080,360 C1260,380 1380,340 1440,360 L1440,400 L0,400 Z",
                "M0,360 C180,340 360,380 540,340 C720,360 900,380 1080,340 C1260,360 1380,380 1440,340 L1440,400 L0,400 Z",
              ],
            }}
            transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          />
        </svg>

        {/* Floating Ship */}
        <motion.div
          className="absolute bottom-[25%] left-1/2 -translate-x-1/2"
          animate={{
            y: [0, -20, 0],
            rotate: [-2, 2, -2],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="200" height="180" viewBox="0 0 200 180" className="drop-shadow-2xl">
            {/* Hull */}
            <path d="M20 120 L50 150 L150 150 L180 120 L170 120 L150 100 L50 100 L30 120 Z" fill="hsl(25 50% 30%)" stroke="hsl(42 90% 55%)" strokeWidth="2" />
            {/* Deck Details */}
            <rect x="60" y="90" width="80" height="15" fill="hsl(25 40% 25%)" />
            {/* Mast */}
            <rect x="95" y="20" width="10" height="85" fill="hsl(25 50% 35%)" />
            {/* Main Sail */}
            <motion.path
              d="M40 30 L100 15 L100 90 L40 80 Z"
              fill="hsl(45 30% 95%)"
              stroke="hsl(42 90% 55%)"
              strokeWidth="1"
              animate={{ d: ["M40 30 L100 15 L100 90 L40 80 Z", "M45 28 L100 15 L100 90 L45 82 Z"] }}
              transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            />
            {/* Jolly Roger */}
            <circle cx="70" cy="55" r="12" fill="hsl(0 0% 10%)" />
            <circle cx="66" cy="52" r="2" fill="hsl(45 30% 95%)" />
            <circle cx="74" cy="52" r="2" fill="hsl(45 30% 95%)" />
            <path d="M66 60 Q70 65 74 60" stroke="hsl(45 30% 95%)" fill="none" strokeWidth="1.5" />
            {/* Flag */}
            <motion.path
              d="M100 15 L140 25 L100 40 Z"
              fill="hsl(0 80% 45%)"
              animate={{ d: ["M100 15 L140 25 L100 40 Z", "M100 15 L135 28 L100 40 Z"] }}
              transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
            />
            {/* Crow's Nest */}
            <rect x="85" y="15" width="30" height="8" fill="hsl(25 40% 30%)" rx="2" />
          </svg>
        </motion.div>

        {/* Stars */}
        {[...Array(60)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-foreground/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 40}%`,
            }}
            animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.2, 1] }}
            transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
          />
        ))}

        {/* Moon */}
        <motion.div
          className="absolute top-16 right-16 w-28 h-28 rounded-full"
          style={{
            background: "radial-gradient(circle at 30% 30%, hsl(45 30% 95%), hsl(45 20% 80%))",
            boxShadow: "0 0 80px hsl(45 30% 90% / 0.3), 0 0 150px hsl(45 30% 90% / 0.15)",
          }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      {/* Main Menu Container */}
      <div className="relative z-10 min-h-screen flex">
        {/* Left Side - Title & Art */}
        <div className="flex-1 flex flex-col justify-center items-center px-8">
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-center"
          >
            {/* Game Logo */}
            <motion.div
              className="mb-6"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              <div className="w-24 h-24 mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full opacity-20 blur-xl" />
                <div className="absolute inset-2 border-2 border-primary rounded-full flex items-center justify-center">
                  <span className="text-4xl">⚓</span>
                </div>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-secondary font-display text-xl tracking-[0.5em] mb-2"
            >
              THE GRAND LINE OF
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, type: "spring" }}
              className="font-display text-7xl md:text-9xl tracking-wide mb-4"
            >
              <span className="text-gradient-gold drop-shadow-[0_0_30px_rgba(246,196,83,0.3)]">
                YOUR NAME
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 1.2 }}
              className="flex items-center justify-center gap-4 mb-6"
            >
              <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
              <span className="text-accent font-display tracking-[0.3em] text-lg">PORTFOLIO</span>
              <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              className="text-muted-foreground max-w-md mx-auto"
            >
              A Frontend Adventurer sailing through the vast ocean of code, 
              seeking the legendary treasure of perfect user experience.
            </motion.p>
          </motion.div>
        </div>

        {/* Right Side - Menu */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="w-full md:w-[400px] flex flex-col justify-center p-8"
        >
          <div className="card-glass rounded-2xl p-6 backdrop-blur-xl border border-primary/20">
            <h2 className="font-display text-2xl text-primary mb-6 text-center tracking-wider">
              MAIN MENU
            </h2>

            <div className="space-y-3">
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                const isHovered = hoveredItem === item.id;
                
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    onMouseEnter={() => setHoveredItem(item.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                    onClick={() => navigate(item.path)}
                    className={`w-full p-4 rounded-xl flex items-center gap-4 transition-all duration-300 relative overflow-hidden group ${
                      isHovered 
                        ? "bg-primary/20 border-primary/50" 
                        : "bg-muted/30 border-transparent hover:bg-muted/50"
                    } border`}
                  >
                    {/* Hover Glow */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0"
                      initial={{ x: "-100%" }}
                      animate={isHovered ? { x: "100%" } : { x: "-100%" }}
                      transition={{ duration: 0.6 }}
                    />

                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all ${
                      isHovered ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    
                    <div className="text-left flex-1">
                      <p className={`font-display tracking-wider transition-colors ${
                        isHovered ? "text-primary" : "text-foreground"
                      }`}>
                        {item.label}
                      </p>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>

                    <motion.div
                      animate={isHovered ? { x: 5 } : { x: 0 }}
                      className="text-primary"
                    >
                      →
                    </motion.div>
                  </motion.button>
                );
              })}
            </div>

            {/* Settings Row */}
            <div className="flex justify-center gap-4 mt-6 pt-4 border-t border-border/50">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <Volume2 className="w-5 h-5 text-primary" />
                )}
              </button>
              <button className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <Settings className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
          </div>

          {/* Version */}
          <p className="text-center text-xs text-muted-foreground/50 mt-4">
            v1.0.0 • © 2024 Your Name
          </p>
        </motion.div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-6 left-6 w-20 h-20 border-l-2 border-t-2 border-primary/20" />
      <div className="absolute top-6 right-6 w-20 h-20 border-r-2 border-t-2 border-primary/20" />
      <div className="absolute bottom-6 left-6 w-20 h-20 border-l-2 border-b-2 border-primary/20" />
      <div className="absolute bottom-6 right-6 w-20 h-20 border-r-2 border-b-2 border-primary/20" />
    </div>
  );
};

export default GameMenu;