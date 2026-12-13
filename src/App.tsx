import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectShowcase } from './components/ProjectShowcase';
import { SkillsSection } from './components/SkillsSection';
import { VenturesSection } from './components/VenturesSection';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { GlobalBackdrop3D } from './components/GlobalBackdrop3D';
import { Lang, ProjectItem } from './types/portfolio';

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="relative min-h-screen bg-[#fafafa] text-[#111216] transition-colors dark:bg-[#07080b] dark:text-[#f3f4f6]">
      <GlobalBackdrop3D />

      <div className="relative z-10">
        <Navbar
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'en' ? 'bn' : 'en'))}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main className="no-print">
          <Hero lang={lang} onOpenResume={() => setResumeOpen(true)} />
          <ProjectShowcase lang={lang} onSelectProject={setSelectedProject} />
          <SkillsSection lang={lang} />
          <VenturesSection lang={lang} />
          <ContactSection lang={lang} />
        </main>
      </div>

      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        open={resumeOpen}
        lang={lang}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}

export default App;
