import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { UtensilsCrossed, CalendarDays, Images, Users, TrendingUp, Clock, ChevronRight } from 'lucide-react';
import { getMenu, getReservations, getGallery } from '../../lib/api';

interface Stat { label: string; value: number; icon: React.ElementType; color: string; href: string; }
interface Reservation { id: number; name: string; date: string; time: string; guests: number; status: string; isRead: boolean; }

export default function Dashboard() {
  const [stats, setStats] = useState({ menu: 0, reservations: 0, gallery: 0, pending: 0 });
  const [recent, setRecent] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getMenu(), getReservations(), getGallery()])
      .then(([menu, reservations, gallery]) => {
        const pending = reservations.filter((r: Reservation) => r.status === 'pending').length;
        setStats({ menu: menu.length, reservations: reservations.length, gallery: gallery.length, pending });
        setRecent(reservations.slice(-5).reverse());
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const statCards: Stat[] = [
    { label: 'Menu Items', value: stats.menu, icon: UtensilsCrossed, color: 'bg-blue-50 text-blue-600', href: '/admin/menu' },
    { label: 'Total Reservations', value: stats.reservations, icon: CalendarDays, color: 'bg-primary/8 text-primary', href: '/admin/reservations' },
    { label: 'Pending Reservations', value: stats.pending, icon: Clock, color: 'bg-yellow-50 text-yellow-600', href: '/admin/reservations' },
    { label: 'Gallery Images', value: stats.gallery, icon: Images, color: 'bg-purple-50 text-purple-600', href: '/admin/gallery' },
  ];

  const statusColor = (s: string) => ({
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-600',
    completed: 'bg-blue-100 text-blue-700',
  }[s] || 'bg-gray-100 text-gray-600');

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 animate-pulse h-28" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page title */}
      <div>
        <h1 className="font-display text-2xl font-bold text-dark">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-0.5">Welcome back! Here's what's happening at ADIBA.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map(({ label, value, icon: Icon, color, href }) => (
          <Link key={label} href={href}>
            <div className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-200 cursor-pointer group">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <TrendingUp className="w-4 h-4 text-gray-300 group-hover:text-primary transition-colors" />
              </div>
              <p className="font-display text-3xl font-bold text-dark">{value}</p>
              <p className="text-gray-500 text-sm mt-0.5">{label}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Reservations */}
      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
          <h2 className="font-semibold text-dark">Recent Reservations</h2>
          <Link href="/admin/reservations" className="text-xs text-primary hover:text-primary-light flex items-center gap-1 font-medium">
            View All <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        {recent.length === 0 ? (
          <div className="text-center py-12 text-gray-400 text-sm">
            <CalendarDays className="w-10 h-10 mx-auto mb-3 opacity-20" />
            No reservations yet
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {recent.map((r) => (
              <div key={r.id} className={`flex items-center justify-between px-6 py-4 hover:bg-gray-50/50 transition-colors ${!r.isRead ? 'bg-gold/3' : ''}`}>
                <div className="flex items-center gap-3">
                  {!r.isRead && <span className="w-2 h-2 bg-gold rounded-full shrink-0" />}
                  <div>
                    <p className="font-medium text-dark text-sm">{r.name}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{r.date} at {r.time} · {r.guests} guests</p>
                  </div>
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${statusColor(r.status)}`}>
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { href: '/admin/menu', icon: UtensilsCrossed, label: 'Add Menu Item', desc: 'Add a new dish to the menu' },
          { href: '/admin/reservations', icon: CalendarDays, label: 'Reservations', desc: 'Manage bookings & status' },
          { href: '/admin/gallery', icon: Images, label: 'Upload Photos', desc: 'Add images to gallery' },
          { href: '/admin/team', icon: Users, label: 'Manage Team', desc: 'Update staff profiles' },
        ].map(({ href, icon: Icon, label, desc }) => (
          <Link key={href} href={href}>
            <div className="bg-white rounded-2xl p-5 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 cursor-pointer flex items-center gap-4">
              <div className="w-10 h-10 bg-primary/8 rounded-xl flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-dark text-sm">{label}</p>
                <p className="text-gray-400 text-xs mt-0.5">{desc}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
