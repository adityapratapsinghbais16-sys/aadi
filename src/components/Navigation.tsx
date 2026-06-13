import React from 'react';
import { ViewState } from '../types';
import { Button } from './Shared';

interface NavigationProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
}

export function Navigation({ currentView, onViewChange }: NavigationProps) {
  const navLinks: { label: string; view: ViewState }[] = [
    { label: 'Menu', view: 'menu' },
    { label: 'Events', view: 'home' }, // Maps to home for now to simplify
    { label: 'Gallery', view: 'home' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass-panel border-b border-white/10 shadow-lg px-6 md:px-12 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <button 
          onClick={() => onViewChange('home')}
          className="font-display font-bold text-2xl tracking-tighter text-metallic-gold"
        >
          Matrix<span className="font-light italic text-on-surface">Air</span>
        </button>

        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => onViewChange(link.view)}
              className={`font-sans text-sm uppercase tracking-widest transition-colors pb-1 border-b-2
                ${currentView === link.view 
                  ? 'text-primary border-primary' 
                  : 'text-on-surface hover:text-primary border-transparent'
                }`}
            >
              {link.label}
            </button>
          ))}
          <Button onClick={() => onViewChange('reserve')} className="ml-4">
            Reserve Table
          </Button>
        </div>
      </div>
    </nav>
  );
}
