import React, { useState } from 'react';
import { ViewState } from './types';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { LandingScreen } from './screens/LandingScreen';
import { MenuScreen } from './screens/MenuScreen';
import { ReservationScreen } from './screens/ReservationScreen';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <LandingScreen onNavigate={setCurrentView} />;
      case 'menu':
        return <MenuScreen />;
      case 'reserve':
        return <ReservationScreen />;
      default:
        return <LandingScreen onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation currentView={currentView} onViewChange={setCurrentView} />
      <main className="flex-1 flex flex-col">
        {renderView()}
      </main>
      <Footer />
    </div>
  );
}
