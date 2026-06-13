import React from 'react';
import { GlassCard, Button } from '../components/Shared';
import { MapPin } from 'lucide-react';

export function ReservationScreen() {
  return (
    <div className="w-full min-h-screen pt-32 pb-24 px-6 md:px-12 flex flex-col items-center relative">
      {/* Background with Vignette */}
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNw3jkQC_LHjGOs3ZeiHpvaMdz8fHFUMRBiaY0yAZXpbGRIq4PbhSTgFrFu0fYCLsqtkgTZt8EPj7u--K3YwAUCbQ1RFV02w1u7tvBPBfNNOhc--cEKepiIlIO3NEkRj1HZxBm8iZa8sA8NgnD_XpTOnqOZP2FVR6iiwqrSC4eJq_0jufz0_tn-aZCnf1lCzZEPBIJt5KQVCDu7mtRubln8c-EPVRw-RpsirrXRbSJoCNOzbn1VWmiOyVlI6EX9hB_VZfrMZk4sB0"
          alt="Atmosphere"
          className="w-full h-full object-cover opacity-30 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/40 to-obsidian"></div>
      </div>

      <div className="max-w-4xl w-full text-center mb-16">
        <h1 className="font-display text-5xl md:text-6xl text-metallic-gold mb-6 tracking-tighter">Secure Your Horizon</h1>
        <p className="font-sans text-lg text-on-surface-variant max-w-2xl mx-auto italic leading-relaxed">
          Experience the city from its most exclusive vantage point. Select your preferred evening and let us curate your night.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-6xl">
        {/* Form Container */}
        <GlassCard className="lg:col-span-7 p-8 md:p-12 relative overflow-hidden">
          {/* Subtle flare */}
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-metallic-gold/10 blur-[100px] rounded-full"></div>
          
          <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group">
                <label className="font-sans text-[10px] text-metallic-gold mb-2 block uppercase tracking-[0.2em] opacity-80 group-focus-within:opacity-100 transition-opacity">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Johnathan Doe"
                  className="w-full bg-transparent border-b border-white/20 py-3 text-on-surface font-sans gold-border-focus placeholder:text-white/10"
                />
              </div>
              <div className="group">
                <label className="font-sans text-[10px] text-metallic-gold mb-2 block uppercase tracking-[0.2em] opacity-80 group-focus-within:opacity-100 transition-opacity">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@matrixair.com"
                  className="w-full bg-transparent border-b border-white/20 py-3 text-on-surface font-sans gold-border-focus placeholder:text-white/10"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group">
                <label className="font-sans text-[10px] text-metallic-gold mb-2 block uppercase tracking-[0.2em] opacity-80 group-focus-within:opacity-100 transition-opacity">Mobile Number</label>
                <input 
                  type="tel" 
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-transparent border-b border-white/20 py-3 text-on-surface font-sans gold-border-focus placeholder:text-white/10"
                />
              </div>
              <div className="group">
                <label className="font-sans text-[10px] text-metallic-gold mb-2 block uppercase tracking-[0.2em] opacity-80 group-focus-within:opacity-100 transition-opacity">Occasion</label>
                <select className="w-full bg-transparent border-b border-white/20 py-3 text-on-surface font-sans gold-border-focus appearance-none cursor-pointer">
                  <option className="bg-obsidian">Casual Dining</option>
                  <option className="bg-obsidian">Birthday</option>
                  <option className="bg-obsidian">Anniversary</option>
                  <option className="bg-obsidian">Corporate Event</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="group">
                <label className="font-sans text-[10px] text-metallic-gold mb-2 block uppercase tracking-[0.2em] opacity-80 group-focus-within:opacity-100 transition-opacity">Date</label>
                <input 
                  type="date" 
                  className="w-full bg-transparent border-b border-white/20 py-3 text-on-surface font-sans gold-border-focus [color-scheme:dark]"
                />
              </div>
              <div className="group">
                <label className="font-sans text-[10px] text-metallic-gold mb-2 block uppercase tracking-[0.2em] opacity-80 group-focus-within:opacity-100 transition-opacity">Time</label>
                <input 
                  type="time" 
                  className="w-full bg-transparent border-b border-white/20 py-3 text-on-surface font-sans gold-border-focus [color-scheme:dark]"
                />
              </div>
              <div className="group">
                <label className="font-sans text-[10px] text-metallic-gold mb-2 block uppercase tracking-[0.2em] opacity-80 group-focus-within:opacity-100 transition-opacity">Guests</label>
                <input 
                  type="number" 
                  min="1" max="12" defaultValue="2"
                  className="w-full bg-transparent border-b border-white/20 py-3 text-on-surface font-sans gold-border-focus"
                />
              </div>
            </div>

            <div className="group">
              <label className="font-sans text-[10px] text-metallic-gold mb-2 block uppercase tracking-[0.2em] opacity-80 group-focus-within:opacity-100 transition-opacity">Special Requests</label>
              <textarea 
                rows={3}
                placeholder="Dietary requirements, seating preferences..."
                className="w-full bg-transparent border-b border-white/20 py-3 text-on-surface font-sans gold-border-focus resize-none placeholder:text-white/10"
              />
            </div>

            <div className="pt-6">
              <Button type="submit" className="w-full py-5 text-sm">
                Confirm Reservation
              </Button>
              <p className="text-center text-[10px] uppercase tracking-widest text-on-surface-variant mt-6 opacity-60">
                A confirmation SMS will be sent to your mobile.
              </p>
            </div>
          </form>
        </GlassCard>

        {/* Info Column */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <GlassCard className="p-8 border-l-4 border-l-metallic-gold">
            <h3 className="font-sans text-xs text-metallic-gold uppercase tracking-[0.2em] mb-6">Sky Terrace View</h3>
            <div className="aspect-video w-full rounded overflow-hidden mb-6 group relative">
               <img 
                 src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdNkZwROyl43QfQoX5qgciW9B2HPkHgy-cJ7IYJfZoj31IpzLjh5CZMyfGH_DogzklvZeSDthRjYEqeco6dX9Psazfk82wPcS7zn8Z_pOdhZJzW6ZnAGDgc1JMOyOe8l49Yen3xxjcAiJy03K6vTa9wWAfG6rCr5LjdfTfkqERmxWQEjTA-aTJozweoqMz_V_ENpKvTglKrajm-h8lbgdZGk5ukM0qhW2QynneOjezs88p2Z0_CK0OllVV3vMx4QdmxmR3nHAlH6g"
                 alt="Premium Table Setting"
                 className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
               />
               <div className="absolute inset-0 bg-obsidian/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <span className="border border-white/40 px-4 py-2 text-[10px] uppercase tracking-widest text-white backdrop-blur-sm">View Gallery</span>
               </div>
            </div>
            <p className="font-sans text-sm text-on-surface-variant italic leading-relaxed">
              "Our premium Sky Terrace tables offer a 270-degree unobstructed view of the metropolitan skyline."
            </p>
          </GlassCard>

          <GlassCard className="p-8 flex-1 flex flex-col justify-center items-center text-center relative overflow-hidden group">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,var(--color-metallic-gold)_1px,transparent_1px)] bg-[size:16px_16px]"></div>
            <MapPin size={48} className="text-metallic-gold mb-6 animate-pulse" strokeWidth={1} />
            <h3 className="font-bold text-lg mb-2">The Zenith Tower</h3>
            <p className="text-sm text-on-surface-variant mb-6">Penthouse Level, Downtown District</p>
            <Button variant="outline" className="text-[10px] py-2 relative z-10">Get Directions</Button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
