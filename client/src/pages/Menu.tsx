import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { getMenu } from '../lib/api';
import { useReveal } from '../hooks/useReveal';

interface MenuItem {
  id: number; name: string; description: string | null;
  price: string; category: string; image: string | null; isAvailable: boolean;
}

const CATEGORY_IMAGES: Record<string, string> = {
  'Starters':       'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=600&q=80',
  'Main Course':    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80',
  'Breads':         'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80',
  'Rice & Biryani': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80',
  'Desserts':       'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80',
  'Beverages':      'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80',
  'default':        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
};

function getFallback(cat: string) {
  return CATEGORY_IMAGES[cat] || CATEGORY_IMAGES['default'];
}

export default function Menu() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  useReveal();

  useEffect(() => {
    getMenu()
      .then((data) => { setItems(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const categories = ['All', ...Array.from(new Set(items.map((i) => i.category)))];
  const filtered = items
    .filter((i) => activeCategory === 'All' || i.category === activeCategory)
    .filter((i) => !search || i.name.toLowerCase().includes(search.toLowerCase()) || (i.description || '').toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="pt-16 min-h-screen bg-cream">
      {/* Header */}
      <div className="page-header">
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        <div className="absolute inset-0 bg-dark/75" />
        <div className="relative z-10">
          <p className="text-gold text-xs uppercase tracking-widest mb-3 animate-fadeInDown">Explore Our</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold animate-fadeInUp">Menu</h1>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full animate-widthGrow" />
          <p className="text-gray-400 mt-4 max-w-sm mx-auto text-sm animate-fadeIn delay-300">
            Authentic flavours, crafted with love and served with warmth
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Search bar */}
        <div className="relative max-w-md mx-auto mb-8 reveal">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dishes…"
            className="w-full pl-11 pr-10 py-3.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 shadow-sm transition-all"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-dark transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2.5 justify-center mb-10 reveal">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-md scale-105'
                  : 'bg-white text-dark border border-gray-200 hover:border-primary hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results count */}
        {!loading && (
          <p className="text-sm text-gray-400 text-center mb-6">
            {filtered.length} {filtered.length === 1 ? 'dish' : 'dishes'}{search ? ` matching "${search}"` : ''}
          </p>
        )}

        {/* Loading skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-card animate-pulse">
                <div className="h-52 bg-gray-200" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-100 rounded w-full" />
                  <div className="h-3 bg-gray-100 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🍽️</div>
            <p className="text-gray-500 font-medium">No dishes found</p>
            <p className="text-gray-400 text-sm mt-1">Try a different search term or category</p>
            {search && (
              <button onClick={() => setSearch('')} className="mt-4 btn-primary text-sm py-2 px-5">
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger">
            {filtered.map((item) => (
              <div
                key={item.id}
                className={`bg-white rounded-2xl overflow-hidden shadow-card card-hover reveal-scale group ${
                  !item.isAvailable ? 'opacity-60' : ''
                }`}
              >
                <div className="h-52 bg-gray-100 relative overflow-hidden">
                  <img
                    src={item.image || getFallback(item.category)}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-600"
                    onError={(e) => { (e.target as HTMLImageElement).src = getFallback(item.category); }}
                    loading="lazy"
                  />
                  {!item.isAvailable && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="bg-red-600 text-white text-xs px-3 py-1.5 rounded-full font-semibold">
                        Currently Unavailable
                      </span>
                    </div>
                  )}
                  <div className="absolute bottom-3 right-3 bg-dark/80 backdrop-blur-sm text-white text-sm font-bold px-3 py-1 rounded-full">
                    ₹{item.price}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold text-lg text-dark mb-1">{item.name}</h3>
                  {item.description && (
                    <p className="text-gray-500 text-sm mb-3 line-clamp-2 leading-relaxed">{item.description}</p>
                  )}
                  <span className="tag-gold">{item.category}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
