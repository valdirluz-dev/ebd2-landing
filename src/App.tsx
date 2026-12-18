import React from 'react';
import { Header } from './components/layout/Header/Header';
import { Footer } from './components/layout/Footer/Footer';
import { HeroSection } from './sections/HeroSection/HeroSection';
import { AboutSection } from './sections/AboutSection/AboutSection';
import { FeaturesSection } from './sections/FeaturesSection/FeaturesSection';
import { ParticipationSection } from './sections/ParticipationSection/ParticipationSection';
import { RankingsSection } from './sections/RankingsSection/RankingsSection';
import { CalendarSection } from './sections/CalendarSection/CalendarSection';
import { DracmasSection } from './sections/DracmasSection/DracmasSection';
import { StoreSection } from './sections/StoreSection/StoreSection';
import { ShoppingJourneySection } from './sections/ShoppingJourneySection/ShoppingJourneySection';
import { OrdersSection } from './sections/OrdersSection/OrdersSection';
import { RoadmapSection } from './sections/RoadmapSection/RoadmapSection';
import { ProgressSection } from './sections/ProgressSection/ProgressSection';
import { FinalSection } from './sections/FinalSection/FinalSection';

export const App: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <ParticipationSection />
        <RankingsSection />
        <CalendarSection />
        <DracmasSection />
        <StoreSection />
        <ShoppingJourneySection />
        <OrdersSection />
        <RoadmapSection />
        <ProgressSection />
        <FinalSection />
      </main>
      <Footer />
    </>
  );
};

export default App;
