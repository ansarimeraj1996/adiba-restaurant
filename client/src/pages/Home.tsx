import { useState, useEffect, useRef } from 'react';
import { Link } from 'wouter';
import { ChevronDown, Star, Clock, Users, Award, ChevronLeft, ChevronRight, Quote, Flame, Leaf } from 'lucide-react';
import { getMenu } from '../lib/api';
import { useReveal } from '../hooks/useReveal';

interface MenuItem {
  id: number; name: string; description: string;
  price: string; category: string; image: string | null; isFeatured: boolean;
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

const TESTIMONIALS = [
  { name: 'Priya Sharma', location: 'Jhansi', text: 'Absolutely divine food! The Butter Chicken melts in your mouth. ADIBA is unquestionably the finest restaurant in Jhansi — every visit is special.', stars: 5 },
  { name: 'Rahul Verma', location: 'Lucknow', text: 'The ambience is breathtaking and the service is impeccable. Drove all the way from Lucknow and it was completely worth it. The Dum Biryani is legendary.', stars: 5 },
  { name: 'Anjali Singh', location: 'Kanpur', text: "ADIBA never disappoints. The Biryani is simply unmatched and the Gulab Jamun is the best I've ever had. My family's absolute favourite dining spot!", stars: 5 },
];

const FEATURES = [
  { icon: Star, label: 'Premium Quality', desc: 'Finest ingredients sourced fresh daily from trusted local farms' },
  { icon: Flame, label: 'Authentic Recipes', desc: 'Centuries-old family recipes passed down through generations' },
  { icon: Clock, label: 'Open Daily', desc: 'Serving you from noon to midnight, seven days a week' },
  { icon: Users, label: 'Private Dining', desc: 'Exclusive spaces for weddings, birthdays & corporate events' },
];

export default function Home() {
  const [featuredItems, setFeaturedItems] = useState<MenuItem[]>([]);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [heroVisible, setHeroVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  useReveal();

  useEffect(() => {
    setHeroVisible(true);
    getMenu().then((items: MenuItem[]) => {
      setFeaturedItems(items.filter((i) => i.isFeatured).slice(0, 3));
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length), 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center bg-dark overflow-hidden">
        {/* Background image with Ken Burns */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[9000ms] ease-out"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80')",
            transform: heroVisible ? 'scale(1.08)' : 'scale(1)',
          }}
        />
        <div className="absolute inset-0 hero-gradient z-10" />



        {/* Content */}
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <p className={`text-gold text-xs md:text-sm uppercase tracking-[0.5em] mb-5 font-medium ${heroVisible ? 'animate-fadeInDown' : 'opacity-0'}`}>
            Welcome to
          </p>
          <h1 className={`font-display text-7xl md:text-9xl font-bold text-white mb-4 leading-none ${heroVisible ? 'animate-fadeIn delay-100' : 'opacity-0'}`}>
            <span className="gold-shimmer">ADIBA</span>
          </h1>
          <div className={`w-24 h-0.5 bg-gradient-to-r from-gold to-primary mx-auto mb-7 rounded-full ${heroVisible ? 'animate-widthGrow delay-200' : 'opacity-0'}`} />
          <p className={`text-gray-300 text-base md:text-xl mb-10 max-w-xl mx-auto leading-relaxed ${heroVisible ? 'animate-fadeInUp delay-300' : 'opacity-0'}`}>
            Where every dish tells a story — crafted with the finest ingredients and the soul of authentic Indian culinary tradition.
          </p>
          <div className={`flex flex-col sm:flex-row gap-4 justify-center ${heroVisible ? 'animate-fadeInUp delay-500' : 'opacity-0'}`}>
            <Link href="/reservation" className="btn-gold text-base px-8 py-4 animate-pulseGold shadow-gold">
              Reserve a Table
            </Link>
            <Link href="/menu" className="btn-outline text-base px-8 py-4">
              Explore Menu
            </Link>
          </div>

          {/* Quick info pills */}
          <div className={`flex flex-wrap justify-center gap-4 mt-10 ${heroVisible ? 'animate-fadeIn delay-700' : 'opacity-0'}`}>
            {['Open Daily 12pm–11pm', '📍 Jhansi, UP', '⭐ Fine Dining'].map((item) => (
              <span key={item} className="text-xs text-white/60 border border-white/15 px-4 py-1.5 rounded-full backdrop-blur-sm">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <a href="#features" className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white animate-bounce flex flex-col items-center gap-1">
          <span className="text-xs text-gold/60 uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </a>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14 reveal">
            <p className="text-gold text-xs uppercase tracking-widest mb-2">Why Choose ADIBA</p>
            <h2 className="section-title">The ADIBA Experience</h2>
            <div className="gold-line" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 stagger">
            {FEATURES.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex flex-col items-center gap-3 p-7 reveal card-hover rounded-2xl border border-gray-50 bg-cream/60">
                <div className="w-14 h-14 bg-primary/8 rounded-2xl flex items-center justify-center ring-1 ring-primary/10">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-dark text-base">{label}</h3>
                <p className="text-gray-500 text-sm leading-relaxed text-center">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED DISHES ── */}
      {featuredItems.length > 0 && (
        <section className="py-20 bg-cream">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-14 reveal">
              <p className="text-gold text-xs uppercase tracking-widest mb-2">Chef's Selection</p>
              <h2 className="section-title">Featured Dishes</h2>
              <div className="gold-line" />
              <p className="text-gray-500 max-w-sm mx-auto text-sm mt-2 leading-relaxed">
                Handpicked by our head chef — the dishes that define ADIBA's identity.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger">
              {featuredItems.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-card card-hover reveal-scale group">
                  <div className="h-56 bg-gray-100 relative overflow-hidden">
                    <img
                      src={item.image || getFallback(item.category)}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-600"
                      onError={(e) => { (e.target as HTMLImageElement).src = getFallback(item.category); }}
                    />
                    <div className="absolute top-3 right-3 bg-gold text-dark text-xs font-bold px-3 py-1 rounded-full shadow-md">
                      Chef's Pick
                    </div>
                    <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-display font-semibold text-xl text-dark">{item.name}</h3>
                      <span className="text-primary font-bold text-lg ml-2 shrink-0">₹{item.price}</span>
                    </div>
                    <p className="text-gray-500 text-sm mb-4 leading-relaxed line-clamp-2">{item.description}</p>
                    <span className="tag-gold">{item.category}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link href="/menu" className="btn-primary">View Full Menu</Link>
            </div>
          </div>
        </section>
      )}

      {/* ── OUR STORY ── */}
      <section className="py-20 bg-dark text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="reveal-left">
            <p className="text-gold text-xs uppercase tracking-widest mb-3">Our Story</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 leading-tight">
              A Legacy of<br /><span className="gold-shimmer">Flavour & Craft</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              ADIBA Restaurant was born from a deep love for authentic Indian cooking — bringing together recipes passed down through generations with modern culinary finesse.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Our chefs blend tradition and innovation, creating a dining experience that honours India's rich gastronomic heritage while delighting contemporary palates in Jhansi's most cherished setting.
            </p>
            <div className="flex items-center gap-4 mb-8">
              <Leaf className="w-4 h-4 text-gold shrink-0" />
              <span className="text-sm text-gray-400">100% fresh, locally sourced ingredients every single day</span>
            </div>
            <Link href="/about" className="btn-gold">Learn Our Story</Link>
          </div>
          <div className="relative reveal-right">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                alt="ADIBA Restaurant"
                className="w-full h-96 object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-gold text-dark p-5 rounded-2xl shadow-2xl animate-float">
              <p className="font-display text-4xl font-bold">10+</p>
              <p className="text-sm font-semibold">Years of Excellence</p>
            </div>
            <div className="absolute -top-4 -right-4 bg-primary text-white p-4 rounded-2xl shadow-2xl">
              <p className="font-display text-2xl font-bold">500+</p>
              <p className="text-xs font-medium">Happy Guests / Day</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="reveal">
            <p className="text-gold text-xs uppercase tracking-widest mb-2">Guest Reviews</p>
            <h2 className="section-title mb-2">What Our Guests Say</h2>
            <div className="gold-line" />
          </div>
          <div className="relative mt-8 reveal">
            <div className="bg-cream rounded-3xl p-10 shadow-sm relative overflow-hidden border border-gold/10">
              <Quote className="absolute top-6 left-6 w-10 h-10 text-gold/15" />
              <div className="flex justify-center gap-1 mb-5">
                {Array.from({ length: TESTIMONIALS[testimonialIdx].stars }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                ))}
              </div>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed italic mb-6">
                "{TESTIMONIALS[testimonialIdx].text}"
              </p>
              <p className="font-display font-semibold text-dark">{TESTIMONIALS[testimonialIdx].name}</p>
              <p className="text-gray-400 text-xs mt-1">{TESTIMONIALS[testimonialIdx].location}</p>
            </div>
            <div className="flex justify-center gap-3 mt-6 items-center">
              <button
                onClick={() => setTestimonialIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                className="w-9 h-9 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setTestimonialIdx(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${i === testimonialIdx ? 'bg-primary scale-150' : 'bg-gray-300 hover:bg-gray-400'}`}
                />
              ))}
              <button
                onClick={() => setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)}
                className="w-9 h-9 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center stagger">
          {[
            { value: '10+', label: 'Years of Service' },
            { value: '200+', label: 'Menu Items' },
            { value: '50K+', label: 'Happy Guests' },
            { value: '15+', label: 'Expert Chefs' },
          ].map(({ value, label }) => (
            <div key={label} className="reveal">
              <p className="font-display text-4xl md:text-5xl font-bold text-gold mb-2">{value}</p>
              <p className="text-white/75 text-sm font-medium">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-28 bg-dark text-white text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1920&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/80 via-dark/50 to-dark/90" />
        <div className="relative z-10 max-w-2xl mx-auto px-4 reveal">
          <p className="text-gold text-xs uppercase tracking-widest mb-3">Book Your Table</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-5 leading-tight">
            Ready for an<br />Unforgettable Evening?
          </h2>
          <p className="text-gray-400 mb-10 text-base md:text-lg max-w-md mx-auto leading-relaxed">
            Let us craft a dining experience you and your loved ones will cherish forever.
          </p>
          <Link href="/reservation" className="btn-gold text-base px-10 py-4 animate-pulseGold shadow-gold">
            Make a Reservation
          </Link>
        </div>
      </section>
    </div>
  );
}
