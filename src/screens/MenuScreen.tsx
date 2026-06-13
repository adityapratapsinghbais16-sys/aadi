import React, { useState } from 'react';
import { Search, Filter, ShoppingBag } from 'lucide-react';
import { GlassCard, Button } from '../components/Shared';
import { MENU_ITEMS, CATEGORIES } from '../data';

export function MenuScreen() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full flex justify-center items-center flex-col pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-7xl w-full">
        <section className="mb-12">
          <h1 className="font-display text-5xl md:text-6xl text-metallic-gold mb-8 tracking-tighter">The Menu</h1>
          
          <div className="flex flex-col md:flex-row gap-6 justify-between items-end">
            <div className="w-full md:w-1/3 relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-metallic-gold transition-colors" size={20} />
              <input 
                className="w-full bg-surface-container border-b border-outline gold-border-focus text-on-surface pl-12 py-3 transition-all placeholder:text-on-surface-variant/50" 
                placeholder="Search our delicacies..." 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="flex gap-4 w-full md:w-auto overflow-x-auto custom-scrollbar pb-2">
              <button className="flex items-center gap-2 px-4 py-2 glass-panel rounded-full whitespace-nowrap border border-white/5 text-sm uppercase tracking-wider hover:text-metallic-gold">
                <Filter size={16} /> Popularity
              </button>
            </div>
          </div>
        </section>

        {/* Categories */}
        <nav className="flex gap-4 md:gap-8 overflow-x-auto custom-scrollbar mb-12 py-2">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-sans text-xs uppercase tracking-[0.2em] whitespace-nowrap transition-all duration-300
                ${activeCategory === category 
                  ? 'bg-metallic-gold text-obsidian font-bold' 
                  : 'text-on-surface-variant hover:text-primary glass-panel border border-white/5'
                }`}
            >
              {category}
            </button>
          ))}
        </nav>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => {
            const isFeatured = index === 0; // Make first item larger for masonry feel
            return (
              <GlassCard 
                key={item.id} 
                className={`group flex flex-col ${isFeatured ? 'md:col-span-2 lg:col-span-2 md:flex-row' : ''}`}
              >
                <div className={`relative overflow-hidden ${isFeatured ? 'md:w-1/2 aspect-square' : 'aspect-[4/3]'}`}>
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {item.isBestseller && (
                      <span className="bg-metallic-gold text-obsidian px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter shadow-lg">Bestseller</span>
                    )}
                    {item.isNew && (
                      <span className="bg-white text-obsidian px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter shadow-lg">New</span>
                    )}
                  </div>
                </div>
                
                <div className={`p-6 md:p-8 flex flex-col justify-between flex-1 ${isFeatured ? 'md:w-1/2' : ''}`}>
                  <div>
                    <div className="flex justify-between items-start mb-4 gap-4">
                      <h3 className="font-display text-2xl text-on-surface tracking-tight">{item.name}</h3>
                      <span className="font-display text-2xl text-metallic-gold whitespace-nowrap">₹{item.price}</span>
                    </div>
                    <p className="text-on-surface-variant text-sm leading-relaxed mb-8">{item.description}</p>
                  </div>
                  <Button variant="outline" className={`w-full ${isFeatured ? 'md:w-max' : ''} flex items-center justify-center gap-3`}>
                    <ShoppingBag size={16} /> Add to Cart
                  </Button>
                </div>
              </GlassCard>
            );
          })}
        </div>
        
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-on-surface-variant text-lg">No delicacies found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
