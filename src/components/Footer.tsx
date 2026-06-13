import React from 'react';
import { Instagram, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-obsidian w-full py-16 border-t border-surface-container">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="md:col-span-1">
          <div className="font-display text-3xl font-bold text-metallic-gold mb-4 tracking-tighter">
            Matrix<span className="font-light italic text-on-surface">Air</span>
          </div>
          <p className="font-sans text-on-surface-variant text-sm leading-relaxed mb-6">
            Elevating the culinary and cocktail landscape of the city. A sanctuary for those who seek the extraordinary in the ordinary.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors"><Mail size={20} /></a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors"><Phone size={20} /></a>
          </div>
        </div>
        
        <div>
          <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-metallic-gold mb-6">Explore</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-sm text-on-surface-variant hover:text-primary transition-colors">Our Menu</a></li>
            <li><a href="#" className="text-sm text-on-surface-variant hover:text-primary transition-colors">Reservations</a></li>
            <li><a href="#" className="text-sm text-on-surface-variant hover:text-primary transition-colors">Private Events</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-metallic-gold mb-6">Legal</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-sm text-on-surface-variant hover:text-primary transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="text-sm text-on-surface-variant hover:text-primary transition-colors">Terms of Service</a></li>
            <li><a href="#" className="text-sm text-on-surface-variant hover:text-primary transition-colors">Careers</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-metallic-gold mb-6">Contact</h4>
          <p className="text-sm text-on-surface-variant mb-4 flex items-start gap-2">
            <MapPin size={16} className="mt-1 flex-shrink-0" />
            <span>The Zenith Tower, Penthouse Level<br/>45 Skyview Plaza</span>
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-sans text-xs text-on-surface-variant opacity-60">
          © 2026 Matrix Air Bar & Kitchen. Elevated Dining.
        </p>
      </div>
    </footer>
  );
}
