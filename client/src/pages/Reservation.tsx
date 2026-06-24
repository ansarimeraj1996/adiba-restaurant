import { useState } from 'react';
import { Calendar, Clock, Users, CheckCircle, Phone } from 'lucide-react';
import { submitReservation } from '../lib/api';
import { useReveal } from '../hooks/useReveal';

const TIME_SLOTS = [
  '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
  '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM', '09:00 PM', '09:30 PM', '10:00 PM',
];

const OCCASIONS = ['Birthday', 'Anniversary', 'Date Night', 'Business Dinner', 'Family Gathering', 'Celebration', 'Other'];

interface FormState {
  name: string; email: string; phone: string;
  date: string; time: string; guests: string;
  occasion: string; message: string;
}

const initial: FormState = { name: '', email: '', phone: '', date: '', time: '', guests: '2', occasion: '', message: '' };

export default function Reservation() {
  const [form, setForm] = useState<FormState>(initial);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  useReveal();

  const set = (k: keyof FormState, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await submitReservation(form);
      setSubmitted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="pt-16 min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center py-20 px-4 max-w-lg mx-auto animate-scaleIn">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="font-display text-4xl font-bold text-dark mb-3">Reservation Confirmed!</h2>
          <p className="text-gray-500 leading-relaxed mb-2">
            Thank you, <strong>{form.name}</strong>! Your table for <strong>{form.guests} guests</strong> has been requested for{' '}
            <strong>{form.date}</strong> at <strong>{form.time}</strong>.
          </p>
          <p className="text-gray-400 text-sm mb-8">
            We'll send a confirmation to <strong>{form.email}</strong> shortly. If you need to reach us sooner, call <a href="tel:+919506822684" className="text-primary hover:underline">+91 95068 22684</a>.
          </p>
          <button
            onClick={() => { setSubmitted(false); setForm(initial); }}
            className="btn-primary"
          >
            Make Another Reservation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-cream">
      {/* Header */}
      <div className="page-header">
        <div
          className="absolute inset-0 opacity-25"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80')", backgroundSize: 'cover' }}
        />
        <div className="absolute inset-0 bg-dark/75" />
        <div className="relative z-10">
          <p className="text-gold text-xs uppercase tracking-widest mb-3 animate-fadeInDown">Join Us</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold animate-fadeInUp">Reserve a Table</h1>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full animate-widthGrow" />
          <p className="text-gray-400 mt-4 text-sm animate-fadeIn delay-300 max-w-sm mx-auto">
            Secure your spot for an unforgettable dining experience
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Side info */}
          <div className="lg:col-span-1 space-y-5 reveal-left">
            <div className="bg-dark text-white rounded-2xl p-6">
              <h3 className="font-display text-xl font-bold mb-5 text-gold">Dining Information</h3>
              <div className="space-y-4 text-sm">
                <div className="flex gap-3">
                  <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-white mb-0.5">Lunch</p>
                    <p className="text-gray-400">12:00 PM – 3:30 PM</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-white mb-0.5">Dinner</p>
                    <p className="text-gray-400">7:00 PM – 10:30 PM</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Users className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-white mb-0.5">Large Groups</p>
                    <p className="text-gray-400">Call us for 10+ guests or private events</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-white mb-0.5">Phone Booking</p>
                    <a href="tel:+919506822684" className="text-gold hover:underline">+91 95068 22684</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick stat pills */}
            <div className="bg-white rounded-2xl p-5 shadow-card">
              <p className="font-semibold text-dark text-sm mb-4">Why Reserve Ahead?</p>
              <div className="space-y-2.5 text-sm text-gray-500">
                {['Guaranteed window / terrace seating', 'Personalised occasion décor', 'Priority service & preferred menu', 'Special dietary requirements met'].map((tip) => (
                  <div key={tip} className="flex gap-2.5 items-start">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full mt-1.5 shrink-0" />
                    {tip}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 reveal-right">
            <div className="bg-white rounded-2xl shadow-card p-8">
              <h3 className="font-display text-2xl font-bold text-dark mb-6">Complete Your Booking</h3>
              {error && (
                <div className="mb-4 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl">
                  {error}
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="admin-label">Full Name *</label>
                    <input required value={form.name} onChange={(e) => set('name', e.target.value)} className="form-input" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="admin-label">Email Address *</label>
                    <input required type="email" value={form.email} onChange={(e) => set('email', e.target.value)} className="form-input" placeholder="you@example.com" />
                  </div>
                </div>

                {/* Phone & Guests */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="admin-label">Phone Number *</label>
                    <input required type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} className="form-input" placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div>
                    <label className="admin-label">Number of Guests *</label>
                    <select required value={form.guests} onChange={(e) => set('guests', e.target.value)} className="form-input">
                      {[1,2,3,4,5,6,7,8,9,10].map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                      <option value="11">10+ (Call us)</option>
                    </select>
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="admin-label flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-primary" /> Date *
                    </label>
                    <input
                      required type="date" value={form.date} min={today}
                      onChange={(e) => set('date', e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-primary" /> Preferred Time *
                    </label>
                    <select required value={form.time} onChange={(e) => set('time', e.target.value)} className="form-input">
                      <option value="">Select a time…</option>
                      <optgroup label="Lunch">
                        {TIME_SLOTS.slice(0, 6).map((t) => <option key={t} value={t}>{t}</option>)}
                      </optgroup>
                      <optgroup label="Dinner">
                        {TIME_SLOTS.slice(6).map((t) => <option key={t} value={t}>{t}</option>)}
                      </optgroup>
                    </select>
                  </div>
                </div>

                {/* Occasion */}
                <div>
                  <label className="admin-label">Special Occasion</label>
                  <div className="flex flex-wrap gap-2">
                    {OCCASIONS.map((occ) => (
                      <button
                        key={occ}
                        type="button"
                        onClick={() => set('occasion', form.occasion === occ ? '' : occ)}
                        className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${
                          form.occasion === occ
                            ? 'bg-primary text-white border-primary'
                            : 'bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary'
                        }`}
                      >
                        {occ}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="admin-label">Special Requests</label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => set('message', e.target.value)}
                    className="form-input resize-none"
                    placeholder="Dietary requirements, seating preferences, décor requests…"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-base font-semibold disabled:opacity-60"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    'Confirm Reservation'
                  )}
                </button>

                <p className="text-xs text-gray-400 text-center">
                  By submitting you agree to our reservation policy. We'll confirm within 2 hours.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
