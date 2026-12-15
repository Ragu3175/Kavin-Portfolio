import { useMemo, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { LogicPlaygroundSection } from './components/LogicPlaygroundSection';
import { Navbar } from './components/Navbar';
import { PrinciplesSection } from './components/PrinciplesSection';
import { ProductionSection } from './components/ProductionSection';
import { ResumeModal } from './components/ResumeModal';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { ToolkitSection } from './components/ToolkitSection';
import { PORTFOLIO_SECTIONS } from './config/profile';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';

export function App() {
  const sectionIds = useMemo(() => PORTFOLIO_SECTIONS.map((s) => s.id), []);
  const activeSection = useActiveSection(sectionIds);
  const { theme, toggleTheme } = useTheme();
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <a href="#main-content" className="skip-link no-print">
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="main-content" className={resumeOpen ? 'no-print' : undefined}>
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <PrinciplesSection />
        <SelectedWorkSection />
        <ProductionSection />
        <ToolkitSection />
        <LogicPlaygroundSection />
        <JourneySection />
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      <Footer />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}

export default App;
