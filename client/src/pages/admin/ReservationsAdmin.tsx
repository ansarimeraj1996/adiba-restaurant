import { useState, useEffect } from 'react';
import { Eye, Trash2, CheckCircle, XCircle, Clock, Search, Filter } from 'lucide-react';
import {
  getReservations, deleteReservation,
  markReservationRead, updateReservationStatus,
} from '../../lib/api';

interface Reservation {
  id: number; name: string; email: string; phone: string;
  date: string; time: string; guests: number; occasion: string | null;
  message: string | null; status: string; isRead: boolean; createdAt: string;
}

const STATUS_OPTIONS = ['pending', 'confirmed', 'completed', 'cancelled'];

const statusStyle = (s: string) => ({
  pending:   'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-green-100 text-green-700',
  completed: 'bg-blue-100 text-blue-700',
  cancelled: 'bg-red-100 text-red-600',
}[s] || 'bg-gray-100 text-gray-600');

const statusIcon = (s: string) => ({
  pending:   <Clock className="w-3.5 h-3.5" />,
  confirmed: <CheckCircle className="w-3.5 h-3.5" />,
  completed: <CheckCircle className="w-3.5 h-3.5" />,
  cancelled: <XCircle className="w-3.5 h-3.5" />,
}[s] || <Clock className="w-3.5 h-3.5" />);

export default function ReservationsAdmin() {
  const [items, setItems] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Reservation | null>(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const load = () =>
    getReservations()
      .then((d) => { setItems(d); setLoading(false); })
      .catch(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const handleView = async (r: Reservation) => {
    setSelected(r);
    if (!r.isRead) {
      await markReservationRead(r.id).catch(() => {});
      setItems((prev) => prev.map((i) => i.id === r.id ? { ...i, isRead: true } : i));
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this reservation?')) return;
    await deleteReservation(id).catch(() => {});
    setSelected(null);
    load();
  };

  const handleStatus = async (id: number, status: string) => {
    await updateReservationStatus(id, status).catch(() => {});
    setItems((prev) => prev.map((i) => i.id === id ? { ...i, status } : i));
    if (selected?.id === id) setSelected({ ...selected, status });
  };

  const filtered = items
    .filter((r) => filterStatus === 'all' || r.status === filterStatus)
    .filter((r) => !search || r.name.toLowerCase().includes(search.toLowerCase()) || r.email.toLowerCase().includes(search.toLowerCase()));

  const unread = items.filter((r) => !r.isRead).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-dark flex items-center gap-2">
            Reservations
            {unread > 0 && (
              <span className="bg-gold text-dark text-xs font-bold px-2 py-0.5 rounded-full">{unread} new</span>
            )}
          </h1>
          <p className="text-gray-400 text-sm">{items.length} total reservations</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email…"
            className="pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:border-primary w-56"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          {['all', ...STATUS_OPTIONS].map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                filterStatus === s ? 'bg-primary text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-primary'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* List */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-card">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-card overflow-hidden">
              {filtered.length === 0 ? (
                <div className="text-center py-14 text-gray-400 text-sm">
                  <Clock className="w-10 h-10 mx-auto mb-3 opacity-20" />
                  No reservations found
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {filtered.map((r) => (
                    <div
                      key={r.id}
                      onClick={() => handleView(r)}
                      className={`flex items-center gap-3 px-5 py-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                        selected?.id === r.id ? 'bg-primary/4 border-l-2 border-primary' : ''
                      } ${!r.isRead ? 'bg-gold/4' : ''}`}
                    >
                      {!r.isRead && <span className="w-2 h-2 bg-gold rounded-full shrink-0" />}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-medium text-dark text-sm truncate">{r.name}</p>
                          <span className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full shrink-0 capitalize ${statusStyle(r.status)}`}>
                            {statusIcon(r.status)} {r.status}
                          </span>
                        </div>
                        <p className="text-gray-400 text-xs mt-0.5 truncate">
                          {r.date} · {r.time} · {r.guests} guests
                          {r.occasion ? ` · ${r.occasion}` : ''}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Detail panel */}
        <div className="lg:col-span-2">
          {selected ? (
            <div className="bg-white rounded-2xl shadow-card p-6 space-y-5 sticky top-20">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-dark">{selected.name}</h3>
                  <p className="text-gray-400 text-xs mt-0.5">Reservation #{selected.id}</p>
                </div>
                <button
                  onClick={() => handleDelete(selected.id)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-sm">
                {[
                  { label: 'Email', value: selected.email },
                  { label: 'Phone', value: selected.phone },
                  { label: 'Date', value: selected.date },
                  { label: 'Time', value: selected.time },
                  { label: 'Guests', value: `${selected.guests} person${selected.guests > 1 ? 's' : ''}` },
                  ...(selected.occasion ? [{ label: 'Occasion', value: selected.occasion }] : []),
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between gap-4 py-2 border-b border-gray-50">
                    <span className="text-gray-400 shrink-0">{label}</span>
                    <span className="text-dark font-medium text-right">{value}</span>
                  </div>
                ))}
                {selected.message && (
                  <div className="pt-1">
                    <p className="text-gray-400 text-xs mb-1">Special Requests</p>
                    <p className="text-dark text-sm bg-gray-50 rounded-lg p-3 leading-relaxed">{selected.message}</p>
                  </div>
                )}
              </div>

              {/* Status update */}
              <div>
                <p className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">Update Status</p>
                <div className="grid grid-cols-2 gap-2">
                  {STATUS_OPTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => handleStatus(selected.id, s)}
                      className={`py-2 px-3 rounded-xl text-xs font-medium capitalize border transition-all ${
                        selected.status === s
                          ? 'bg-primary text-white border-primary'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-card p-12 text-center text-gray-400">
              <Eye className="w-10 h-10 mx-auto mb-3 opacity-20" />
              <p className="text-sm">Select a reservation to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
