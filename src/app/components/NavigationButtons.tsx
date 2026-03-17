import { User, Briefcase, GraduationCap, Code, FolderGit2, Mail } from "lucide-react";
import { Section } from "../data/resumeData";
import { motion } from "motion/react";
import { Button } from "./ui/ethereal-beams-hero";

interface NavigationButtonsProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
}

const navItems: { id: Section; label: string; icon: React.ElementType }[] = [
  { id: "about", label: "About", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "skills", label: "Skills", icon: Code },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "contact", label: "Contact", icon: Mail },
];

export function NavigationButtons({ activeSection, onSectionChange }: NavigationButtonsProps) {
  return (
    <nav className="fixed bottom-0 sm:bottom-auto sm:top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-xl border-t sm:border-t-0 sm:border-b border-white/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 sm:py-4">
        <div className="flex overflow-x-auto sm:flex-wrap justify-start sm:justify-center gap-2 sm:gap-4 pb-1 sm:pb-0 items-center [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant={isActive ? "default" : "outline"}
                  onClick={() => onSectionChange(item.id)}
                  className={`flex items-center gap-2 !px-4 !py-2 !h-10 !min-w-0 ${
                    !isActive ? "opacity-70 hover:opacity-100" : ""
                  }`}
                >
                  <Icon className="size-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
