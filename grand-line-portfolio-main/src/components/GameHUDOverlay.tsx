import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { Home, Map, User, Scroll, Sword, MessageCircle, Heart, Zap, Coins } from "lucide-react";

const GameHUDOverlay = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, path: "/", label: "Menu" },
    { icon: Map, path: "/world-map", label: "Map" },
    { icon: User, path: "/character", label: "Character" },
    { icon: Sword, path: "/skills", label: "Skills" },
    { icon: Scroll, path: "/quests", label: "Quests" },
    { icon: MessageCircle, path: "/contact", label: "Contact" },
  ];

  // Don't show on main menu
  if (location.pathname === "/") return null;

  return (
    <>
      {/* Top HUD Bar */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 p-4"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Player Stats */}
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate("/character")}
              className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent p-0.5 cursor-pointer"
            >
              <div className="w-full h-full rounded-xl bg-card flex items-center justify-center font-display text-2xl text-primary">
                A
              </div>
            </motion.div>

            {/* Stats Bars */}
            <div className="hidden md:block space-y-1">
              {/* HP Bar */}
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-500" />
                <div className="w-32 h-3 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-red-500 to-red-400"
                    initial={{ width: 0 }}
                    animate={{ width: "85%" }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">85/100</span>
              </div>
              {/* XP Bar */}
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                <div className="w-32 h-3 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary to-gold-glow"
                    initial={{ width: 0 }}
                    animate={{ width: "65%" }}
                    transition={{ duration: 1, delay: 0.7 }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">LV.12</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="card-glass rounded-xl px-2 py-1 flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <motion.button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative p-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-primary/20 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {isActive && (
                    <motion.div
                      layoutId="activeHudNav"
                      className="absolute inset-0 rounded-lg border border-primary/50"
                      transition={{ type: "spring", bounce: 0.2 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </nav>

          {/* Currency/Stats */}
          <div className="hidden md:flex items-center gap-4">
            <div className="card-glass rounded-lg px-4 py-2 flex items-center gap-2">
              <Coins className="w-5 h-5 text-primary" />
              <span className="font-display text-primary">12,450</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Quick Actions (Mobile) */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 left-0 right-0 z-50 p-4 md:hidden"
      >
        <div className="card-glass rounded-2xl p-2 flex justify-around">
          {navItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`p-3 rounded-xl transition-colors ${
                  isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                }`}
              >
                <Icon className="w-6 h-6" />
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Corner Decorations */}
      <div className="fixed top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-primary/20 pointer-events-none z-40" />
      <div className="fixed top-4 right-4 w-12 h-12 border-r-2 border-t-2 border-primary/20 pointer-events-none z-40" />
    </>
  );
};

export default GameHUDOverlay;