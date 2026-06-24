import { useState, useEffect, useRef } from 'react';
import { Plus, Trash2, Upload, X, ImageIcon } from 'lucide-react';
import { getGallery, deleteGalleryItem, apiUpload } from '../../lib/api';

interface GalleryItem { id: number; title: string | null; image: string; category: string | null; }

const CATEGORIES = ['food', 'ambience', 'kitchen', 'events', 'general'];

export default function GalleryAdmin() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('food');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const fileRef = useRef<HTMLInputElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);

  const load = () =>
    getGallery()
      .then((d) => { setItems(d); setLoading(false); })
      .catch(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const handleFileChange = (f: File) => {
    setFile(f);
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result as string);
    reader.readAsDataURL(f);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f && f.type.startsWith('image/')) handleFileChange(f);
  };

  const handleUpload = async () => {
    if (!file) { setError('Please select an image.'); return; }
    setUploading(true); setError('');
    try {
      const fd = new FormData();
      fd.append('image', file);
      if (title) fd.append('title', title);
      fd.append('category', category);
      await apiUpload('/gallery', fd);
      setShowModal(false);
      setFile(null); setPreview(''); setTitle(''); setCategory('food');
      load();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Remove this image from the gallery?')) return;
    await deleteGalleryItem(id).catch(() => {});
    load();
  };

  const categories = ['all', ...CATEGORIES];
  const filtered = filter === 'all' ? items : items.filter((i) => i.category === filter);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-dark">Gallery</h1>
          <p className="text-gray-400 text-sm">{items.length} images uploaded</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2 py-2.5 text-sm">
          <Plus className="w-4 h-4" /> Upload Image
        </button>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
              filter === c ? 'bg-primary text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-primary'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-card">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center shadow-card">
          <ImageIcon className="w-12 h-12 mx-auto mb-3 text-gray-200" />
          <p className="text-gray-400 text-sm">No images yet. Upload your first photo!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filtered.map((item) => (
            <div key={item.id} className="group relative rounded-xl overflow-hidden bg-gray-100 aspect-square shadow-card">
              <img src={item.image} alt={item.title || ''} className="w-full h-full object-cover" />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/55 transition-all duration-200 flex flex-col items-center justify-center gap-2">
                <button
                  onClick={() => handleDelete(item.id)}
                  className="opacity-0 group-hover:opacity-100 transition-all bg-red-600 text-white p-2 rounded-full hover:bg-red-700 shadow-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                {item.title && (
                  <p className="opacity-0 group-hover:opacity-100 transition-all text-white text-xs font-medium text-center px-2 mt-1 leading-tight">
                    {item.title}
                  </p>
                )}
              </div>
              {/* Category badge */}
              {item.category && (
                <span className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-full capitalize">
                  {item.category}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md animate-scaleIn">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h3 className="font-display text-xl font-bold text-dark">Upload Image</h3>
              <button onClick={() => { setShowModal(false); setFile(null); setPreview(''); setError(''); }}
                className="text-gray-400 hover:text-dark p-1 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {error && <div className="p-3 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100">{error}</div>}

              {/* Drop zone */}
              <div
                ref={dropRef}
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={() => fileRef.current?.click()}
                className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:border-primary/50 transition-colors"
              >
                {preview ? (
                  <img src={preview} alt="preview" className="w-full h-48 object-cover rounded-lg" />
                ) : (
                  <div className="py-8">
                    <Upload className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                    <p className="text-sm text-gray-400">Drag & drop or click to upload</p>
                    <p className="text-xs text-gray-300 mt-1">JPG, PNG, WebP up to 15 MB</p>
                  </div>
                )}
              </div>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFileChange(f); }} />

              <div>
                <label className="admin-label">Title (optional)</label>
                <input value={title} onChange={(e) => setTitle(e.target.value)} className="form-input" placeholder="e.g. Biryani Platter" />
              </div>
              <div>
                <label className="admin-label">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="form-input capitalize">
                  {CATEGORIES.map((c) => <option key={c} value={c} className="capitalize">{c}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-3 p-6 border-t border-gray-100">
              <button onClick={() => { setShowModal(false); setFile(null); setPreview(''); setError(''); }}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-dark text-sm hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button onClick={handleUpload} disabled={uploading || !file}
                className="flex-1 btn-primary py-2.5 text-sm flex items-center justify-center gap-2 disabled:opacity-60">
                {uploading
                  ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  : <><Upload className="w-4 h-4" /> Upload</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
