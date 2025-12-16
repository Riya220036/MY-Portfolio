import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { User, Heart, Zap, Shield, Star, Award, MapPin, Calendar, BookOpen, Briefcase, GraduationCap, Sparkles } from "lucide-react";

const CharacterPage = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [activeTab, setActiveTab] = useState<"story" | "training" | "missions">("story");

  const stats = [
    { name: "Creativity", value: 92, icon: Sparkles, color: "from-pink-500 to-purple-500" },
    { name: "Problem Solving", value: 88, icon: Zap, color: "from-primary to-gold-glow" },
    { name: "Teamwork", value: 85, icon: Heart, color: "from-red-500 to-orange-500" },
    { name: "Adaptability", value: 90, icon: Shield, color: "from-blue-500 to-cyan-500" },
  ];

  const education = [
    {
      period: "2022 - 2026",
      title: "B.Tech Computer Science",
      institution: "Your University Name",
      description: "Specialized in Web Technologies and Interactive Media",
      skills: ["Data Structures", "Algorithms", "Web Development", "UI/UX Design"],
      gpa: "8.5/10",
    },
    {
      period: "2020 - 2022",
      title: "Higher Secondary Education",
      institution: "Your School Name",
      description: "Science Stream with Computer Science",
      skills: ["Mathematics", "Physics", "Programming Basics"],
      gpa: "92%",
    },
  ];

  const experience = [
    {
      period: "Jan 2024 - Present",
      role: "Frontend Developer Intern",
      company: "Tech Company Name",
      type: "ACTIVE MISSION",
      tasks: [
        "Building responsive web applications with React",
        "Implementing complex animations and transitions",
        "Collaborating with design team on UI/UX improvements",
      ],
      reward: "+500 XP",
    },
    {
      period: "Jun 2023 - Dec 2023",
      role: "Freelance Web Developer",
      company: "Various Clients",
      type: "COMPLETED",
      tasks: [
        "Created custom websites for small businesses",
        "Developed e-commerce solutions",
        "Provided maintenance and support",
      ],
      reward: "+350 XP",
    },
  ];

  const achievements = [
    { icon: "🏆", title: "Hackathon Winner", desc: "Best UI Design 2024" },
    { icon: "⭐", title: "Dean's List", desc: "Academic Excellence" },
    { icon: "🎯", title: "Project Lead", desc: "College Tech Fest" },
    { icon: "💡", title: "Innovation Award", desc: "Creative Solutions" },
    { icon: "🌟", title: "Open Source", desc: "Active Contributor" },
    { icon: "📚", title: "Certified", desc: "AWS Cloud Practitioner" },
  ];

  return (
    <div ref={ref} className="min-h-screen pt-24 pb-32 px-4 bg-gradient-to-b from-background via-card/20 to-background">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <p className="text-secondary font-display text-lg tracking-[0.4em] mb-2">ORIGIN ISLAND</p>
          <h1 className="font-display text-5xl md:text-7xl text-gradient-gold mb-4">CHARACTER PROFILE</h1>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-primary" />
            <User className="w-6 h-6 text-primary" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-primary" />
          </div>
        </motion.div>

        {/* Main Character Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="card-glass anime-border rounded-3xl p-8 mb-12"
        >
          <div className="grid lg:grid-cols-[300px_1fr] gap-8">
            {/* Avatar Section */}
            <div className="text-center">
              <motion.div
                className="relative w-48 h-48 mx-auto mb-6"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary rounded-full blur-2xl opacity-30" />
                
                {/* Avatar Frame */}
                <div className="relative w-full h-full rounded-full bg-gradient-to-br from-primary to-accent p-1">
                  <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                    <span className="font-display text-7xl text-gradient-gold">A</span>
                  </div>
                </div>

                {/* Level Badge */}
                <motion.div
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-primary to-accent rounded-full"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="font-display text-primary-foreground">LV. 12</span>
                </motion.div>
              </motion.div>

              <h2 className="font-display text-3xl text-gradient-gold mb-1">YOUR NAME</h2>
              <p className="text-accent font-display tracking-wider mb-4">FRONTEND ADVENTURER</p>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>Your City, Country</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>Joined the crew in 2020</span>
                </div>
              </div>
            </div>

            {/* Stats Section */}
            <div>
              <h3 className="font-display text-xl text-primary mb-6 flex items-center gap-2">
                <Star className="w-5 h-5" />
                CHARACTER STATS
              </h3>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={stat.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="p-4 bg-muted/30 rounded-xl"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-foreground">{stat.name}</p>
                          <p className="font-display text-primary">{stat.value}/100</p>
                        </div>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${stat.color}`}
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${stat.value}%` } : {}}
                          transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bio */}
              <div className="p-6 bg-muted/20 rounded-xl border border-border/50">
                <h4 className="font-display text-lg text-primary mb-3">BACKSTORY</h4>
                <p className="text-foreground/80 leading-relaxed">
                  A passionate developer who embarked on their coding journey with a burning desire to create 
                  beautiful digital experiences. Armed with curiosity and determination, they navigate the vast 
                  seas of technology, constantly learning and growing. Their dream? To become the greatest 
                  Frontend Developer the digital world has ever seen!
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="flex justify-center gap-4 mb-8"
        >
          {[
            { id: "story", label: "Origin Story", icon: BookOpen },
            { id: "training", label: "Training Arcs", icon: GraduationCap },
            { id: "missions", label: "Crew Missions", icon: Briefcase },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-6 py-3 rounded-xl flex items-center gap-2 font-display tracking-wider transition-all ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/30 text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </button>
            );
          })}
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "story" && (
            <div className="grid md:grid-cols-2 gap-8">
              {/* Interests */}
              <div className="card-glass rounded-2xl p-6">
                <h3 className="font-display text-xl text-primary mb-4">PASSIVE TRAITS</h3>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { emoji: "🎨", label: "Art" },
                    { emoji: "🎮", label: "Gaming" },
                    { emoji: "📚", label: "Manga" },
                    { emoji: "🎵", label: "Music" },
                    { emoji: "☕", label: "Coffee" },
                    { emoji: "✈️", label: "Travel" },
                  ].map((trait, i) => (
                    <motion.div
                      key={trait.label}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.6 + i * 0.05 }}
                      whileHover={{ y: -5 }}
                      className="p-4 bg-muted/30 rounded-xl text-center"
                    >
                      <span className="text-2xl block mb-1">{trait.emoji}</span>
                      <span className="text-xs text-muted-foreground">{trait.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div className="card-glass rounded-2xl p-6">
                <h3 className="font-display text-xl text-accent mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  BOUNTIES EARNED
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {achievements.map((ach, i) => (
                    <motion.div
                      key={ach.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.7 + i * 0.05 }}
                      className="p-3 bg-muted/20 rounded-lg flex items-center gap-3 hover:bg-primary/10 transition-colors"
                    >
                      <span className="text-xl">{ach.icon}</span>
                      <div>
                        <p className="text-sm font-display text-foreground">{ach.title}</p>
                        <p className="text-xs text-muted-foreground">{ach.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "training" && (
            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="card-glass rounded-2xl p-6 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-accent" />
                  
                  <div className="flex flex-col md:flex-row md:items-start gap-6 pl-4">
                    <div className="md:w-40 shrink-0">
                      <p className="font-display text-primary text-lg">{edu.period}</p>
                      <div className="mt-2 px-3 py-1 bg-primary/20 rounded-full inline-block">
                        <span className="text-xs text-primary font-display">GPA: {edu.gpa}</span>
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="font-display text-xl text-foreground mb-1">{edu.title}</h4>
                      <p className="text-accent mb-2">{edu.institution}</p>
                      <p className="text-muted-foreground text-sm mb-4">{edu.description}</p>
                      
                      <div className="flex flex-wrap gap-2">
                        {edu.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 bg-muted/50 rounded-full text-xs text-foreground"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === "missions" && (
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <motion.div
                  key={exp.role}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="card-glass rounded-2xl p-6 relative overflow-hidden group hover:anime-border transition-all"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-display mb-2 ${
                        exp.type === "ACTIVE MISSION"
                          ? "bg-green-500/20 text-green-400 border border-green-500/30"
                          : "bg-primary/20 text-primary border border-primary/30"
                      }`}>
                        {exp.type}
                      </span>
                      <h4 className="font-display text-xl text-foreground">{exp.role}</h4>
                      <p className="text-accent">{exp.company}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-primary">{exp.period}</p>
                      <p className="text-xs text-green-400">{exp.reward}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {exp.tasks.map((task, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-primary">▸</span>
                        <p className="text-muted-foreground text-sm">{task}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default CharacterPage;