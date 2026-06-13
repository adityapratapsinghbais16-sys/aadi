import React from 'react';
import { ViewState } from '../types';
import { Button, GlassCard } from '../components/Shared';
import { Martini, UtensilsCrossed, Music } from 'lucide-react';

interface Props {
  onNavigate: (view: ViewState) => void;
}

export function LandingScreen({ onNavigate }: Props) {
  return (
    <div className="w-full flex justify-center items-center flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-screen flex justify-center items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Matrix Hero Ambience" 
            className="w-full h-full object-cover opacity-60" 
            src="https://lh3.googleusercontent.com/aida/AP1WRLut0bKlyqDK9FMu_2zx6I4l8MdeqGGlEjqluC-013AF3VdjZTgNpyYT0ntPALfc8RTaFzDA5TVWCnkVJv0mBrPNGRVf8IX8sCJ-ck63AbqzgrPWOUDH9JYU9bZ43KfYcFKjBjHISLf8wbICMcvtJiiGG697igYcwS_-_gP9axqjZAeTqdCuE49LF7X7ehaDFLWhMgszlvzKKhKkx9slW7f4NL7qJyj0MGC7lfZSxj6Dk4oxRPhWlyzyANQ"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/40"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <div className="glass-panel p-10 md:p-16 rounded-xl inline-block animate-fade-in shadow-2xl">
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight text-white drop-shadow-2xl">
              Elevated Dining.<br/>
              <span className="text-metallic-gold">Unmatched Ambience.</span>
            </h1>
            <p className="font-sans text-lg text-on-surface-variant mb-10 max-w-2xl mx-auto">
              Experience the pinnacle of rooftop gastronomy where celestial views meet artisanal mixology and world-class culinary art.
            </p>
            <div className="flex flex-col md:flex-row gap-6 justify-center">
              <Button onClick={() => onNavigate('menu')}>View Menu</Button>
              <Button variant="outline" onClick={() => onNavigate('reserve')}>Reserve Table</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-6 md:px-12 w-full max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl text-metallic-gold mb-4 tracking-tighter">The Matrix Experience</h2>
          <div className="w-16 h-0.5 bg-metallic-gold mx-auto opacity-50"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <GlassCard className="p-12 text-center group hover:-translate-y-2 transition-transform duration-500">
            <div className="mb-8 inline-flex justify-center items-center w-16 h-16 rounded-full bg-white/5 group-hover:scale-110 transition-transform">
              <Martini size={32} className="text-metallic-gold" />
            </div>
            <h3 className="font-display text-2xl text-white mb-4">Rooftop Air Bar</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">Panoramic city views paired with a curated selection of global spirits and signature house cocktails.</p>
          </GlassCard>
          
          <GlassCard className="p-12 text-center group hover:-translate-y-2 transition-transform duration-500">
            <div className="mb-8 inline-flex justify-center items-center w-16 h-16 rounded-full bg-white/5 group-hover:scale-110 transition-transform">
              <UtensilsCrossed size={32} className="text-metallic-gold" />
            </div>
            <h3 className="font-display text-2xl text-white mb-4">Premium Dining</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">Modern fusion cuisine crafted by award-winning chefs using the finest seasonal ingredients.</p>
          </GlassCard>
          
          <GlassCard className="p-12 text-center group hover:-translate-y-2 transition-transform duration-500">
            <div className="mb-8 inline-flex justify-center items-center w-16 h-16 rounded-full bg-white/5 group-hover:scale-110 transition-transform">
              <Music size={32} className="text-metallic-gold" />
            </div>
            <h3 className="font-display text-2xl text-white mb-4">Live Events</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">From jazz nights to exclusive DJ sets, immerse yourself in an atmosphere of curated entertainment.</p>
          </GlassCard>
        </div>
      </section>

      {/* Patron Whispers */}
      <section className="py-24 px-6 md:px-12 w-full max-w-7xl border-t border-white/5">
        <h2 className="font-display text-4xl text-center text-white mb-16 tracking-tighter">Patron Whispers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <GlassCard className="p-10 relative">
             <div className="text-metallic-gold text-2xl mb-4 font-display">"</div>
             <p className="font-sans text-on-surface italic mb-8 leading-relaxed">
               The view is breathtaking, but the service is what truly defines Matrix. A level of sophistication I haven't found elsewhere in the city.
             </p>
             <p className="font-bold text-white text-sm uppercase tracking-widest">Eleanor Vance</p>
          </GlassCard>
          <GlassCard className="p-10 relative">
             <div className="text-metallic-gold text-2xl mb-4 font-display">"</div>
             <p className="font-sans text-on-surface italic mb-8 leading-relaxed">
               The cocktails are literally works of art. The mixologists at Matrix don't just make drinks; they craft experiences. Simply flawless.
             </p>
             <p className="font-bold text-white text-sm uppercase tracking-widest">Julian Thorne</p>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
