import { Link } from 'wouter';
import { UtensilsCrossed, MapPin, Phone, Clock, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark text-gray-400">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <UtensilsCrossed className="text-white" style={{ width: '16px', height: '16px' }} />
            </div>
            <span className="font-display text-xl font-bold text-white">ADIBA</span>
          </div>
          <p className="text-sm leading-relaxed mb-6 text-gray-400">
            A fine dining experience celebrating the rich flavours of Indian cuisine, crafted with passion and served with warmth in the heart of Jhansi.
          </p>
          <div className="flex gap-3">
            {[
              { Icon: Instagram, href: '#' },
              { Icon: Facebook, href: '#' },
              { Icon: Twitter, href: '#' },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center hover:bg-gold hover:text-dark text-gray-400 transition-all duration-200"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {[
              ['/', 'Home'],
              ['/menu', 'Our Menu'],
              ['/gallery', 'Gallery'],
              ['/about', 'About Us'],
              ['/contact', 'Contact'],
              ['/reservation', 'Reserve a Table'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="hover:text-gold transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 bg-gold/50 rounded-full group-hover:bg-gold transition-colors" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Visit Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
              <span className="leading-relaxed">123, Mamuranipur, Jhansi,<br />Uttar Pradesh 284204</span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-4 h-4 text-gold mt-0.5 shrink-0" />
              <a href="tel:+919506822684" className="hover:text-gold transition-colors">+91 95068 22684</a>
            </li>
            <li className="flex gap-3">
              <Mail className="w-4 h-4 text-gold mt-0.5 shrink-0" />
              <a href="mailto:info@adiba-restaurant.com" className="hover:text-gold transition-colors">info@adiba-restaurant.com</a>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Opening Hours</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <Clock className="w-4 h-4 text-gold mt-0.5 shrink-0" />
              <div>
                <p className="text-white font-medium mb-0.5">Monday – Friday</p>
                <p>12:00 PM – 11:00 PM</p>
              </div>
            </li>
            <li className="flex gap-3">
              <Clock className="w-4 h-4 text-gold mt-0.5 shrink-0" />
              <div>
                <p className="text-white font-medium mb-0.5">Saturday – Sunday</p>
                <p>11:00 AM – 11:00 PM</p>
              </div>
            </li>
          </ul>
          <div className="mt-6">
            <Link href="/reservation" className="btn-primary text-xs py-2.5 px-5 inline-block">
              Book a Table
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} ADIBA Restaurant. All rights reserved.</p>
          <p>Crafted with ❤️ in Jhansi, Uttar Pradesh</p>
        </div>
      </div>
    </footer>
  );
}
