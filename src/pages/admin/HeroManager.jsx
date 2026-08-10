import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config/api';
import { heroSections } from '../../services/api';
import { Loader2, Trash2, Plus, Pencil, Upload, X, Save, Copy, Check } from 'lucide-react';

const DEFAULTS = {
  heroImage: '',
  badgeText: 'Elite Construction Platform',
  titleLine1: 'Building Excellence',
  titleLine2: 'Delivering Trust',
  description: "Build Smarter. Build Better. Build with Elite. Precision, transparency, and top-tier craftsmanship — from kitchen remodels to full commercial builds.",
  primaryBtnText: 'Get a Free Quote',
  primaryBtnLink: '/contact',
  secondaryBtnText: 'View Our Work',
  secondaryBtnLink: '/projects',
  isActive: true,
};

export default function AdminHeroManager() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(DEFAULTS);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const fetch_ = () => {
    setLoading(true);
    heroSections.list({ limit: 50 })
      .then(r => setItems(r.data.data || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  };
  useEffect(fetch_, []);

  const openEdit = (item) => {
    setForm({
      heroImage: item.heroImage || '',
      badgeText: item.badgeText || '',
      titleLine1: item.titleLine1 || '',
      titleLine2: item.titleLine2 || '',
      description: item.description || '',
      primaryBtnText: item.primaryBtnText || '',
      primaryBtnLink: item.primaryBtnLink || '',
      secondaryBtnText: item.secondaryBtnText || '',
      secondaryBtnLink: item.secondaryBtnLink || '',
      isActive: item.isActive !== undefined ? item.isActive : true,
    });
    setEditId(item._id);
    setModal(true);
  };

  const openCreate = () => {
    setForm(DEFAULTS);
    setEditId(null);
    setModal(true);
  };

  const MAX_FILE_SIZE = 500 * 1024 * 1024; // 500MB

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_FILE_SIZE) {
      alert(`File is too large. Maximum size is ${MAX_FILE_SIZE / (1024 * 1024)}MB.`);
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch(API_BASE_URL + '/api/hero/upload?category=hero', {
        method: 'POST',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        body: fd,
      });
      const json = await res.json();
      if (json.success) {
        setForm(f => ({ ...f, heroImage: json.data.path }));
      } else {
        alert(json.message || 'Upload failed');
      }
    } catch {
      alert('Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleImagePaste = async (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    const item = items[0];
    if (!item.type.startsWith('image/')) return;
    const file = item.getAsFile();
    if (file.size > 100 * 1024 * 1024) {
      alert('Pasted image is too large. Maximum size is 100MB.');
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch(API_BASE_URL + '/api/hero/upload?category=hero', {
        method: 'POST',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        body: fd,
      });
      const json = await res.json();
      if (json.success) {
        setForm(f => ({ ...f, heroImage: json.data.path }));
      } else {
        alert(json.message || 'Upload failed');
      }
    } catch {
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const copyApiUrl = (url) => {
    navigator.clipboard.writeText(url).then(() => {
      setCopiedId(url);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (!form.heroImage) {
        alert('A hero image is required.');
        setSaving(false);
        return;
      }
      if (editId) {
        await heroSections.update(editId, form);
      } else {
        await heroSections.create(form);
      }
      setModal(false);
      setForm(DEFAULTS);
      setEditId(null);
      fetch_();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const del = async (id) => {
    if (!confirm('Delete this hero preset?')) return;
    try {
      await heroSections.delete(id);
      fetch_();
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  const toggleActive = async (item) => {
    const updated = { ...item, isActive: !item.isActive };
    try {
      await heroSections.update(item._id, updated);
      setItems(prev => prev.map(i => (i._id === item._id ? updated : i)));
    } catch {
      alert('Failed to update active status');
    }
  };

  if (loading) {
    return <div className="flex justify-center py-16"><Loader2 className="animate-spin text-blue-600" size={28} /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1a3a5c]">Hero Manager</h1>
          <p className="text-gray-500 text-sm mt-1">Manage the homepage hero section: images, headlines, buttons, and content</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700"
        >
          <Plus size={16} /> Add Hero Preset
        </button>
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <Plus className="text-gray-400" size={24} />
          </div>
          <h3 className="font-semibold text-gray-700 mb-1">No hero presets yet</h3>
          <p className="text-gray-500 text-sm mb-4">Create one to manage the homepage hero section.</p>
          <button
            onClick={openCreate}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700"
          >
            <Plus size={16} /> Add Hero Preset
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(item => (
            <div key={item._id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="aspect-video bg-gray-100 overflow-hidden">
                {item.heroImage ? (
                  <img src={item.heroImage} alt={item.titleLine1} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300">No image</div>
                )}
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-[#1a3a5c]">{item.titleLine1} {item.titleLine2}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${item.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {item.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <p className="text-xs text-gray-500 line-clamp-2">{item.description || '—'}</p>
                <div className="flex items-center gap-2 pt-2">
                  <button
                    onClick={() => openEdit(item)}
                    className="p-1.5 text-[#3b82f6] hover:bg-blue-50 rounded-lg transition-all"
                    title="Edit"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => toggleActive(item)}
                    className={`p-1.5 rounded-lg transition-all ${item.isActive ? 'text-gray-600 hover:bg-gray-100' : 'text-green-600 hover:bg-green-50'}`}
                    title={item.isActive ? 'Deactivate' : 'Activate'}
                  >
                    <Save size={15} />
                  </button>
                  <button
                    onClick={() => copyApiUrl(`${window.location.origin}/api/hero/active`)}
                    className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all"
                    title="Copy public API URL"
                  >
                    {copiedId === `${window.location.origin}/api/hero/active` ? <Check size={15} /> : <Copy size={15} />}
                  </button>
                  <button
                    onClick={() => del(item._id)}
                    className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition-all ml-auto"
                    title="Delete"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl p-6" onClick={e => e.stopPropagation()} onPaste={handleImagePaste}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-[#1a3a5c]">{editId ? 'Edit Hero Preset' : 'Add Hero Preset'}</h2>
              <button
                type="button"
                onClick={() => setModal(false)}
                className="p-1 text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={save} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Hero Image *</label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={form.heroImage || ''}
                    onChange={e => setForm(f => ({ ...f, heroImage: e.target.value }))}
                    className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Image URL (or paste image to upload)"
                  />
                  <label className="shrink-0 px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg cursor-pointer transition-all flex items-center gap-1.5">
                    {uploading ? <Loader2 className="animate-spin" size={14} /> : <Upload size={14} />}
                    {uploading ? 'Uploading...' : 'Upload'}
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
                  </label>
                </div>
                {form.heroImage ? (
                  <div className="mt-2 w-32 h-20 rounded border border-gray-200 overflow-hidden">
                    <img src={form.heroImage} alt="preview" className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-gray-400">Upload an image or paste one (Ctrl+V) from clipboard</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Badge Text</label>
                  <input
                    value={form.badgeText || ''}
                    onChange={e => setForm(f => ({ ...f, badgeText: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="flex items-end">
                  <label className="flex items-center gap-2 text-sm text-gray-700">
                    <input
                      type="checkbox"
                      checked={form.isActive}
                      onChange={e => setForm(f => ({ ...f, isActive: e.target.checked }))}
                      className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    Active on homepage
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Title Line 1 *</label>
                  <input
                    required
                    value={form.titleLine1 || ''}
                    onChange={e => setForm(f => ({ ...f, titleLine1: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Title Line 2 *</label>
                  <input
                    required
                    value={form.titleLine2 || ''}
                    onChange={e => setForm(f => ({ ...f, titleLine2: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={form.description || ''}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Primary Button Text</label>
                  <input
                    value={form.primaryBtnText || ''}
                    onChange={e => setForm(f => ({ ...f, primaryBtnText: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Primary Button Link</label>
                  <input
                    value={form.primaryBtnLink || ''}
                    onChange={e => setForm(f => ({ ...f, primaryBtnLink: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Secondary Button Text</label>
                  <input
                    value={form.secondaryBtnText || ''}
                    onChange={e => setForm(f => ({ ...f, secondaryBtnText: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Secondary Button Link</label>
                  <input
                    value={form.secondaryBtnLink || ''}
                    onChange={e => setForm(f => ({ ...f, secondaryBtnLink: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModal(false)}
                  className="flex-1 border border-gray-200 rounded-lg py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm font-semibold hover:bg-blue-700 disabled:opacity-50"
                >
                  {saving ? 'Saving...' : (editId ? 'Update' : 'Create')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
