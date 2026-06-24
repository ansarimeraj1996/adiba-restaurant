import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { useReveal } from '../hooks/useReveal';

interface TeamMember { id: number; name: string; role: string; image: string | null; bio: string | null; }

const FALLBACK_TEAM: TeamMember[] = [
  { id: 1, name: 'Chef Arjun Sharma', role: 'Head Chef', image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80', bio: '20 years of culinary mastery across India\'s finest kitchens. Specialist in Mughlai and North Indian cuisines.' },
  { id: 2, name: 'Priya Mehta', role: 'Restaurant Manager', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80', bio: 'Ensuring every guest feels at home with warm, personalised hospitality.' },
  { id: 3, name: 'Chef Ravi Kumar', role: 'Sous Chef', image: 'https://images.unsplash.com/photo-1595257841889-eca2678454e2?w=400&q=80', bio: 'Specialist in traditional Awadhi cooking and authentic dum techniques.' },
];

export default function About() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  useReveal();

  useEffect(() => {
    fetch('/api/team')
      .then((r) => r.json())
      .then((data) => setTeam(data.length > 0 ? data : FALLBACK_TEAM))
      .catch(() => setTeam(FALLBACK_TEAM));
  }, []);

  return (
    <div className="pt-16 min-h-screen bg-cream">
      {/* Header */}
      <div className="page-header">
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80')", backgroundSize: 'cover' }}
        />
        <div className="absolute inset-0 bg-dark/80" />
        <div className="relative z-10">
          <p className="text-gold text-xs uppercase tracking-widest mb-3 animate-fadeInDown">Who We Are</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold animate-fadeInUp">About ADIBA</h1>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full animate-widthGrow" />
        </div>
      </div>

      {/* Story */}
      <section className="py-20 max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="reveal-left">
          <p className="text-gold text-xs uppercase tracking-widest mb-3">Our Story</p>
          <h2 className="font-display text-4xl font-bold text-dark mb-6 leading-tight">
            A Legacy Born<br />From Passion
          </h2>
          <p className="text-gray-600 leading-relaxed mb-5">
            ADIBA Restaurant was founded with a singular vision — to bring the authentic flavours of Indian cuisine to discerning diners in a warm, elegant setting. Our name, ADIBA, means "literary woman" in Arabic, symbolising culture, refinement, and the art of storytelling through food.
          </p>
          <p className="text-gray-600 leading-relaxed mb-5">
            Over a decade ago, our founding chef began crafting dishes inspired by family recipes passed down through generations — from the royal kitchens of Lucknow to the spice markets of Jhansi.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We believe great food is more than sustenance — it's an experience, a memory, a celebration. That's why every detail at ADIBA is crafted to create moments that last a lifetime.
          </p>
        </div>
        <div className="relative reveal-right">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
              alt="ADIBA Restaurant"
              className="w-full h-96 object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -right-5 bg-primary text-white p-5 rounded-2xl shadow-xl animate-float">
            <p className="font-display text-3xl font-bold">10+</p>
            <p className="text-sm font-medium opacity-90">Years of Excellence</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-dark text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12 reveal">
            <p className="text-gold text-xs uppercase tracking-widest mb-3">What Drives Us</p>
            <h2 className="font-display text-4xl font-bold mb-3">Our Values</h2>
            <div className="gold-line" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 stagger">
            {[
              { emoji: '🌿', title: 'Fresh Ingredients', desc: 'We source the finest ingredients daily, supporting local farmers and ensuring peak flavour in every single dish we serve.' },
              { emoji: '🍳', title: 'Culinary Craftsmanship', desc: 'Our chefs bring decades of expertise, blending century-old traditions with modern creativity and impeccable technique.' },
              { emoji: '❤️', title: 'Heartfelt Hospitality', desc: 'Every guest is family at ADIBA. We strive to make each visit warm, personal, and truly memorable from arrival to farewell.' },
            ].map((v) => (
              <div
                key={v.title}
                className="bg-white/5 rounded-2xl p-8 text-center card-hover reveal-scale border border-white/5 hover:border-gold/25 transition-colors duration-300"
              >
                <div className="text-5xl mb-5">{v.emoji}</div>
                <h3 className="font-display text-xl font-semibold mb-3 text-gold">{v.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12 reveal">
            <p className="text-gold text-xs uppercase tracking-widest mb-3">Our Journey</p>
            <h2 className="section-title">Milestones</h2>
            <div className="gold-line" />
          </div>
          <div className="space-y-6 stagger">
            {[
              { year: '2014', title: 'ADIBA Opens Its Doors', desc: 'Started with a dream and 12 tables in the heart of Jhansi. The very first Biryani was served on opening night.' },
              { year: '2016', title: 'Best Restaurant Award', desc: 'Recognised by the Uttar Pradesh Tourism board for culinary excellence and contribution to regional cuisine.' },
              { year: '2019', title: 'Expansion & Private Dining', desc: 'Added a dedicated private dining wing, capable of hosting weddings and corporate events up to 200 guests.' },
              { year: '2024', title: 'A Decade of Flavour', desc: 'Celebrated 10 years of serving Jhansi with over 50,000 happy guests and a menu that has grown to 200+ dishes.' },
            ].map(({ year, title, desc }) => (
              <div key={year} className="flex gap-6 items-start reveal">
                <div className="shrink-0 text-right min-w-[60px]">
                  <span className="font-display text-gold font-bold text-lg">{year}</span>
                </div>
                <div className="w-px self-stretch bg-gold/30 shrink-0 relative">
                  <span className="absolute top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-gold rounded-full border-2 border-cream" />
                </div>
                <div className="pb-4">
                  <h3 className="font-display font-semibold text-dark text-lg mb-1">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center mb-14 reveal">
          <p className="text-gold text-xs uppercase tracking-widest mb-2">The People Behind The Magic</p>
          <h2 className="section-title">Meet Our Team</h2>
          <div className="gold-line" />
        </div>
        {team.length === 0 ? (
          <div className="text-center text-gray-400 py-10">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 stagger">
            {team.map((member) => (
              <div key={member.id} className="text-center group reveal-scale">
                <div className="w-40 h-40 rounded-full overflow-hidden mx-auto mb-5 shadow-lg ring-4 ring-gold/20 group-hover:ring-gold/50 transition-all duration-400">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center text-4xl">👤</div>
                  )}
                </div>
                <h3 className="font-display text-xl font-semibold text-dark">{member.name}</h3>
                <p className="text-gold text-sm mt-1 mb-3 font-medium">{member.role}</p>
                {member.bio && (
                  <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">{member.bio}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-white text-center">
        <div className="max-w-xl mx-auto px-4 reveal">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Come Dine With Us</h2>
          <p className="text-white/80 mb-8 leading-relaxed">Reserve your table and let us craft an evening you'll always remember.</p>
          <Link href="/reservation" className="btn-gold">Book a Table</Link>
        </div>
      </section>
    </div>
  );
}
