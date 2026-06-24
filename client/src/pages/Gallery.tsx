import { useState, useEffect, useCallback } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import { getGallery } from '../lib/api';
import { useReveal } from '../hooks/useReveal';

interface GalleryItem { id: number; title: string | null; image: string; category: string | null; }

const PLACEHOLDERS: GalleryItem[] = [
  { id: -1, title: 'Signature Biryani', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80', category: 'food' },
  { id: -2, title: 'Elegant Ambience', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80', category: 'ambience' },
  { id: -3, title: 'Fine Dining Hall', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80', category: 'ambience' },
  { id: -4, title: 'Chef at Work', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80', category: 'kitchen' },
  { id: -5, title: 'Butter Chicken', image: 'https://images.unsplash.com/photo-1544025162-d76594e8bb5c?w=800&q=80', category: 'food' },
  { id: -6, title: 'Tandoori Breads', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80', category: 'food' },
  { id: -7, title: 'Private Dining', image: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800&q=80', category: 'ambience' },
  { id: -8, title: 'Dessert Platter', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80', category: 'food' },
  { id: -9, title: 'Seekh Kebab', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80', category: 'food' },
];

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [filter, setFilter] = useState('all');
  useReveal();

  useEffect(() => {
    getGallery()
      .then((data) => {
        setItems(data.length > 0 ? data : PLACEHOLDERS);
        setLoading(false);
      })
      .catch(() => { setItems(PLACEHOLDERS); setLoading(false); });
  }, []);

  useEffect(() => {
    if (selectedIdx !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedIdx]);

  const filtered = filter === 'all' ? items : items.filter((i) => i.category === filter);
  const categories = ['all', ...Array.from(new Set(items.map((i) => i.category || 'general')))];

  const prev = useCallback(() => {
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx - 1 + filtered.length) % filtered.length);
  }, [selectedIdx, filtered.length]);

  const next = useCallback(() => {
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx + 1) % filtered.length);
  }, [selectedIdx, filtered.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (selectedIdx === null) return;
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape') setSelectedIdx(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIdx, prev, next]);

  return (
    <div className="pt-16 min-h-screen bg-dark">
      {/* Header */}
      <div className="py-28 text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1920&q=80')", backgroundSize: 'cover' }}
        />
        <div className="absolute inset-0 bg-dark/80" />
        <div className="relative z-10">
          <p className="text-gold text-xs uppercase tracking-widest mb-3 animate-fadeInDown">Visual Stories</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white animate-fadeInUp">Gallery</h1>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full animate-widthGrow" />
          <p className="text-gray-400 mt-4 text-sm animate-fadeIn delay-300">A glimpse into the ADIBA experience</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-16">
        {/* Category filter */}
        <div className="flex flex-wrap gap-2.5 justify-center mb-10 reveal">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-all duration-200 ${
                filter === cat
                  ? 'bg-gold text-dark shadow-md scale-105'
                  : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="break-inside-avoid rounded-xl overflow-hidden bg-white/10 animate-pulse h-52" />
            ))}
          </div>
        ) : (
          <div className="columns-2 md:columns-3 lg:columns-3 gap-4 space-y-4">
            {filtered.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setSelectedIdx(idx)}
                className="break-inside-avoid rounded-xl overflow-hidden cursor-pointer group relative reveal"
                style={{ transitionDelay: `${(idx % 6) * 0.07}s` }}
              >
                <img
                  src={item.image}
                  alt={item.title || 'Gallery'}
                  className="w-full group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-all duration-300 flex flex-col items-center justify-center gap-2">
                  <ZoomIn className="text-white w-7 h-7 opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg" />
                  {item.title && (
                    <p className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-3 text-center leading-tight">
                      {item.title}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {selectedIdx !== null && filtered[selectedIdx] && (
        <div
          className="fixed inset-0 bg-black/96 z-50 flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedIdx(null)}
        >
          {/* Close */}
          <button className="absolute top-4 right-4 text-white/70 bg-white/10 rounded-full p-2 hover:bg-white/20 transition-colors z-10">
            <X className="w-6 h-6" />
          </button>

          {/* Prev */}
          <button
            className="absolute left-4 text-white/70 bg-white/10 rounded-full p-3 hover:bg-white/20 transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); prev(); }}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Image */}
          <div className="animate-scaleIn max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={filtered[selectedIdx].image}
              alt={filtered[selectedIdx].title || ''}
              className="max-h-[82vh] max-w-full object-contain rounded-xl mx-auto shadow-2xl"
            />
            {filtered[selectedIdx].title && (
              <p className="text-center text-white/60 text-sm mt-3">{filtered[selectedIdx].title}</p>
            )}
            <p className="text-center text-white/30 text-xs mt-1">{selectedIdx + 1} / {filtered.length}</p>
          </div>

          {/* Next */}
          <button
            className="absolute right-4 text-white/70 bg-white/10 rounded-full p-3 hover:bg-white/20 transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); next(); }}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
