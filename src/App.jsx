import React from 'react';
import Navbar from './components/layout/Navbar';
import HeroSection from './components/layout/HeroSection';
import SectionPlaceholder from './components/layout/SectionPlaceholder';
import ProjectsSection from './components/layout/ProjectsSection';

function App() {
  return (
    <div className="bg-[#011611] min-h-screen">
      <Navbar />
      <HeroSection />
      <SectionPlaceholder id="experience" title="Experience" className="bg-[#011611]" />
      <ProjectsSection />
      <SectionPlaceholder id="education" title="Education" className="bg-[#011611]" />
      <SectionPlaceholder id="achievements" title="Achievements" className="bg-[#01120d]" />
    </div>
  );
}

export default App;
