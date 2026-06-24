import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  useReveal();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="pt-16 min-h-screen bg-cream">
      {/* Header */}
      <div className="page-header">
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1920&q=80')", backgroundSize: 'cover' }}
        />
        <div className="absolute inset-0 bg-dark/80" />
        <div className="relative z-10">
          <p className="text-gold text-xs uppercase tracking-widest mb-3 animate-fadeInDown">Get In Touch</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold animate-fadeInUp">Contact Us</h1>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full animate-widthGrow" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-2 gap-14">
        {/* Info */}
        <div className="reveal-left">
          <p className="text-gold text-xs uppercase tracking-widest mb-3">Find Us</p>
          <h2 className="font-display text-3xl font-bold text-dark mb-6">We'd Love to Hear From You</h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-8">
            Whether you have a question about our menu, wish to make a reservation, or want to enquire about private events — our team is always happy to help.
          </p>

          <div className="space-y-5">
            {[
              {
                Icon: MapPin, title: 'Our Location',
                lines: ['123, Mamuranipur, Jhansi', 'Uttar Pradesh 284204, India'],
              },
              {
                Icon: Phone, title: 'Call Us',
                lines: ['+91 95068 22684'],
                href: 'tel:+919506822684',
              },
              {
                Icon: Mail, title: 'Email Us',
                lines: ['info@adiba-restaurant.com'],
                href: 'mailto:info@adiba-restaurant.com',
              },
              {
                Icon: Clock, title: 'Opening Hours',
                lines: ['Mon–Fri: 12:00 PM – 11:00 PM', 'Sat–Sun: 11:00 AM – 11:00 PM'],
              },
            ].map(({ Icon, title, lines, href }) => (
              <div key={title} className="flex gap-4 p-5 bg-white rounded-2xl shadow-card card-hover">
                <div className="w-11 h-11 bg-primary/8 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-dark text-sm mb-0.5">{title}</p>
                  {lines.map((l, i) =>
                    href && i === 0 ? (
                      <a key={l} href={href} className="text-gray-500 text-sm hover:text-primary transition-colors block">{l}</a>
                    ) : (
                      <p key={l} className="text-gray-500 text-sm">{l}</p>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="reveal-right">
          <div className="bg-white rounded-2xl shadow-card p-8">
            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="font-display text-2xl font-bold text-dark mb-2">Message Sent!</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                  className="mt-6 btn-primary text-sm py-2.5 px-6"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-display text-2xl font-bold text-dark mb-6">Send a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="admin-label">Your Name *</label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="form-input"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="admin-label">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="form-input"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="admin-label">Subject</label>
                    <input
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="form-input"
                      placeholder="How can we help?"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="form-input resize-none"
                      placeholder="Tell us more…"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 disabled:opacity-60"
                  >
                    {loading ? (
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Map embed */}
          <div className="mt-6 rounded-2xl overflow-hidden h-52 shadow-card">
            <iframe
              title="ADIBA Restaurant Location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57825.73939085655!2d78.52835!3d25.44801!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3976c6d72e0f1ab1%3A0x7e46f0ad83d42c72!2sJhansi%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
