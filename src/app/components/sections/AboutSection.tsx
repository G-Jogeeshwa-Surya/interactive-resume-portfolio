import { motion } from "motion/react";
import { resumeData } from "../../data/resumeData";
import { MapPin, Mail, Phone, Linkedin, Github, Globe } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export function AboutSection() {
  const { personal } = resumeData;
  
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-4xl mx-auto"
    >
      <motion.div 
        variants={itemVariants}
        className="text-center mb-8"
      >
        <motion.div
          className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center"
          whileHover={{ scale: 1.1, rotate: 360, boxShadow: "0 0 30px rgba(45,212,191,0.5)" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-5xl text-white">
            {personal.name.split(' ').map(n => n[0]).join('')}
          </span>
        </motion.div>
        
        <h1 className="mb-2 text-white font-bold tracking-tight text-4xl">{personal.name}</h1>
        <h2 className="text-teal-300 mb-4 text-xl">{personal.title}</h2>
        
        <motion.p 
          variants={itemVariants}
          className="text-white/70 max-w-2xl mx-auto leading-relaxed text-lg"
        >
          {personal.bio}
        </motion.p>
      </motion.div>
      
      <motion.div 
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8"
      >
        {[
          { icon: Mail, value: personal.email, link: `mailto:${personal.email}` },
          { icon: Phone, value: personal.phone, link: `tel:${personal.phone}` },
          { icon: MapPin, value: personal.location },
          { icon: Globe, value: personal.website, link: personal.website.startsWith('http') ? personal.website : `https://${personal.website}` },
          { icon: Linkedin, value: personal.linkedin, link: `https://${personal.linkedin}` },
          { icon: Github, value: personal.github, link: `https://${personal.github}` },
        ].filter(item => item.value).map((item, index) => {
          const Icon = item.icon;
          const content = (
            <motion.div 
              className="flex items-center gap-4 p-5 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg transition-all duration-300 text-white hover:bg-black/60 hover:border-teal-500/40"
              whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(45,212,191,0.2)" }}
            >
              <div className="p-3 bg-teal-500/20 rounded-xl">
                <Icon className="size-6 text-teal-400" />
              </div>
              <span className="text-white/90 text-lg">{item.value}</span>
            </motion.div>
          );
          
          return (
            <div key={index}>
              {item.link ? (
                <a href={item.link} target="_blank" rel="noopener noreferrer">
                  {content}
                </a>
              ) : content}
            </div>
          )
        })}
      </motion.div>
    </motion.div>
  );
}
