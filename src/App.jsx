import { MotionConfig } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/layout/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import EducationSection from "./components/sections/EducationSection";
import SkillsSection from "./components/sections/SkillsSection";
import ContactSection from "./components/sections/ContactSection";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-stone-100 focus:text-ink focus:font-medium"
      >
        Skip to content
      </a>
      <div className="bg-ink min-h-screen text-stone-200">
        <Navbar />
        <main id="main" tabIndex={-1} className="focus:outline-none focus-visible:ring-0">
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <EducationSection />
          <SkillsSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
