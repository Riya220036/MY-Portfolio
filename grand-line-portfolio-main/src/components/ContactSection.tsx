import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MessageCircle, Send, Mail, Linkedin, Github, Twitter, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    
    // Simulate sending
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast({
      title: "Message Sent! 📨",
      description: "Your message has been received. I'll respond to your quest soon!",
    });
    
    setFormData({ name: "", email: "", message: "" });
    setIsSending(false);
  };

  const socialLinks = [
    { icon: Github, label: "GitHub", href: "https://github.com/Riya220036" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/riya-kaushal-90701a274/" },
    { icon: Twitter, label: "Twitter", href: "#" },
    { icon: Mail, label: "Email", href: "mailto:riyakaushalnet220036@acropolis.in" },
  ];

  return (
    <section
      id="port"
      ref={ref}
      className="relative min-h-screen py-32 px-4 bg-gradient-to-b from-background via-card/30 to-background overflow-hidden"
    >
      {/* Decorative Den Den Mushi */}
      <div className="absolute top-20 right-10 opacity-10 pointer-events-none">
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="text-8xl"
        >
          🐌
        </motion.div>
      </div>

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-16 relative z-10"
      >
        <p className="text-secondary font-display text-lg tracking-[0.3em] mb-2">
          FINAL PORT
        </p>
        <h2 className="font-display text-5xl md:text-7xl text-gradient-gold mb-4">
          DEN DEN MUSHI
        </h2>
        <div className="flex items-center justify-center gap-4">
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-primary" />
          <MessageCircle className="w-6 h-6 text-primary" />
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-primary" />
        </div>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
          Ready to embark on an adventure together? Send a message through the Den Den Mushi 
          and let's create something legendary!
        </p>
      </motion.div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <form onSubmit={handleSubmit} className="card-glass rounded-2xl p-8 anime-border">
            <h3 className="font-display text-2xl text-primary mb-6">SEND MESSAGE</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-muted-foreground mb-2">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 bg-muted/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="Enter your name..."
                />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">
                  YOUR EMAIL
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 bg-muted/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">
                  YOUR MESSAGE
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-muted/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                  placeholder="Tell me about your quest..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSending}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground font-display text-lg tracking-wider rounded-lg flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-primary/20 transition-shadow"
              >
                {isSending ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full"
                    />
                    SENDING...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    TRANSMIT MESSAGE
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-8"
        >
          {/* Info Card */}
          <div className="card-glass rounded-2xl p-8">
            <h3 className="font-display text-2xl text-primary mb-6">COORDINATES</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-display text-foreground">LOCATION</p>
                  <p className="text-muted-foreground">Indore, India</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="font-display text-foreground">PHONE</p>
                  <a className="text-muted-foreground" href="tel:+918319573750">+91 83195 73750</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="font-display text-foreground">EMAIL</p>
                  <a
                    href="mailto:riyakaushalnet220036@acropolis.in"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    riyakaushalnet220036@acropolis.in
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="card-glass rounded-2xl p-8">
            <h3 className="font-display text-2xl text-primary mb-6">CONNECT</h3>
            
            <div className="grid grid-cols-2 gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="flex items-center gap-3 p-4 bg-muted/30 rounded-xl hover:bg-primary/10 hover:border-primary/30 border border-transparent transition-all group"
                  >
                    <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="text-sm text-foreground">{social.label}</span>
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Fun CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 1 }}
            className="card-glass rounded-2xl p-6 text-center anime-border animate-pulse-glow"
          >
            <p className="font-display text-lg text-primary mb-2">
              READY TO SET SAIL?
            </p>
            <p className="text-sm text-muted-foreground">
              Let's create the next great adventure together! 🏴‍☠️
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 1.2 }}
        className="mt-20 pt-8 border-t border-border/50 text-center"
      >
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} Your Name • Built with passion and{" "}
          <span className="text-primary">⚓</span>
        </p>
        <p className="text-xs text-muted-foreground/50 mt-2">
          "I'm gonna be the King of the Developers!" - Inspired by One Piece
        </p>
      </motion.footer>
    </section>
  );
};

export default ContactSection;