import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, UtensilsCrossed, ChevronDown } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const isHome = location === '/';
  const transparent = isHome && !scrolled;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
      transparent ? 'bg-transparent' : 'bg-dark/95 backdrop-blur-md shadow-xl shadow-black/20'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center group-hover:bg-primary-light transition-colors">
              <UtensilsCrossed className="text-white w-4.5 h-4.5" style={{ width: '18px', height: '18px' }} />
            </div>
            <span className="font-display text-2xl font-bold text-white tracking-wide">ADIBA</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors relative group ${
                  location === link.href ? 'text-gold' : 'text-gray-300 hover:text-white'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-gold transition-all duration-300 ${
                  location === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            ))}
            <Link
              href="/reservation"
              className="btn-gold text-sm py-2.5 px-5 animate-pulseGold shadow-gold"
            >
              Reserve Table
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white p-1"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      {open && (
        <div className="md:hidden fixed inset-0 top-16 bg-dark/98 backdrop-blur-xl z-40 animate-fadeIn">
          <div className="px-6 py-8 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between py-4 border-b border-white/10 text-base font-medium ${
                  location === link.href ? 'text-gold' : 'text-gray-200'
                }`}
              >
                {link.label}
                <ChevronDown className="w-4 h-4 rotate-[-90deg] opacity-40" />
              </Link>
            ))}
            <div className="pt-6">
              <Link
                href="/reservation"
                onClick={() => setOpen(false)}
                className="btn-gold w-full text-center py-4 text-base block"
              >
                Reserve a Table
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
