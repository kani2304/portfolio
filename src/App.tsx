import { useState } from 'react';
import confetti from 'canvas-confetti';
import { portfolioData } from './data/portfolio';
import type { ProjectCaseStudy, VictoryAchievement } from './types/portfolio';

// UI Components
import { Navbar } from './components/ui/Navbar';
import { PageIndicator } from './components/ui/PageIndicator';
import { ProjectModal } from './components/ui/ProjectModal';
import { CertificateViewer } from './components/ui/CertificateViewer';
import { Footer } from './components/ui/Footer';
import { CustomCursor } from './components/ui/CustomCursor';
import { MangaAudioPlayer } from './components/ui/MangaAudioPlayer';

// Manga Components
import { PageSweepTransition } from './components/manga/PageSweepTransition';

// Section Components
import { HeroCover } from './components/sections/HeroCover';
import { ChapterOrigin } from './components/sections/ChapterOrigin';
import { ChapterQuests } from './components/sections/ChapterQuests';
import { ChapterExperience } from './components/sections/ChapterExperience';
import { TheArsenal } from './components/sections/TheArsenal';
import { BattlesSection } from './components/sections/BattlesSection';
import { ChapterVictories } from './components/sections/ChapterVictories';
import { TheArchive } from './components/sections/TheArchive';
import { CharacterProfile } from './components/sections/CharacterProfile';
import { FinalPanel } from './components/sections/FinalPanel';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [selectedVictory, setSelectedVictory] = useState<VictoryAchievement | null>(null);

  const handleOpenCertificate = (victory: VictoryAchievement) => {
    // Subtle victory ink & vermilion burst for 1st place
    if (victory.id === 'iit-bhu-1st-place') {
      try {
        confetti({
          particleCount: 45,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#B3261E', '#111111', '#D8D4CC', '#F5F1E8'],
        });
      } catch {
        // Safe fallback
      }
    }
    setSelectedVictory(victory);
  };

  return (
    <div className="relative min-h-screen bg-paper text-ink-900 selection:bg-ink-900 selection:text-paper font-sans">
      {/* Subtle Custom Manga Cursor (Disabled on mobile and reduced-motion) */}
      <CustomCursor />

      {/* Global Manga Paper Sweep Chapter Transition Layer */}
      <PageSweepTransition />

      {/* Fixed Navigation Bar */}
      <Navbar />

      {/* Main Manga Story Stream */}
      <main id="main-content">
        {/* Cover Volume 01 */}
        <HeroCover />

        {/* Chapter 01 — Origin */}
        <ChapterOrigin />

        {/* Chapter 02 — Quests (Featured Projects) */}
        <ChapterQuests
          projects={portfolioData.projects}
          onSelectProject={setSelectedProject}
        />

        {/* Chapter 03 — Field Experience */}
        <ChapterExperience />

        {/* Chapter 04 — The Arsenal */}
        <TheArsenal />

        {/* Chapter 05 — Technical Battles */}
        <BattlesSection />

        {/* Chapter 06 — Victories & Achievements */}
        <ChapterVictories
          victories={portfolioData.victories}
          onViewCertificate={handleOpenCertificate}
        />

        {/* Chapter 07 — The Archive (GitHub Repos) */}
        <TheArchive />

        {/* Chapter 08 — Character Profile */}
        <CharacterProfile />

        {/* Chapter 09 — Final Panel & Transmission */}
        <FinalPanel />
      </main>

      {/* Footer Colophon */}
      <Footer />

      {/* Floating Manga Page Indicator & Scroll Progress */}
      <PageIndicator />

      {/* Minimal Elegant Background Music Controller (Default OFF) */}
      <MangaAudioPlayer />

      {/* Deep-Dive Project Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Verified Certificate Viewer Lightbox */}
      <CertificateViewer
        victory={selectedVictory}
        onClose={() => setSelectedVictory(null)}
      />
    </div>
  );
}

export default App;
