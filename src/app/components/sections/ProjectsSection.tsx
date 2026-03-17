import { motion } from "motion/react";
import { resumeData } from "../../data/resumeData";
import { ExternalLink, Code } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

export function ProjectsSection() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-5xl mx-auto"
    >
      <motion.h2 variants={itemVariants} className="mb-8 text-center text-white font-bold text-3xl">
        Featured Projects
      </motion.h2>
      
      <div className="grid gap-6 md:grid-cols-2">
        {resumeData.projects.map((project, index) => (
          <motion.div
            key={project.id}
            variants={itemVariants}
            className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg overflow-hidden group hover:bg-black/70 hover:border-teal-500/50 transition-all duration-300"
            whileHover={{ 
              y: -10, 
              boxShadow: "0 10px 40px rgba(45,212,191,0.2)"
            }}
          >
            <div className="relative h-48 bg-gradient-to-br from-teal-600 via-cyan-600 to-emerald-600 flex items-center justify-center overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity"
              />
              <motion.div
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ duration: 0.3 }}
              >
                <Code className="size-20 text-white opacity-90" />
              </motion.div>
            </div>
            
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-white font-semibold text-xl">{project.name}</h3>
                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-400 hover:text-teal-300 transition-colors p-2 bg-teal-500/10 rounded-full"
                  whileHover={{ scale: 1.2, rotate: 15 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ExternalLink className="size-5" />
                </motion.a>
              </div>
              
              <p className="text-white/70 mb-5 text-sm leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2.5">
                {project.technologies.map((tech, techIndex) => (
                  <motion.div
                    key={tech}
                    className="px-2.5 py-1 bg-teal-500/20 border border-teal-500/30 text-teal-300 rounded-md text-xs font-medium hover:scale-110 hover:bg-teal-500/40 hover:text-white transition-all cursor-default"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.15 + techIndex * 0.05 }}
                  >
                    {tech}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
