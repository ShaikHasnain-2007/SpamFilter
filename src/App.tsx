import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SpamDetectorDashboard } from './components/SpamDetectorDashboard';
import { ArchitectureSection } from './components/ArchitectureSection';
import { PipelineSection } from './components/PipelineSection';
import { AnalyticsSection } from './components/AnalyticsSection';
import { SystemMonitorSection } from './components/SystemMonitorSection';
import { FailureModesSection } from './components/FailureModesSection';
import { JavaImplementationSection } from './components/JavaImplementationSection';
import { TeamSection } from './components/TeamSection';
import { Footer } from './components/Footer';
import { INITIAL_DEMO_HISTORY } from './data/architectureData';
import type { ClassificationResult, HistoryLogEntry } from './types/spam';

export function App() {
  const [history, setHistory] = useState<HistoryLogEntry[]>(INITIAL_DEMO_HISTORY);

  const handleNewClassification = (result: ClassificationResult) => {
    const snippet =
      result.message.length > 68
        ? `${result.message.slice(0, 68)}…`
        : result.message;

    const entry: HistoryLogEntry = {
      id: result.id,
      timestamp: result.timestamp,
      snippet,
      label: result.label,
      confidence: result.confidence,
      nodeId: result.nodeId,
      latencyMs: result.latencyMs,
      isDemo: result.isDemo,
    };

    setHistory((prev) => [entry, ...prev].slice(0, 12));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        <Navbar />
        <main>
          <HeroSection />
          <SpamDetectorDashboard onNewClassification={handleNewClassification} />
          <ArchitectureSection />
          <PipelineSection />
          <AnalyticsSection />
          <SystemMonitorSection history={history} />
          <FailureModesSection />
          <JavaImplementationSection />
          <TeamSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
