import { useState } from 'react';
import { AppShowcaseSlider } from './components/AppShowcaseSlider';
import { EarlyAccessModal } from './components/EarlyAccessModal';
import { FaqSection } from './components/FaqSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { HeroSlider } from './components/HeroSlider';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { PlansSection } from './components/PlansSection';
import { StoryMarquee } from './components/StoryMarquee';
import { TestimonialsSlider } from './components/TestimonialsSlider';

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const openModal = (planName: string | null = null) => {
    setSelectedPlan(planName);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#240a0e] text-white">
      <Navbar onOpenGetApp={() => openModal(null)} />
      <main>
        <HeroSlider onOpenGetApp={() => openModal(null)} />
        <StoryMarquee />
        <HowItWorksSection />
        <AppShowcaseSlider />
        <FeaturesSection />
        <PlansSection onSelectPlan={(plan) => openModal(plan)} />
        <TestimonialsSlider />
        <FaqSection onOpenGetApp={() => openModal(null)} />
      </main>
      <Footer onOpenGetApp={() => openModal(null)} />

      <EarlyAccessModal
        open={modalOpen}
        selectedPlan={selectedPlan}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

export default App;
