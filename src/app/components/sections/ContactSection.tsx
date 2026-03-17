import { motion } from "motion/react";
import { resumeData } from "../../data/resumeData";
import { Mail, Phone, MapPin, Linkedin, Github, Globe, Send } from "lucide-react";
import { Button } from "../ui/ethereal-beams-hero";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 }
};

const contactItems = [
  { icon: Mail, label: "Email", value: resumeData.personal.email, href: `mailto:${resumeData.personal.email}`, color: "blue" },
  { icon: Phone, label: "Phone", value: resumeData.personal.phone, href: `tel:${resumeData.personal.phone}`, color: "green" },
  { icon: MapPin, label: "Location", value: resumeData.personal.location, href: null, color: "red" },
  { icon: Linkedin, label: "LinkedIn", value: resumeData.personal.linkedin, href: `https://${resumeData.personal.linkedin}`, color: "blue" },
  { icon: Github, label: "GitHub", value: resumeData.personal.github, href: `https://${resumeData.personal.github}`, color: "purple" },
  { icon: Globe, label: "Website", value: resumeData.personal.website, href: `https://${resumeData.personal.website}`, color: "cyan" },
].filter(item => item.value);

export function ContactSection() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-4xl mx-auto"
    >
      <motion.div variants={itemVariants} className="text-center mb-8">
        <h2 className="mb-4 text-white font-bold text-3xl">Let's Connect!</h2>
        <p className="text-white/70">
          Feel free to reach out for collaborations, opportunities, or just a friendly chat.
        </p>
      </motion.div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        {contactItems.map((item) => {
          const Icon = item.icon;
          const content = (
            <>
              <motion.div 
                className="p-4 bg-teal-500/10 border border-teal-500/20 rounded-xl group-hover:bg-teal-500/20 transition-all text-white"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Icon className="size-6 text-teal-300 group-hover:text-white transition-colors" />
              </motion.div>
              
              <div className="flex-1">
                <div className="text-sm text-white/50 font-medium mb-1">{item.label}</div>
                <div className="text-white/90 break-all text-sm font-medium">{item.value}</div>
              </div>
            </>
          );
          
          return (
            <motion.div
              key={item.label}
              variants={itemVariants}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(45,212,191,0.2)" }}
            >
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg group cursor-pointer hover:bg-black/70 hover:border-teal-500/50 transition-all duration-300"
                >
                  {content}
                </a>
              ) : (
                <div className="flex items-center gap-4 p-4 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg group hover:bg-black/70 hover:border-teal-500/50 transition-all duration-300">
                  {content}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
      
      <motion.div
        variants={itemVariants}
        className="bg-black/40 backdrop-blur-xl border border-white/10 hover:border-teal-500/50 rounded-2xl shadow-lg p-8 max-w-2xl mx-auto transition-all duration-300"
      >
        <h3 className="text-white mb-6 text-center font-semibold text-2xl">Send a Message</h3>
        
        <form className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <motion.input
              type="text"
              placeholder="Your Name"
              className="px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
              whileFocus={{ scale: 1.02 }}
            />
            
            <motion.input
              type="email"
              placeholder="Your Email"
              className="px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
              whileFocus={{ scale: 1.02 }}
            />
          </div>
          
          <motion.input
            type="text"
            placeholder="Subject"
            className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
            whileFocus={{ scale: 1.02 }}
          />
          
          <motion.textarea
            placeholder="Your Message"
            rows={4}
            className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all resize-none"
            whileFocus={{ scale: 1.02 }}
          />
          
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="pt-2">
            <Button
              type="submit"
              className="w-full !rounded-xl flex items-center justify-center gap-2 !py-4 font-semibold text-base"
              variant="default"
              size="lg"
            >
              <Send className="size-5" />
              Send Message
            </Button>
          </motion.div>
        </form>
      </motion.div>
    </motion.div>
  );
}
