import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { BookOpen, GraduationCap, Briefcase } from "lucide-react";

const OriginSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="origin"
      ref={ref}
      className="relative min-h-screen py-32 px-4 bg-gradient-to-b from-background via-card to-background"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <p className="text-secondary font-display text-lg tracking-[0.3em] mb-2">
          CHAPTER ONE
        </p>
        <h2 className="font-display text-5xl md:text-7xl text-gradient-gold mb-4">
          ORIGIN ARC
        </h2>
        <div className="flex items-center justify-center gap-4">
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-primary" />
          <BookOpen className="w-6 h-6 text-primary" />
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-primary" />
        </div>
      </motion.div>

      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Character Card */}
          <motion.div
            variants={itemVariants}
            className="card-glass rounded-2xl p-8 anime-border"
          >
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center font-display text-4xl text-primary-foreground shrink-0">
                R
              </div>
              <div>
                <h3 className="font-display text-3xl text-primary mb-2">
                  Riya Kaushal
                </h3>
                <p className="text-accent font-display tracking-wider text-lg mb-4">
                  Frontend Developer • UI/UX Designer — Indore, India
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground text-sm">CLASS:</span>
                    <span className="text-foreground">Frontend Developer</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground text-sm">ROLE:</span>
                    <span className="text-foreground">Frontend Developer & UI/UX Designer</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground text-sm">ORIGIN:</span>
                    <span className="text-foreground">Indore, India</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground text-sm">SPARKED:</span>
                    <span className="text-foreground">Journey began in 2020</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Backstory */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="card-glass rounded-xl p-6">
              <p className="text-lg leading-relaxed text-foreground/90">
                A passionate and driven developer with a strong interest in building visually appealing and user-centric digital experiences. Constantly learning and adapting to new technologies, they strive to grow with every project. Their goal is to excel as a Frontend Developer and contribute meaningful, high-quality solutions to the digital ecosystem.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Timeline / Training Arc */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <GraduationCap className="w-8 h-8 text-primary" />
            <h3 className="font-display text-3xl text-primary">TRAINING ARCS</h3>
          </div>

            <div className="space-y-6">
            {[
              {
                year: "Completed",
                title: "Senior Secondary (10th)",
                place: "Shree Vijay Laxmi Academy High School",
                skills: ["Fundamentals", "Mathematics", "Sciences"],
              },
              {
                year: "Completed",
                title: "Higher Secondary (12th)",
                place: "Indra Vidya Niketan",
                skills: ["Advanced Math", "Computer Studies"],
              },
              {
                year: "B.Tech",
                title: "Bachelor of CSE",
                place: "Acropolis Institute of Technology and Research",
                skills: ["Computer Science", "Web Development", "Data Structures"],
              },
            ].map((edu, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card-glass rounded-xl p-6 flex flex-col md:flex-row gap-6 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-accent" />
                <div className="md:w-32 shrink-0 pl-4">
                  <p className="font-display text-lg text-primary">{edu.year}</p>
                </div>
                <div className="flex-1 pl-4">
                  <h4 className="font-display text-xl text-foreground mb-1">
                    {edu.title}
                  </h4>
                  <p className="text-muted-foreground mb-3">{edu.place}</p>
                  <div className="flex flex-wrap gap-2">
                    {edu.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-full text-sm text-primary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <motion.div
                  className="absolute top-4 right-4 text-4xl font-display text-primary/10"
                  animate={{ rotate: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  ⚓
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Experience / Crew Missions */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <Briefcase className="w-8 h-8 text-accent" />
            <h3 className="font-display text-3xl text-accent">CREW MISSIONS</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                role: "Frontend Development Intern",
                company: "Cognifyz Technologies",
                duration: "3 Months",
                tasks: ["UI Development", "Component Implementation", "Bug Fixing"],
                status: "COMPLETED",
              },
              {
                role: "UI/UX Design Intern",
                company: "Jayaris Solutions",
                duration: "2 Months",
                tasks: ["Wireframing", "Prototyping", "Usability Testing","UI Designs"],
                status: "COMPLETED",
              },
            ].map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card-glass rounded-xl p-6 relative overflow-hidden group hover:border-accent/50 transition-colors"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="font-display text-accent text-sm tracking-wider">
                      CREW MISSION #{String(index + 1).padStart(2, "0")}
                    </p>
                    <h4 className="font-display text-xl text-foreground">
                      {exp.role}
                    </h4>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-display tracking-wider ${
                      exp.status === "COMPLETED"
                        ? "bg-green-500/20 text-green-400 border border-green-500/30"
                        : "bg-accent/20 text-accent border border-accent/30"
                    }`}
                  >
                    {exp.status}
                  </span>
                </div>
                <p className="text-muted-foreground mb-2">{exp.company}</p>
                <p className="text-sm text-primary mb-4">
                  Duration: {exp.duration}
                </p>
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">
                    Tasks Completed:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.tasks.map((task) => (
                      <span
                        key={task}
                        className="text-sm text-foreground/80 flex items-center gap-1"
                      >
                        <span className="text-primary">✓</span> {task}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OriginSection;