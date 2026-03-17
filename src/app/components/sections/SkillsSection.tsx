import { motion } from "motion/react";
import { resumeData } from "../../data/resumeData";
import { Code2, Wrench, Users } from "lucide-react";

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
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const skillVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: { opacity: 1, scale: 1 }
};

export function SkillsSection() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-5xl mx-auto"
    >
      <motion.h2 variants={itemVariants} className="mb-8 text-center text-white font-bold text-3xl">
        Skills & Expertise
      </motion.h2>
      
      <div className="grid gap-6 md:grid-cols-3">
        {/* Technical Skills */}
        <motion.div
          variants={itemVariants}
          className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg p-6 hover:bg-black/70 hover:border-cyan-500/50 transition-all duration-300"
          whileHover={{ y: -5, boxShadow: "0 10px 40px rgba(6,182,212,0.2)" }}
        >
          <div className="flex items-center gap-4 mb-6">
            <motion.div 
              className="p-3 bg-cyan-500/20 border border-cyan-500/30 rounded-xl"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Code2 className="size-6 text-cyan-400" />
            </motion.div>
            <h3 className="text-white font-semibold text-xl">Technical</h3>
          </div>
          
          <motion.div 
            className="flex flex-wrap gap-2.5"
            variants={containerVariants}
          >
            {resumeData.skills.technical.map((skill, index) => (
              <motion.div
                key={skill}
                variants={skillVariants}
                className="px-3 py-1.5 bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 rounded-full text-sm font-medium hover:scale-110 hover:bg-cyan-500/30 hover:text-white transition-all cursor-default"
                transition={{ delay: index * 0.05 }}
              >
                {skill}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
        
        {/* Tools */}
        <motion.div
          variants={itemVariants}
          className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg p-6 hover:bg-black/70 hover:border-teal-500/50 transition-all duration-300"
          whileHover={{ y: -5, boxShadow: "0 10px 40px rgba(45,212,191,0.2)" }}
        >
          <div className="flex items-center gap-4 mb-6">
            <motion.div 
              className="p-3 bg-teal-500/20 border border-teal-500/30 rounded-xl"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Wrench className="size-6 text-teal-400" />
            </motion.div>
            <h3 className="text-white font-semibold text-xl">Tools</h3>
          </div>
          
          <motion.div 
            className="flex flex-wrap gap-2.5"
            variants={containerVariants}
          >
            {resumeData.skills.tools.map((skill, index) => (
              <motion.div
                key={skill}
                variants={skillVariants}
                className="px-3 py-1.5 bg-teal-500/10 text-teal-300 border border-teal-500/30 rounded-full text-sm font-medium hover:scale-110 hover:bg-teal-500/30 hover:text-white transition-all cursor-default"
                transition={{ delay: index * 0.05 }}
              >
                {skill}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
        
        {/* Soft Skills */}
        <motion.div
          variants={itemVariants}
          className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg p-6 hover:bg-black/70 hover:border-emerald-500/50 transition-all duration-300"
          whileHover={{ y: -5, boxShadow: "0 10px 40px rgba(16,185,129,0.2)" }}
        >
          <div className="flex items-center gap-4 mb-6">
            <motion.div 
              className="p-3 bg-emerald-500/20 border border-emerald-500/30 rounded-xl"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Users className="size-6 text-emerald-400" />
            </motion.div>
            <h3 className="text-white font-semibold text-xl">Soft Skills</h3>
          </div>
          
          <motion.div 
            className="flex flex-wrap gap-2.5"
            variants={containerVariants}
          >
            {resumeData.skills.soft.map((skill, index) => (
              <motion.div
                key={skill}
                variants={skillVariants}
                className="px-3 py-1.5 bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 rounded-full text-sm font-medium hover:scale-110 hover:bg-emerald-500/30 hover:text-white transition-all cursor-default"
                transition={{ delay: index * 0.05 }}
              >
                {skill}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
