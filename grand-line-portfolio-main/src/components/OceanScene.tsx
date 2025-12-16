import { motion } from "framer-motion";

const OceanScene = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Sky Gradient */}
      <div className="absolute inset-0 bg-ocean-gradient" />
      
      {/* Stars */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-foreground/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 40}%`,
            }}
            animate={{
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Moon */}
      <motion.div
        className="absolute top-20 right-20 w-24 h-24 rounded-full bg-gradient-to-br from-foam to-foreground/50"
        style={{
          boxShadow: "0 0 60px hsl(180 30% 90% / 0.3), 0 0 120px hsl(180 30% 90% / 0.1)",
        }}
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Clouds */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-foreground/5 rounded-full blur-xl"
          style={{
            width: `${150 + Math.random() * 200}px`,
            height: `${50 + Math.random() * 50}px`,
            top: `${10 + i * 8}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, 100, 0],
          }}
          transition={{
            duration: 30 + i * 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* Ocean Waves */}
      <div className="absolute bottom-0 left-0 right-0 h-1/2">
        <svg
          className="absolute bottom-0 w-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          style={{ height: "100%" }}
        >
          <motion.path
            fill="hsl(200 70% 25%)"
            fillOpacity="0.6"
            d="M0,160L48,170.7C96,181,192,203,288,192C384,181,480,139,576,138.7C672,139,768,181,864,197.3C960,213,1056,203,1152,176C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            animate={{
              d: [
                "M0,160L48,170.7C96,181,192,203,288,192C384,181,480,139,576,138.7C672,139,768,181,864,197.3C960,213,1056,203,1152,176C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,192L48,181.3C96,171,192,149,288,160C384,171,480,213,576,213.3C672,213,768,171,864,149.3C960,128,1056,128,1152,149.3C1248,171,1344,213,1392,234.7L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              ],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
          <motion.path
            fill="hsl(210 80% 15%)"
            fillOpacity="0.8"
            d="M0,224L48,213.3C96,203,192,181,288,186.7C384,192,480,224,576,234.7C672,245,768,235,864,213.3C960,192,1056,160,1152,165.3C1248,171,1344,213,1392,234.7L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            animate={{
              d: [
                "M0,224L48,213.3C96,203,192,181,288,186.7C384,192,480,224,576,234.7C672,245,768,235,864,213.3C960,192,1056,160,1152,165.3C1248,171,1344,213,1392,234.7L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,256L48,245.3C96,235,192,213,288,218.7C384,224,480,256,576,266.7C672,277,768,267,864,245.3C960,224,1056,192,1152,186.7C1248,181,1344,203,1392,213.3L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              ],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        </svg>
      </div>

      {/* Ship Silhouette */}
      <motion.div
        className="absolute bottom-32 left-1/2 -translate-x-1/2"
        animate={{
          y: [0, -15, 0],
          rotate: [0, 2, 0, -2, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg width="120" height="100" viewBox="0 0 120 100" fill="none">
          {/* Hull */}
          <path
            d="M10 70 L30 85 L90 85 L110 70 L100 70 L90 60 L30 60 L20 70 Z"
            fill="hsl(25 40% 25%)"
            stroke="hsl(42 90% 55%)"
            strokeWidth="1"
          />
          {/* Mast */}
          <rect x="55" y="15" width="4" height="50" fill="hsl(25 40% 30%)" />
          {/* Sail */}
          <path
            d="M30 20 L57 15 L57 55 L30 50 Z"
            fill="hsl(45 20% 90%)"
            stroke="hsl(42 90% 55%)"
            strokeWidth="0.5"
          />
          {/* Flag */}
          <motion.path
            d="M57 15 L80 20 L57 30 Z"
            fill="hsl(0 80% 50%)"
            animate={{
              d: [
                "M57 15 L80 20 L57 30 Z",
                "M57 15 L78 22 L57 30 Z",
                "M57 15 L80 20 L57 30 Z",
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          {/* Skull on flag */}
          <circle cx="68" cy="22" r="3" fill="hsl(45 20% 90%)" />
        </svg>
      </motion.div>

      {/* Distant Islands */}
      <div className="absolute bottom-40 left-10 opacity-30">
        <svg width="100" height="50" viewBox="0 0 100 50">
          <path d="M0 50 Q25 10 50 30 Q75 10 100 50 Z" fill="hsl(150 30% 25%)" />
        </svg>
      </div>
      <div className="absolute bottom-36 right-20 opacity-20">
        <svg width="80" height="40" viewBox="0 0 80 40">
          <path d="M0 40 Q20 5 40 25 Q60 5 80 40 Z" fill="hsl(150 30% 20%)" />
        </svg>
      </div>
    </div>
  );
};

export default OceanScene;