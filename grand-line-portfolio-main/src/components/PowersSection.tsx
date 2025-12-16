import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Zap, Palette, Code, Box, Sparkles } from "lucide-react";

const PowersSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skillCategories = [
    {
      name: "OBSERVATION HAKI",
      subtitle: "Frontend Mastery",
      icon: Code,
      color: "primary",
      skills: [
        { name: "HTML/CSS", level: 95 },
        { name: "JavaScript", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "React", level: 88 },
        { name: "Next.js", level: 80 },
      ],
    },
    {
      name: "ARMAMENT HAKI",
      subtitle: "Design Powers",
      icon: Palette,
      color: "accent",
      skills: [
        { name: "Figma", level: 85 },
        { name: "Prototyping", level: 80 },
        { name: "Adobe Photoshop", level: 78 },
        { name: "UI/UX Design", level: 82 },
        { name: "Tailwind CSS", level: 92 },
        { name: "Framer Motion", level: 78 },
        { name: "Responsive Design", level: 90 },
        { name: "Wix Studio", level: 85 },
      ],
    },
    {
      name: "CONQUEROR'S HAKI",
      subtitle: "Advanced Techniques",
      icon: Box,
      color: "secondary",
      skills: [
        { name: "Three.js", level: 70 },
        { name: "GSAP", level: 75 },
        { name: "WebGL", level: 78 },
        { name: "Excel", level: 78 },
        { name: "Git/GitHub", level: 85 },
        { name: "PowerBI", level: 85 },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="powers"
      ref={ref}
      className="relative min-h-screen py-32 px-4 bg-gradient-to-b from-background via-muted/20 to-background"
    >
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-16 relative z-10"
      >
        <p className="text-secondary font-display text-lg tracking-[0.3em] mb-2">
          CHAPTER TWO
        </p>
        <h2 className="font-display text-5xl md:text-7xl text-gradient-gold mb-4">
          POWER SYSTEM
        </h2>
        <div className="flex items-center justify-center gap-4">
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-primary" />
          <Zap className="w-6 h-6 text-primary" />
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-primary" />
        </div>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
          Years of training have unlocked these powerful abilities. 
          Each skill represents countless hours of practice and real-world application.
        </p>
      </motion.div>

      {/* Equipment / Tools */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="max-w-4xl mx-auto mt-12 text-center"
      >
        <h3 className="font-display text-2xl text-primary mb-6">EQUIPMENT & AI TOOLS</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            { label: "ChatGPT", desc: "AI Assistant" },
            { label: "Blackbox", desc: "AI Code Tools" },
            { label: "Gemini", desc: "Multimodal AI" },
          ].map((tool) => (
            <motion.div
              key={tool.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1.5 }}
              className="card-glass px-6 py-3 rounded-full flex flex-col items-center gap-1 cursor-default"
            >
              <span className="text-sm font-display text-foreground">{tool.label}</span>
              <span className="text-xs text-muted-foreground">{tool.desc}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8"
      >
        {skillCategories.map((category, catIndex) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={category.name}
              variants={cardVariants}
              className="card-glass rounded-2xl p-6 relative overflow-hidden group"
              style={{
                animationDelay: `${catIndex * 0.2}s`,
              }}
            >
              {/* Glow Effect */}
              <div
                className={`absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-20 transition-opacity group-hover:opacity-40 ${
                  category.color === "primary"
                    ? "bg-primary"
                    : category.color === "accent"
                    ? "bg-accent"
                    : "bg-secondary"
                }`}
              />

              {/* Header */}
              <div className="relative mb-6">
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
                    category.color === "primary"
                      ? "bg-primary/20 text-primary"
                      : category.color === "accent"
                      ? "bg-accent/20 text-accent"
                      : "bg-secondary/20 text-secondary"
                  }`}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-display text-xl text-foreground tracking-wider">
                  {category.name}
                </h3>
                <p className="text-sm text-muted-foreground">{category.subtitle}</p>
              </div>

              {/* Skills */}
              <div className="space-y-4 relative">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + catIndex * 0.2 + skillIndex * 0.1 }}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className="relative"
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-foreground/90">{skill.name}</span>
                      <span
                        className={`text-xs font-display ${
                          category.color === "primary"
                            ? "text-primary"
                            : category.color === "accent"
                            ? "text-accent"
                            : "text-secondary"
                        }`}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${
                          category.color === "primary"
                            ? "bg-gradient-to-r from-primary to-gold-glow"
                            : category.color === "accent"
                            ? "bg-gradient-to-r from-accent to-primary"
                            : "bg-gradient-to-r from-secondary to-ocean-light"
                        }`}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{
                          duration: 1,
                          delay: 0.8 + catIndex * 0.2 + skillIndex * 0.1,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                    {hoveredSkill === skill.name && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute -right-2 -top-2"
                      >
                        <Sparkles className="w-4 h-4 text-primary" />
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Total Power */}
              <div className="mt-6 pt-4 border-t border-border/50">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Power</span>
                  <span className="font-display text-lg text-primary">
                    {Math.round(
                      category.skills.reduce((acc, s) => acc + s.level, 0) /
                        category.skills.length
                    )}
                    %
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Interests / Passive Traits */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1 }}
        className="max-w-4xl mx-auto mt-20 text-center"
      >
        <h3 className="font-display text-2xl text-primary mb-6">PASSIVE TRAITS</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            { emoji: "🎨", label: "Illustration" },
            { emoji: "🎮", label: "Gaming" },
            { emoji: "🎵", label: "Music" },
            { emoji: "✈️", label: "Travel" },
            { emoji: "📚", label: "Manga" },
            { emoji: "☕", label: "Coffee" },
          ].map((trait, index) => (
            <motion.div
              key={trait.label}
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1.2 + index * 0.1 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="card-glass px-6 py-3 rounded-full flex items-center gap-2 cursor-default"
            >
              <span className="text-xl">{trait.emoji}</span>
              <span className="text-sm text-foreground">{trait.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default PowersSection;