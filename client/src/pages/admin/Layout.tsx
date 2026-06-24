import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import {
  LayoutDashboard, UtensilsCrossed, CalendarDays, Images,
  Users, Menu, X, LogOut, Bell, ChevronRight
} from 'lucide-react';
import { verifyToken, getUnreadCount } from '../../lib/api';

interface Props { children: React.ReactNode; }

const NAV = [
  { href: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/menu', icon: UtensilsCrossed, label: 'Menu Items' },
  { href: '/admin/reservations', icon: CalendarDays, label: 'Reservations' },
  { href: '/admin/gallery', icon: Images, label: 'Gallery' },
  { href: '/admin/team', icon: Users, label: 'Team' },
];

export default function AdminLayout({ children }: Props) {
  const [location, navigate] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const [adminEmail, setAdminEmail] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('adiba_token');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    verifyToken()
      .then((data) => setAdminEmail(data.email))
      .catch(() => {
        localStorage.removeItem('adiba_token');
        navigate('/admin/login');
      });
  }, [navigate]);

  useEffect(() => {
    getUnreadCount().then((d) => setUnread(d.count)).catch(() => {});
    const timer = setInterval(() => {
      getUnreadCount().then((d) => setUnread(d.count)).catch(() => {});
    }, 30_000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adiba_token');
    navigate('/admin/login');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-white/8">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
            <UtensilsCrossed className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-white font-bold font-display text-lg leading-none">ADIBA</p>
            <p className="text-gray-500 text-xs mt-0.5">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 space-y-1">
        {NAV.map(({ href, icon: Icon, label }) => {
          const active = location === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${
                active
                  ? 'bg-primary text-white shadow-md'
                  : 'text-gray-400 hover:bg-white/6 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4.5 h-4.5" style={{ width: '18px', height: '18px' }} />
                <span className="text-sm font-medium">{label}</span>
              </div>
              {label === 'Reservations' && unread > 0 && (
                <span className="bg-gold text-dark text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                  {unread}
                </span>
              )}
              {!active && <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-40 transition-opacity" />}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className="px-3 py-4 border-t border-white/8">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 mb-2">
          <div className="w-8 h-8 bg-primary/30 rounded-full flex items-center justify-center text-white text-sm font-bold">
            {adminEmail?.[0]?.toUpperCase() || 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-medium truncate">{adminEmail}</p>
            <p className="text-gray-500 text-xs">Administrator</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2.5 w-full px-4 py-2.5 text-gray-400 hover:text-red-400 text-sm transition-colors rounded-xl hover:bg-white/5"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-60 bg-dark shrink-0 min-h-screen sticky top-0">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="bg-dark w-64 flex flex-col">
            <div className="flex justify-end p-4">
              <button onClick={() => setSidebarOpen(false)} className="text-white/60 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <SidebarContent />
          </div>
          <div className="flex-1 bg-black/60" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-100 px-4 md:px-6 h-14 flex items-center justify-between sticky top-0 z-40 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-500 hover:text-dark"
            >
              <Menu className="w-5 h-5" />
            </button>
            <p className="text-sm font-medium text-gray-600 hidden md:block">
              {NAV.find((n) => n.href === location)?.label || 'Dashboard'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {unread > 0 && (
              <Link href="/admin/reservations" className="relative p-2 hover:bg-gray-50 rounded-lg transition-colors">
                <Bell className="w-4.5 h-4.5 text-gray-500" style={{ width: '18px', height: '18px' }} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-gold rounded-full border border-white" />
              </Link>
            )}
            <Link href="/" target="_blank" className="text-xs text-gray-400 hover:text-primary transition-colors hidden sm:block">
              View Site ↗
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
