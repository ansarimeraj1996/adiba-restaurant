import { useState, useEffect, useRef } from 'react';
import { Plus, Pencil, Trash2, X, UserCircle, Upload } from 'lucide-react';
import { apiUpload, apiUploadPut } from '../../lib/api';

interface TeamMember { id: number; name: string; role: string; image: string | null; bio: string | null; }

const EMPTY = { name: '', role: '', bio: '' };

export default function TeamAdmin() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editMember, setEditMember] = useState<TeamMember | null>(null);
  const [form, setForm] = useState(EMPTY);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const load = () =>
    fetch('/api/team')
      .then((r) => r.json())
      .then((d) => { setMembers(d); setLoading(false); })
      .catch(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const openAdd = () => {
    setEditMember(null);
    setForm(EMPTY);
    setImageFile(null);
    setImagePreview('');
    setError('');
    setShowModal(true);
  };

  const openEdit = (m: TeamMember) => {
    setEditMember(m);
    setForm({ name: m.name, role: m.role, bio: m.bio || '' });
    setImageFile(null);
    setImagePreview(m.image || '');
    setError('');
    setShowModal(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setImageFile(f);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(f);
  };

  const handleSave = async () => {
    if (!form.name || !form.role) { setError('Name and role are required.'); return; }
    setSaving(true); setError('');
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('role', form.role);
      fd.append('bio', form.bio);
      if (imageFile) fd.append('image', imageFile);

      if (editMember) {
        await apiUploadPut(`/team/${editMember.id}`, fd);
      } else {
        await apiUpload('/team', fd);
      }
      setShowModal(false);
      load();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Remove this team member?')) return;
    await fetch(`/api/team/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${localStorage.getItem('adiba_token')}` } }).catch(() => {});
    load();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-dark">Team Members</h1>
          <p className="text-gray-400 text-sm">{members.length} members</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2 py-2.5 text-sm">
          <Plus className="w-4 h-4" /> Add Member
        </button>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-card">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      ) : members.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center shadow-card">
          <UserCircle className="w-12 h-12 mx-auto mb-3 text-gray-200" />
          <p className="text-gray-400 text-sm">No team members yet. Add your first!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {members.map((m) => (
            <div key={m.id} className="bg-white rounded-2xl shadow-card p-6 flex flex-col items-center text-center group card-hover">
              <div className="w-24 h-24 rounded-full overflow-hidden mb-4 bg-gray-100 ring-3 ring-gray-100 group-hover:ring-gold/30 transition-all">
                {m.image ? (
                  <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300">
                    <UserCircle className="w-12 h-12" />
                  </div>
                )}
              </div>
              <h3 className="font-display font-semibold text-dark text-lg leading-tight">{m.name}</h3>
              <p className="text-gold text-sm font-medium mt-1 mb-3">{m.role}</p>
              {m.bio && <p className="text-gray-500 text-xs leading-relaxed line-clamp-3 mb-4">{m.bio}</p>}
              <div className="flex gap-2 mt-auto pt-4 border-t border-gray-50 w-full justify-center">
                <button
                  onClick={() => openEdit(m)}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-primary border border-primary/20 hover:bg-primary hover:text-white rounded-lg transition-all"
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
                <button
                  onClick={() => handleDelete(m.id)}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-red-500 border border-red-100 hover:bg-red-500 hover:text-white rounded-lg transition-all"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md animate-scaleIn">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h3 className="font-display text-xl font-bold text-dark">{editMember ? 'Edit Member' : 'Add Team Member'}</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-dark p-1 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {error && <div className="p-3 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100">{error}</div>}

              {/* Photo */}
              <div className="flex flex-col items-center gap-3">
                <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-100 ring-4 ring-gray-100">
                  {imagePreview ? (
                    <img src={imagePreview} alt="preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                      <UserCircle className="w-12 h-12" />
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="flex items-center gap-2 text-xs text-primary border border-primary/20 px-4 py-2 rounded-lg hover:bg-primary/5 transition-colors"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {imagePreview ? 'Change Photo' : 'Upload Photo'}
                </button>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
              </div>

              <div>
                <label className="admin-label">Full Name *</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="form-input" placeholder="e.g. Chef Arjun Sharma" />
              </div>
              <div>
                <label className="admin-label">Role / Position *</label>
                <input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="form-input" placeholder="e.g. Head Chef" />
              </div>
              <div>
                <label className="admin-label">Bio</label>
                <textarea
                  rows={3}
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  className="form-input resize-none"
                  placeholder="A brief description of their experience and role…"
                />
              </div>
            </div>
            <div className="flex gap-3 p-6 border-t border-gray-100">
              <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-dark text-sm hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button onClick={handleSave} disabled={saving} className="flex-1 btn-primary py-2.5 text-sm flex items-center justify-center gap-2 disabled:opacity-60">
                {saving
                  ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  : (editMember ? 'Save Changes' : 'Add Member')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
