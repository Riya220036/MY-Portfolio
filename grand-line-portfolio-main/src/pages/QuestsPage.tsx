import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Scroll, Star, ExternalLink, Github, Award, Filter, Search, X } from "lucide-react";

interface Project {
  id: number;
  name: string;
  description: string;
  longDescription: string;
  difficulty: number;
  tools: string[];
  status: "COMPLETED" | "IN PROGRESS" | "LEGENDARY";
  type: "MAIN QUEST" | "SIDE QUEST" | "LEGENDARY";
  category: string;
  image: string;
  link?: string;
  github?: string;
  reward: string;
  xp: number;
  featured: boolean;
}

const QuestsPage = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [selectedQuest, setSelectedQuest] = useState<Project | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const projects: Project[] = [
    {
      id: 1,
      name: "Homify — House Price Prediction System",
      description: "House price prediction system using data-driven models",
      longDescription: "A full-stack system that ingests housing datasets, trains regression and ensemble models, and exposes predictions via a React frontend with visualization dashboards. Role: Full Stack Developer, UI/UX Designer, Technical Writer. Duration: 3 Months.",
      difficulty: 5,
      tools: ["Python", "scikit-learn", "Pandas", "React"],
      status: "COMPLETED",
      type: "MAIN QUEST",
      category: "Data Science",
      image: "🏠",
      link: "#",
      github: "https://github.com/Riya220036",
      reward: "ML & Full-Stack",
      xp: 600,
      featured: true,
    },
    {
      id: 2,
      name: "BusBeeTrack — Bus Management & Tracking",
      description: "Bus management and real-time tracking platform",
      longDescription: "A platform providing route management, live vehicle tracking, ETA calculation, and admin dashboards. Built with real-time messaging and mapping integrations. Role: Full Stack Developer, UI/UX Designer, Technical Writer. Duration: 3 Months.",
      difficulty: 4,
      tools: ["React", "Node.js", "Socket.IO", "Postgres"],
      status: "COMPLETED",
      type: "MAIN QUEST",
      category: "Web App",
      image: "🚌",
      link: "#",
      reward: "Realtime Systems",
      xp: 500,
      featured: false,
    },
    {
      id: 3,
      name: "Drishti — AI-Based Smart Surveillance",
      description: "AI surveillance with object detection, alerts and analytics",
      longDescription: "An ongoing system leveraging computer vision models for detection, tracking, alerting, and analytics dashboards. Focus on accuracy, privacy, and usability. Role: Full Stack Developer, UI/UX Designer, Technical Writer. Duration: Ongoing.",
      difficulty: 5,
      tools: ["Python", "TensorFlow", "OpenCV", "React"],
      status: "IN PROGRESS",
      type: "MAIN QUEST",
      category: "AI/ML",
      image: "👁️",
      link: "#",
      reward: "Computer Vision",
      xp: 700,
      featured: true,
    },
    {
      id: 4,
      name: "Attendify — Smart Curriculum & Attendance",
      description: "Smart attendance and curriculum platform (MVP)",
      longDescription: "A rapid MVP delivering attendance capture, scheduling, and basic analytics. Designed for quick deployment and classroom ease-of-use. Role: Full Stack Developer, UI/UX Designer, Technical Writer. Duration: 3 Days.",
      difficulty: 3,
      tools: ["React", "Firebase", "TypeScript"],
      status: "COMPLETED",
      type: "SIDE QUEST",
      category: "Education",
      image: "🎓",
      link: "#",
      reward: "Rapid MVP",
      xp: 200,
      featured: true,
    },
    {
      id: 5,
      name: "Cultural Storytelling Platform",
      description: "Interactive platform showcasing Indian culture through storytelling",
      longDescription: "A creative platform combining narrative, visuals, and interactive layouts to present cultural stories. Emphasis on accessibility and visual storytelling. Role: Full Stack Developer, UI/UX Designer, Technical Writer.",
      difficulty: 4,
      tools: ["React", "Tailwind", "Headless CMS"],
      status: "COMPLETED",
      type: "MAIN QUEST",
      category: "Creative",
      image: "📖",
      link: "#",
      reward: "Creative Design",
      xp: 450,
      featured: false,
    },
    {
      id: 6,
      name: "E-Commerce Website",
      description: "Full-stack e-commerce platform with modern UI/UX",
      longDescription: "Complete e-commerce platform featuring product listings, cart, checkout, payment integration, and admin tools. Focus on seamless UX and performance. Role: Full Stack Developer, UI/UX Designer, Technical Writer.",
      difficulty: 4,
      tools: ["Next.js", "Stripe", "Tailwind", "Prisma"],
      status: "COMPLETED",
      type: "MAIN QUEST",
      category: "Commerce",
      image: "🛍️",
      link: "#",
      reward: "Commerce UX",
      xp: 480,
      featured: false,
    },
    {
      id: 7,
      name: "Banking App — UI/UX Design",
      description: "Mobile-first banking app focusing on usability and accessibility",
      longDescription: "A user-centered mobile banking design project emphasizing clear flows, accessibility, and secure UX patterns. Role: UI/UX Designer, Technical Writer.",
      difficulty: 4,
      tools: ["Figma", "React Native", "Design Systems"],
      status: "COMPLETED",
      type: "SIDE QUEST",
      category: "Design",
      image: "🏦",
      link: "#",
      reward: "Product Design",
      xp: 320,
      featured: false,
    },
    {
      id: 8,
      name: "Furniture Store — Desktop UI",
      description: "Desktop-focused UI design for a modern furniture retail experience",
      longDescription: "Design-driven desktop application focusing on browsing, product customization, and rich visuals tailored for larger screens. Role: UI/UX Designer.",
      difficulty: 3,
      tools: ["Figma", "Sketch"],
      status: "COMPLETED",
      type: "SIDE QUEST",
      category: "Design",
      image: "🛋️",
      link: "#",
      reward: "Desktop UX",
      xp: 260,
      featured: false,
    },
    {
      id: 9,
      name: "Travel Agency — Explore Theme",
      description: "Travel exploration website with destination-focused designs",
      longDescription: "A visually rich travel site with destination showcases, immersive layouts, and destination-focused UI patterns to inspire exploration. Role: Full Stack Developer, UI/UX Designer.",
      difficulty: 4,
      tools: ["React", "Gatsby", "Headless CMS"],
      status: "COMPLETED",
      type: "MAIN QUEST",
      category: "Travel",
      image: "✈️",
      link: "#",
      reward: "Visual Storytelling",
      xp: 420,
      featured: false,
    },
  ];

  const categories = ["all", ...new Set(projects.map((p) => p.category))];
  
  const filteredProjects = projects.filter((project) => {
    const matchesFilter = filter === "all" || project.category === filter;
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.tools.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div ref={ref} className="min-h-screen pt-24 pb-32 px-4 bg-gradient-to-b from-background via-card/20 to-background">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <p className="text-secondary font-display text-lg tracking-[0.4em] mb-2">QUEST ARCHIPELAGO</p>
          <h1 className="font-display text-5xl md:text-7xl text-gradient-gold mb-4">QUEST LOG</h1>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-primary" />
            <Scroll className="w-6 h-6 text-primary" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-primary" />
          </div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Each project represents an island conquered, a challenge overcome. 
            These are the adventures that forged my skills.
          </p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            { label: "Total Quests", value: projects.length, icon: Scroll },
            { label: "Completed", value: projects.filter(p => p.status === "COMPLETED").length, icon: Award },
            { label: "Total XP", value: projects.reduce((sum, p) => sum + p.xp, 0).toLocaleString(), icon: Star },
            { label: "Legendary", value: Math.max(3, projects.filter(p => p.type === "LEGENDARY").length), icon: Award },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.1 }}
              className="card-glass rounded-xl p-4 text-center"
            >
              <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="font-display text-2xl text-gradient-gold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Featured Quests */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="font-display text-2xl text-primary mb-6 flex items-center gap-2">
            <Star className="w-6 h-6 fill-primary" />
            FEATURED QUESTS
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={() => setSelectedQuest(project)}
                className="relative card-glass rounded-2xl overflow-hidden cursor-pointer group anime-border"
              >
                {/* Header with Image/Icon */}
                <div className="h-32 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center relative overflow-hidden">
                  <motion.span
                    className="text-6xl"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    {project.image}
                  </motion.span>
                  
                  {/* Type Badge */}
                  <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-display ${
                    project.type === "LEGENDARY"
                      ? "bg-gradient-to-r from-primary to-accent text-primary-foreground"
                      : "bg-primary/20 text-primary"
                  }`}>
                    {project.type}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-xl text-foreground mb-2">{project.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < project.difficulty ? "text-primary fill-primary" : "text-muted"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-accent font-display">+{project.xp} XP</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Filter & Search */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="flex flex-col md:flex-row gap-4 mb-8"
        >
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search quests or technologies..."
              className="w-full pl-12 pr-4 py-3 bg-muted/30 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-muted-foreground shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg font-display text-sm whitespace-nowrap transition-all ${
                  filter === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/30 text-muted-foreground hover:bg-muted/50"
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </motion.div>

        {/* All Quests Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + index * 0.05 }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedQuest(project)}
              className="card-glass rounded-2xl p-6 cursor-pointer group hover:border-primary/30 transition-all relative overflow-hidden"
            >
              {/* Background Glow on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{project.image}</span>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-1 rounded text-xs font-display ${
                      project.status === "COMPLETED"
                        ? "bg-green-500/20 text-green-400"
                        : project.status === "LEGENDARY"
                        ? "bg-primary/20 text-primary"
                        : "bg-accent/20 text-accent"
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-display text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tools */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.tools.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="px-2 py-0.5 bg-muted/50 rounded text-xs text-foreground/70"
                    >
                      {tool}
                    </span>
                  ))}
                  {project.tools.length > 3 && (
                    <span className="px-2 py-0.5 bg-muted/50 rounded text-xs text-muted-foreground">
                      +{project.tools.length - 3}
                    </span>
                  )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < project.difficulty ? "text-primary fill-primary" : "text-muted"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-primary">
                    <Award className="w-3 h-3" />
                    {project.reward}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground">No quests found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Quest Detail Modal */}
      {selectedQuest && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedQuest(null)}
          className="fixed inset-0 z-[60] bg-background/90 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ scale: 0.9, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 50 }}
            onClick={(e) => e.stopPropagation()}
            className="card-glass anime-border rounded-3xl p-8 max-w-2xl w-full my-8 relative"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedQuest(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors"
            >
              <X className="w-6 h-6 text-muted-foreground" />
            </button>

            {/* Header */}
            <div className="flex items-start gap-6 mb-6">
              <motion.div
                className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-4xl"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                {selectedQuest.image}
              </motion.div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-display ${
                    selectedQuest.type === "LEGENDARY"
                      ? "bg-gradient-to-r from-primary to-accent text-primary-foreground"
                      : selectedQuest.type === "MAIN QUEST"
                      ? "bg-primary/20 text-primary"
                      : "bg-secondary/20 text-secondary"
                  }`}>
                    {selectedQuest.type}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    selectedQuest.status === "COMPLETED"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-accent/20 text-accent"
                  }`}>
                    {selectedQuest.status}
                  </span>
                </div>
                <h2 className="font-display text-3xl text-gradient-gold">{selectedQuest.name}</h2>
                <p className="text-sm text-muted-foreground">{selectedQuest.category}</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-foreground/80 mb-6 leading-relaxed">
              {selectedQuest.longDescription}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 bg-muted/20 rounded-xl">
                <p className="text-xs text-muted-foreground mb-1">DIFFICULTY</p>
                <div className="flex justify-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < selectedQuest.difficulty ? "text-primary fill-primary" : "text-muted"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="text-center p-4 bg-muted/20 rounded-xl">
                <p className="text-xs text-muted-foreground mb-1">XP REWARD</p>
                <p className="font-display text-xl text-accent">+{selectedQuest.xp}</p>
              </div>
              <div className="text-center p-4 bg-muted/20 rounded-xl">
                <p className="text-xs text-muted-foreground mb-1">REWARD</p>
                <p className="font-display text-sm text-primary">{selectedQuest.reward}</p>
              </div>
            </div>

            {/* Tools */}
            <div className="mb-6">
              <p className="text-xs text-muted-foreground mb-3">TECHNOLOGIES USED</p>
              <div className="flex flex-wrap gap-2">
                {selectedQuest.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm text-primary"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              {selectedQuest.link && (
                <a
                  href={selectedQuest.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground font-display text-center rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-5 h-5" />
                  VIEW LIVE
                </a>
              )}
              {selectedQuest.github && (
                <a
                  href={selectedQuest.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-4 border-2 border-primary text-primary font-display text-center rounded-xl hover:bg-primary/10 transition-colors flex items-center justify-center gap-2"
                >
                  <Github className="w-5 h-5" />
                  VIEW CODE
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default QuestsPage;