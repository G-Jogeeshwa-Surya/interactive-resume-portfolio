import { motion } from "motion/react";
import { resumeData } from "../../data/resumeData";
import { GraduationCap, Calendar, Award, Star } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 }
};

export function EducationSection() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-4xl mx-auto"
    >
      <motion.h2 variants={itemVariants} className="mb-8 text-center text-white font-bold text-3xl">
        Education
      </motion.h2>
      
      <div className="grid gap-6 md:grid-cols-2">
        {resumeData.education.map((edu) => (
          <motion.div
            key={edu.id}
            variants={itemVariants}
            className="bg-black/40 backdrop-blur-xl border border-white/10 hover:bg-black/70 hover:border-teal-500/50 transition-all duration-300 rounded-2xl shadow-lg p-6"
            whileHover={{ 
              scale: 1.05, 
              boxShadow: "0 10px 40px rgba(45,212,191,0.2)",
              rotate: 1
            }}
          >
            <div className="flex items-start gap-4 mb-4">
              <motion.div 
                className="p-3 bg-teal-500/20 border border-teal-500/30 rounded-xl"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <GraduationCap className="size-6 text-teal-400" />
              </motion.div>
              
              <div className="flex-1">
                <h3 className="text-white font-semibold text-xl mb-1">{edu.degree}</h3>
                <p className="text-teal-300 font-medium">{edu.institution}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-sm text-white/50 mb-4 font-medium">
              <div className="flex items-center gap-2">
                <Calendar className="size-4" />
                <span>{edu.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="size-4" />
                <span>{edu.gpa}</span>
              </div>
            </div>
            
            <div className="space-y-3">
              {edu.achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-3 text-white/80"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: edu.id * 0.2 + index * 0.1 }}
                >
                  <Star className="size-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                  <span className="leading-relaxed">{achievement}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
