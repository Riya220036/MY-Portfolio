import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MessageCircle, Send, Mail, Linkedin, Github, Twitter, MapPin, Phone, Clock, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactPage = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [messageSent, setMessageSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    setMessageSent(true);
    toast({
      title: "Message Transmitted! 📨",
      description: "Your signal has reached the Den Den Mushi. Expect a response soon!",
    });
    
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" });
      setMessageSent(false);
    }, 3000);
    
    setIsSending(false);
  };

  const socialLinks = [
    { icon: Github, label: "GitHub", href: "https://github.com/Riya220036", username: "Riya220036", color: "hover:text-foreground" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/riya-kaushal-90701a274/", username: "Riya Kaushal", color: "hover:text-blue-500" },
    { icon: Twitter, label: "Twitter", href: "#", username: "@", color: "hover:text-sky-400" },
    { icon: Mail, label: "Email", href: "mailto:riyakaushalnet220036@acropolis.in", username: "riyakaushalnet220036@acropolis.in", color: "hover:text-red-400" },
  ];

  const contactInfo = [
    { icon: MapPin, label: "Location", value: "Indore, India", color: "text-green-400" },
    { icon: Phone, label: "Phone", value: "+91 83195 73750", color: "text-blue-400" },
    { icon: Clock, label: "Response Time", value: "Within 24 hours", color: "text-accent" },
  ];

  return (
    <div ref={ref} className="min-h-screen pt-24 pb-32 px-4 bg-gradient-to-b from-background via-card/20 to-background relative overflow-hidden">
      {/* Decorative Den Den Mushi */}
      <motion.div
        className="absolute top-40 right-10 text-9xl opacity-5 pointer-events-none hidden lg:block"
        animate={{ rotate: [0, 5, -5, 0], y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        🐌
      </motion.div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <p className="text-secondary font-display text-lg tracking-[0.4em] mb-2">FINAL PORT</p>
          <h1 className="font-display text-5xl md:text-7xl text-gradient-gold mb-4">DEN DEN MUSHI</h1>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-primary" />
            <MessageCircle className="w-6 h-6 text-primary" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-primary" />
          </div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Ready to embark on an adventure together? Send a transmission through the Den Den Mushi 
            and let's create something legendary!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="card-glass anime-border rounded-3xl p-8 relative overflow-hidden">
              {/* Success Overlay */}
              {messageSent && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 bg-card/95 backdrop-blur flex flex-col items-center justify-center z-10 rounded-3xl"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                  >
                    <CheckCircle className="w-20 h-20 text-green-400 mb-4" />
                  </motion.div>
                  <h3 className="font-display text-2xl text-gradient-gold">MESSAGE SENT!</h3>
                  <p className="text-muted-foreground mt-2">Purupurupuru... connection established!</p>
                </motion.div>
              )}

              <h2 className="font-display text-2xl text-primary mb-6 flex items-center gap-2">
                <Send className="w-6 h-6" />
                TRANSMIT MESSAGE
              </h2>
              
              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2 font-display tracking-wider">
                      YOUR NAME
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-muted/30 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      placeholder="Captain..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2 font-display tracking-wider">
                      YOUR EMAIL
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-muted/30 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      placeholder="captain@grandline.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground mb-2 font-display tracking-wider">
                    SUBJECT
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-muted/30 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="Quest Proposal..."
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground mb-2 font-display tracking-wider">
                    YOUR MESSAGE
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-muted/30 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                    placeholder="Tell me about your adventure..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSending}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-gradient-to-r from-primary via-gold-glow to-accent text-primary-foreground font-display text-lg tracking-wider rounded-xl flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
                >
                  {/* Shine Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  />
                  
                  {isSending ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full"
                      />
                      TRANSMITTING...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      SEND TRANSMISSION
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
            transition={{ delay: 0.4 }}
            className="space-y-8"
          >
            {/* Contact Details */}
            <div className="card-glass rounded-2xl p-8">
              <h3 className="font-display text-xl text-primary mb-6">COORDINATES</h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <motion.div
                      key={info.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="flex items-center gap-4"
                    >
                      <div className={`w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center ${info.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{info.label}</p>
                        <p className="text-foreground font-display">{info.value}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Social Links */}
            <div className="card-glass rounded-2xl p-8">
              <h3 className="font-display text-xl text-primary mb-6">CONNECT WITH ME</h3>
              
              <div className="space-y-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 10 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      whileHover={{ x: 10 }}
                      className={`flex items-center gap-4 p-4 bg-muted/20 rounded-xl transition-colors text-muted-foreground ${social.color} group`}
                    >
                      <div className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="font-display text-sm text-foreground">{social.label}</p>
                        <p className="text-xs">{social.username}</p>
                      </div>
                      <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1 }}
              className="card-glass anime-border rounded-2xl p-8 text-center relative overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10"
                animate={{ opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              
              <div className="relative">
                <motion.span
                  className="text-5xl block mb-4"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  🏴‍☠️
                </motion.span>
                <h3 className="font-display text-xl text-gradient-gold mb-2">
                  READY TO SET SAIL?
                </h3>
                <p className="text-sm text-muted-foreground">
                  Let's join forces and create the next great digital adventure together!
                </p>
              </div>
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
            © {new Date().getFullYear()} Riya Kaushal • Crafted with passion and{" "}
            <span className="text-primary">⚓</span>
          </p>
          <p className="text-xs text-muted-foreground/50 mt-2">
            "I'm gonna be the King of the Developers!" - Inspired by One Piece
          </p>
        </motion.footer>
      </div>
    </div>
  );
};

export default ContactPage;