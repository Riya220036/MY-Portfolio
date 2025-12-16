import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Sword, Code, Palette, Box, Terminal, Sparkles, Zap, Target, TrendingUp } from "lucide-react";

const SkillsPage = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [activeCategory, setActiveCategory] = useState(0);

  const skillCategories = [
    {
      id: "frontend",
      name: "OBSERVATION HAKI",
      subtitle: "Frontend Mastery",
      icon: Code,
      color: "from-blue-500 to-cyan-400",
      bgGlow: "bg-blue-500/20",
      description: "The ability to sense and understand the digital realm",
      skills: [
        { name: "HTML5", level: 95, detail: "Semantic markup, accessibility" },
        { name: "CSS3 / SCSS", level: 92, detail: "Animations, Grid, Flexbox" },
        { name: "JavaScript", level: 90, detail: "ES6+, Async, DOM" },
        { name: "TypeScript", level: 85, detail: "Type safety, interfaces" },
        { name: "React", level: 88, detail: "Hooks, Context, Redux" },
        { name: "Next.js", level: 80, detail: "SSR, API routes" },
      ],
    },
    {
      id: "design",
      name: "ARMAMENT HAKI",
      subtitle: "Design Powers",
      icon: Palette,
      color: "from-pink-500 to-purple-500",
      bgGlow: "bg-pink-500/20",
      description: "Infusing creations with visual strength",
      skills: [
        { name: "Figma", level: 88, detail: "Prototyping, components" },
        { name: "Prototyping — Wix Studio", level: 80, detail: "Rapid visual prototyping" },
        { name: "Adobe Photoshop", level: 78, detail: "Raster editing & compositing" },
        { name: "UI Design", level: 85, detail: "Visual hierarchy, spacing" },
        { name: "UX Design", level: 82, detail: "User research, wireframes" },
        { name: "Tailwind CSS", level: 92, detail: "Utility-first, responsive" },
        { name: "Framer Motion", level: 80, detail: "Complex animations" },
        { name: "Responsive Design", level: 90, detail: "Mobile-first approach" },
      ],
    },
    {
      id: "advanced",
      name: "CONQUEROR'S HAKI",
      subtitle: "Advanced Techniques",
      icon: Box,
      color: "from-primary to-accent",
      bgGlow: "bg-primary/20",
      description: "The rare ability to dominate the 3D realm",
      skills: [
        { name: "Three.js", level: 72, detail: "3D scenes, shaders" },
        { name: "React Three Fiber", level: 70, detail: "React + 3D" },
        { name: "GSAP", level: 78, detail: "Advanced animations" },
        { name: "WebGL", level: 65, detail: "Low-level graphics" },
        { name: "Excel / Power BI", level: 68, detail: "Data analysis & dashboards" },
        { name: "Canvas API", level: 75, detail: "2D graphics, games" },
      ],
    },
    {
      id: "tools",
      name: "EQUIPMENT",
      subtitle: "Tools & Workflow",
      icon: Terminal,
      color: "from-green-500 to-emerald-400",
      bgGlow: "bg-green-500/20",
      description: "Essential gear for every adventure",
      skills: [
        { name: "Git / GitHub", level: 88, detail: "Version control, CI/CD" },
         { name: "MongoDB", level: 80, detail: "NoSQL database" },
        { name: "VS Code", level: 95, detail: "Extensions, shortcuts" },
        { name: "ChatGPT", level: 90, detail: "AI assistant for ideation & code" },
        { name: "Blackbox", level: 85, detail: "AI code tools" },
        { name: "Gemini", level: 85, detail: "Multimodal AI assistant" },
        { name: "Vite", level: 85, detail: "Fast build tool" },
        { name: "REST APIs", level: 85, detail: "Fetch, Axios" },
        { name: "Firebase", level: 75, detail: "Auth, Firestore" },
      ],
    },
  ];

  const currentCategory = skillCategories[activeCategory];
  const totalPower = Math.round(
    currentCategory.skills.reduce((sum, s) => sum + s.level, 0) / currentCategory.skills.length
  );

  return (
    <div ref={ref} className="min-h-screen pt-24 pb-32 px-4 bg-gradient-to-b from-background via-card/20 to-background overflow-hidden">
      {/* Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/20 rounded-full"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.5, 1] }}
            transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <p className="text-secondary font-display text-lg tracking-[0.4em] mb-2">TRAINING GROUNDS</p>
          <h1 className="font-display text-5xl md:text-7xl text-gradient-gold mb-4">POWER SYSTEM</h1>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-primary" />
            <Sword className="w-6 h-6 text-primary" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-primary" />
          </div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Years of training have unlocked these powerful abilities. Each skill represents 
            countless hours of practice and real-world battles.
          </p>
        </motion.div>

        {/* Category Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {skillCategories.map((cat, index) => {
            const Icon = cat.icon;
            const isActive = activeCategory === index;
            return (
              <motion.button
                key={cat.id}
                onClick={() => setActiveCategory(index)}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                className={`relative p-6 rounded-2xl transition-all overflow-hidden ${
                  isActive ? "anime-border" : "card-glass hover:border-primary/30"
                }`}
              >
                {/* Background Glow */}
                <motion.div
                  className={`absolute inset-0 ${cat.bgGlow} opacity-0 blur-xl`}
                  animate={isActive ? { opacity: 0.5 } : { opacity: 0 }}
                />

                <div className="relative">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center mx-auto mb-3`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className={`font-display text-sm tracking-wider ${isActive ? "text-primary" : "text-foreground"}`}>
                    {cat.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">{cat.subtitle}</p>
                </div>

                {isActive && (
                  <motion.div
                    layoutId="activeSkillCategory"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-full"
                  />
                )}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Skills Display */}
        <motion.div
          key={currentCategory.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="grid lg:grid-cols-[1fr_300px] gap-8"
        >
          {/* Skills Grid */}
          <div className="card-glass rounded-2xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${currentCategory.color} flex items-center justify-center`}>
                <currentCategory.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-display text-2xl text-primary">{currentCategory.name}</h2>
                <p className="text-muted-foreground text-sm">{currentCategory.description}</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {currentCategory.skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <p className="font-display text-foreground">{skill.name}</p>
                      <p className="text-xs text-muted-foreground">{skill.detail}</p>
                    </div>
                    <span className={`font-display text-lg bg-gradient-to-r ${currentCategory.color} bg-clip-text text-transparent`}>
                      {skill.level}
                    </span>
                  </div>
                  
                  <div className="h-3 bg-muted rounded-full overflow-hidden relative">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${currentCategory.color} rounded-full`}
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                    />
                    {/* Shine Effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      initial={{ x: "-100%" }}
                      animate={{ x: "200%" }}
                      transition={{ duration: 2, delay: 1 + index * 0.1, repeat: Infinity, repeatDelay: 3 }}
                    />
                  </div>

                  {/* Level Indicator */}
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-2 h-2 rounded-full ${
                          i < Math.floor(skill.level / 20) ? `bg-gradient-to-r ${currentCategory.color}` : "bg-muted"
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Stats Panel */}
          <div className="space-y-6">
            {/* Total Power */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card-glass rounded-2xl p-6 text-center anime-border"
            >
              <Sparkles className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-sm text-muted-foreground mb-1">TOTAL POWER</p>
              <motion.p
                key={totalPower}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="font-display text-5xl text-gradient-gold"
              >
                {totalPower}%
              </motion.p>
              
              {/* Power Ring */}
              <div className="mt-4 relative w-24 h-24 mx-auto">
                <svg className="w-full h-full -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    fill="none"
                    stroke="hsl(var(--muted))"
                    strokeWidth="8"
                  />
                  <motion.circle
                    cx="48"
                    cy="48"
                    r="40"
                    fill="none"
                    stroke="url(#powerGradient)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 40}`}
                    initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - totalPower / 100) }}
                    transition={{ duration: 1.5 }}
                  />
                  <defs>
                    <linearGradient id="powerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" />
                      <stop offset="100%" stopColor="hsl(var(--accent))" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
              </div>
            </motion.div>

            {/* Quick Stats */}
            <div className="space-y-3">
              <div className="card-glass rounded-xl p-4 flex items-center gap-4">
                <Target className="w-8 h-8 text-accent" />
                <div>
                  <p className="text-xs text-muted-foreground">SKILLS MASTERED</p>
                  <p className="font-display text-xl text-accent">24</p>
                </div>
              </div>
              <div className="card-glass rounded-xl p-4 flex items-center gap-4">
                <TrendingUp className="w-8 h-8 text-green-400" />
                <div>
                  <p className="text-xs text-muted-foreground">GROWTH RATE</p>
                  <p className="font-display text-xl text-green-400">+15%</p>
                </div>
              </div>
            </div>

            {/* Currently Learning */}
            <div className="card-glass rounded-xl p-4">
              <p className="text-xs text-muted-foreground mb-3">CURRENTLY TRAINING</p>
              <div className="space-y-2">
                {["MERN Stack", "Databases (MongoDB)", "Machine Learning"].map((skill) => (
                  <div key={skill} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span className="text-sm text-foreground">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SkillsPage;