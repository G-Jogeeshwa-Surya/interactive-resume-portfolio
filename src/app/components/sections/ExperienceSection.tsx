import { motion } from "motion/react";
import { resumeData } from "../../data/resumeData";
import { Building2, Calendar, MapPin, CheckCircle2 } from "lucide-react";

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
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 }
};

export function ExperienceSection() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-4xl mx-auto"
    >
      <motion.h2 variants={itemVariants} className="mb-8 text-center text-white font-bold text-3xl">
        Certifications & Experience
      </motion.h2>
      
      <div className="space-y-6">
        {resumeData.experience.map((job, index) => (
          <motion.div
            key={job.id}
            variants={itemVariants}
            className="bg-black/40 backdrop-blur-xl border border-white/10 hover:bg-black/70 hover:border-teal-500/50 rounded-2xl shadow-lg p-6 border-l-4 !border-l-teal-500 transition-all duration-300"
            whileHover={{ scale: 1.02, boxShadow: "0 10px 40px rgba(45,212,191,0.2)" }}
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
              <div>
                <h3 className="text-white font-semibold text-xl mb-1">{job.position}</h3>
                <div className="flex items-center gap-2 text-teal-300 mb-2">
                  <Building2 className="size-4" />
                  <span>{job.company}</span>
                </div>
              </div>
              
              <div className="flex flex-col gap-1 text-sm text-white/50 font-medium">
                <div className="flex items-center gap-2">
                  <Calendar className="size-4" />
                  <span>{job.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="size-4" />
                  <span>{job.location}</span>
                </div>
              </div>
            </div>
            
            <ul className="space-y-3">
              {job.achievements.map((achievement, achIndex) => (
                <motion.li
                  key={achIndex}
                  className="flex items-start gap-3 text-white/80"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15 + achIndex * 0.1 }}
                >
                  <CheckCircle2 className="size-5 text-teal-400 mt-0.5 flex-shrink-0" />
                  <span className="leading-relaxed">{achievement}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
