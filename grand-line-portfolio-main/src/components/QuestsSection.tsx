import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Map, ExternalLink, Star, Award, Github } from "lucide-react";

interface Project {
  id: number;
  name: string;
  description: string;
  difficulty: number;
  tools: string[];
  status: "COMPLETED" | "IN PROGRESS";
  type: "MAIN QUEST" | "SIDE QUEST";
  link?: string;
  github?: string;
  reward: string;
}

const QuestsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedQuest, setSelectedQuest] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      name: "Homify — House Price Prediction System",
      description:
        "House price prediction system using data-driven models. Role: Full Stack Developer, UI/UX Designer, Technical Writer. Duration: 3 Months.",
      difficulty: 5,
      tools: ["Python", "scikit-learn", "Pandas", "React", "Tailwind"],
      status: "COMPLETED",
      type: "MAIN QUEST",
      reward: "ML & Full-Stack",
      github: "https://github.com/Riya220036",
    },
    {
      id: 2,
      name: "BusBeeTrack — Bus Management & Tracking",
      description:
        "A bus management and real-time tracking platform with route planning and admin dashboards. Role: Full Stack Developer, UI/UX Designer, Technical Writer. Duration: 3 Months.",
      difficulty: 4,
      tools: ["React", "Node.js", "Socket.IO", "Postgres"],
      status: "COMPLETED",
      type: "MAIN QUEST",
      reward: "Realtime Systems",
    },
    {
      id: 3,
      name: "Drishti — AI-Based Smart Surveillance",
      description:
        "An ongoing AI surveillance system with object detection, alerts and analytics. Role: Full Stack Developer, UI/UX Designer, Technical Writer. Duration: Ongoing.",
      difficulty: 5,
      tools: ["Python", "TensorFlow", "OpenCV", "React"],
      status: "IN PROGRESS",
      type: "MAIN QUEST",
      reward: "Computer Vision",
    },
    {
      id: 4,
      name: "Attendify — Smart Curriculum & Attendance",
      description:
        "Smart attendance and curriculum platform with quick setup and reporting. Role: Full Stack Developer, UI/UX Designer, Technical Writer. Duration: 3 Days (MVP).",
      difficulty: 5,
      tools: ["React", "Firebase", "TypeScript"],
      status: "COMPLETED",
      type: "SIDE QUEST",
      reward: "Rapid MVP",
      link: "#",
    },
    {
      id: 5,
      name: "Cultural Storytelling Platform",
      description:
        "Interactive platform showcasing Indian culture through storytelling and visuals. Role: Full Stack Developer, UI/UX Designer, Technical Writer.",
      difficulty: 4,
      tools: ["React", "Tailwind", "CMS"],
      status: "COMPLETED",
      type: "MAIN QUEST",
      reward: "Creative Design",
    },
    {
      id: 6,
      name: "E-Commerce Website",
      description:
        "Full-stack e-commerce platform with modern UI/UX and seamless checkout flows. Role: Full Stack Developer, UI/UX Designer, Technical Writer.",
      difficulty: 4,
      tools: ["Next.js", "Stripe", "Tailwind", "Prisma"],
      status: "COMPLETED",
      type: "MAIN QUEST",
      reward: "Commerce UX",
    },
    {
      id: 7,
      name: "Banking App — UI/UX Design",
      description:
        "Mobile-first banking application focused on usability, accessibility, and clear interfaces. Role: UI/UX Designer, Technical Writer.",
      difficulty: 4,
      tools: ["Figma", "React Native", "Design Systems"],
      status: "COMPLETED",
      type: "SIDE QUEST",
      reward: "Product Design",
    },
    {
      id: 8,
      name: "Furniture Store — Desktop UI",
      description:
        "Desktop-focused UI design for a modern furniture retail experience. Role: UI/UX Designer.",
      difficulty: 3,
      tools: ["Figma", "Sketch"],
      status: "COMPLETED",
      type: "SIDE QUEST",
      reward: "Desktop UX",
    },
    {
      id: 9,
      name: "Travel Agency — Explore Theme",
      description:
        "Visually rich travel exploration website with destination-focused layouts and immersive imagery. Role: Full Stack Developer, UI/UX Designer.",
      difficulty: 4,
      tools: ["React", "Gatsby", "CMS"],
      status: "COMPLETED",
      type: "MAIN QUEST",
      reward: "Visual Storytelling",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -10 },
    visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="quests"
      ref={ref}
      className="relative min-h-screen py-32 px-4 bg-gradient-to-b from-background via-card/30 to-background overflow-hidden"
    >
      {/* Background Island Silhouettes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 320">
          <path
            fill="hsl(150 30% 20%)"
            d="M0,256L60,240C120,224,240,192,360,186.7C480,181,600,203,720,202.7C840,203,960,181,1080,181.3C1200,181,1320,203,1380,213.3L1440,224L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          />
        </svg>
      </div>

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-16 relative z-10"
      >
        <p className="text-secondary font-display text-lg tracking-[0.3em] mb-2">
          CHAPTER THREE
        </p>
        <h2 className="font-display text-5xl md:text-7xl text-gradient-gold mb-4">
          QUEST LOG
        </h2>
        <div className="flex items-center justify-center gap-4">
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-primary" />
          <Map className="w-6 h-6 text-primary" />
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-primary" />
        </div>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
          Each project is an island conquered, a challenge overcome. 
          These are the adventures that shaped my skills.
        </p>
      </motion.div>

      {/* Projects Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
            onClick={() => setSelectedQuest(project)}
            className="card-glass rounded-2xl p-6 cursor-pointer relative overflow-hidden group hover:anime-border transition-all duration-300"
          >
            {/* Quest Type Badge */}
            <div className="absolute top-4 right-4">
              <span
                className={`px-3 py-1 rounded-full text-xs font-display tracking-wider ${
                  project.type === "MAIN QUEST"
                    ? "bg-primary/20 text-primary border border-primary/30"
                    : "bg-secondary/20 text-secondary border border-secondary/30"
                }`}
              >
                {project.type}
              </span>
            </div>

            {/* Quest Number */}
            <p className="text-xs text-muted-foreground mb-2">
              QUEST #{String(project.id).padStart(3, "0")}
            </p>

            {/* Quest Name */}
            <h3 className="font-display text-xl text-foreground mb-3 pr-20">
              {project.name}
            </h3>

            {/* Description */}
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
              {project.description}
            </p>

            {/* Difficulty */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs text-muted-foreground">DIFFICULTY:</span>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < project.difficulty
                        ? "text-primary fill-primary"
                        : "text-muted"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tools.slice(0, 3).map((tool) => (
                <span
                  key={tool}
                  className="px-2 py-1 bg-muted/50 rounded text-xs text-foreground/80"
                >
                  {tool}
                </span>
              ))}
              {project.tools.length > 3 && (
                <span className="px-2 py-1 bg-muted/50 rounded text-xs text-muted-foreground">
                  +{project.tools.length - 3}
                </span>
              )}
            </div>

            {/* Status & Reward */}
            <div className="flex items-center justify-between pt-4 border-t border-border/50">
              <span
                className={`text-xs font-display ${
                  project.status === "COMPLETED"
                    ? "text-green-400"
                    : "text-accent"
                }`}
              >
                {project.status}
              </span>
              <div className="flex items-center gap-1 text-xs text-primary">
                <Award className="w-3 h-3" />
                {project.reward}
              </div>
            </div>

            {/* Links */}
            {(project.link || project.github) && (
              <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {project.link && (
                  <a
                    href={project.link}
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 bg-primary/20 rounded-full hover:bg-primary/40 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-primary" />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 bg-primary/20 rounded-full hover:bg-primary/40 transition-colors"
                  >
                    <Github className="w-4 h-4 text-primary" />
                  </a>
                )}
              </div>
            )}

            {/* Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </motion.div>
        ))}
      </motion.div>

      {/* Achievements Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="max-w-4xl mx-auto mt-20"
      >
        <h3 className="font-display text-2xl text-primary text-center mb-8">
          BOUNTIES EARNED
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: "Best UI Design", event: "Hackathon 2024", icon: "🏆" },
            { title: "Innovation Award", event: "Tech Fest", icon: "💡" },
            { title: "Top Performer", event: "Internship", icon: "⭐" },
            { title: "Community Pick", event: "Dev Showcase", icon: "🎯" },
          ].map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1 + index * 0.1, type: "spring" }}
              className="card-glass rounded-xl p-4 text-center group hover:glow-gold transition-all"
            >
              <motion.span
                className="text-3xl block mb-2"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                {achievement.icon}
              </motion.span>
              <p className="font-display text-sm text-foreground">
                {achievement.title}
              </p>
              <p className="text-xs text-muted-foreground">{achievement.event}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Quest Detail Modal */}
      {selectedQuest && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedQuest(null)}
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="card-glass anime-border rounded-2xl p-8 max-w-lg w-full"
          >
            <div className="flex justify-between items-start mb-4">
              <span
                className={`px-3 py-1 rounded-full text-xs font-display ${
                  selectedQuest.type === "MAIN QUEST"
                    ? "bg-primary/20 text-primary"
                    : "bg-secondary/20 text-secondary"
                }`}
              >
                {selectedQuest.type}
              </span>
              <span
                className={`px-3 py-1 rounded-full text-xs ${
                  selectedQuest.status === "COMPLETED"
                    ? "bg-green-500/20 text-green-400"
                    : "bg-accent/20 text-accent"
                }`}
              >
                {selectedQuest.status}
              </span>
            </div>

            <h3 className="font-display text-3xl text-gradient-gold mb-4">
              {selectedQuest.name}
            </h3>

            <p className="text-muted-foreground mb-6">
              {selectedQuest.description}
            </p>

            <div className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-2">DIFFICULTY</p>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < selectedQuest.difficulty
                          ? "text-primary fill-primary"
                          : "text-muted"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-2">TOOLS USED</p>
                <div className="flex flex-wrap gap-2">
                  {selectedQuest.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-full text-sm text-primary"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-2">REWARD</p>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  <span className="text-foreground">{selectedQuest.reward}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              {selectedQuest.link && (
                <a
                  href={selectedQuest.link}
                  className="flex-1 py-3 bg-primary text-primary-foreground font-display text-center rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  VIEW LIVE
                </a>
              )}
              {selectedQuest.github && (
                <a
                  href={selectedQuest.github}
                  className="flex-1 py-3 border border-primary text-primary font-display text-center rounded-lg hover:bg-primary/10 transition-colors flex items-center justify-center gap-2"
                >
                  <Github className="w-4 h-4" />
                  VIEW CODE
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default QuestsSection;