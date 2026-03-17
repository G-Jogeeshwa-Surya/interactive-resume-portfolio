import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { NavigationButtons } from "./components/NavigationButtons";
import { AboutSection } from "./components/sections/AboutSection";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { EducationSection } from "./components/sections/EducationSection";
import { SkillsSection } from "./components/sections/SkillsSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { ContactSection } from "./components/sections/ContactSection";
import type { Section } from "./data/resumeData";
import { Beams } from "./components/ui/ethereal-beams-hero";

const sections = {
  about: AboutSection,
  experience: ExperienceSection,
  education: EducationSection,
  skills: SkillsSection,
  projects: ProjectsSection,
  contact: ContactSection,
};

const sectionOrder: Section[] = [
  "about",
  "experience",
  "education",
  "skills",
  "projects",
  "contact",
];

const pageVariants = {
  initial: (direction: number) => ({ opacity: 0, x: direction > 0 ? 100 : -100, scale: 0.95 }),
  animate: { opacity: 1, x: 0, scale: 1 },
  exit: (direction: number) => ({ opacity: 0, x: direction > 0 ? -100 : 100, scale: 0.95 }),
};

export default function App() {
  const [[activeSection, direction], setPage] = useState<[Section, number]>(["about", 0]);
  
  const setActiveSection = (newSection: Section) => {
    const currentIndex = sectionOrder.indexOf(activeSection);
    const newIndex = sectionOrder.indexOf(newSection);
    const newDirection = newIndex > currentIndex ? 1 : -1;
    setPage([newSection, newDirection]);
  };
  
  const SectionComponent = sections[activeSection];
  
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* ── Fixed 3D Beams Background ── */}
      <div className="fixed inset-0 z-0">
        <Beams
          beamWidth={2.5}
          beamHeight={18}
          beamNumber={15}
          lightColor="#ffffff"
          speed={2.5}
          noiseIntensity={2}
          scale={0.15}
          rotation={43}
          bgColor="#000000"
        />
      </div>

      {/* Subtle radial gradient overlay to deepen the center */}
      <div className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(255,255,255,0.08),transparent)] pointer-events-none" />
      
      {/* Bottom gradient fade for text readability */}
      <div className="fixed inset-0 z-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

      {/* ── Foreground Resume App ── */}
      <div className="relative z-10 min-h-screen flex flex-col font-sans">
        <NavigationButtons
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />
        
        <main className="pt-8 pb-24 sm:pt-24 sm:pb-12 px-4 flex-grow flex flex-col">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeSection}
              custom={direction}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full text-white min-h-[60vh]"
            >
              <SectionComponent />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
