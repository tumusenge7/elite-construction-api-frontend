import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config/api';
import { uploads } from '../../services/api';
import { Loader2, Trash2, Plus, Pencil, ImagePlus, X } from 'lucide-react';

const empty = { title: '', slug: '', excerpt: '', content: '', status: 'draft', featuredImage: '', leftVideoUrl: '', rightVideoUrl: '' };

export default function AdminBlog() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const token = localStorage.getItem('token');

  const fetch_ = () => {
    setLoading(true);
    fetch(API_BASE_URL + '/api/blog', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(j => setItems(j.data || [])).catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(fetch_, [token]);

  const openCreate = () => {
    setEditId(null);
    setForm(empty);
    setSelectedFile(null);
    setPreview(null);
    setModal(true);
  };

  const openEdit = (item) => {
    setForm({
      title: item.title, slug: item.slug || '', excerpt: item.excerpt || '', content: item.content || '',
      status: item.status || 'draft', featuredImage: item.featuredImage || '',
      leftVideoUrl: item.leftVideoUrl || '', rightVideoUrl: item.rightVideoUrl || '',
    });
    setEditId(item._id);
    setPreview(item.featuredImage || null);
    setSelectedFile(null);
    setModal(true);
  };

  const save = async (e) => {
    e.preventDefault();
    let featuredImage = form.featuredImage || null;

    if (selectedFile) {
      try {
        const res = await uploads.upload(selectedFile, 'blog');
        featuredImage = res.data.data.path;
      } catch (err) {
        alert('Image upload failed: ' + (err.response?.data?.message || err.message));
        return;
      }
    }

    setSaving(true);
    try {
      const url = editId ? `/api/blog/${editId}` : '/api/blog';
      const res = await fetch(url, {
        method: editId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...form, featuredImage }),
      });
      if (!res.ok) throw new Error((await res.json()).message || res.statusText);
      setModal(false);
      setForm(empty); setEditId(null); setSelectedFile(null); setPreview(null);
      fetch_();
    } catch (err) {
      alert(err.message || 'Failed to save post.');
    } finally {
      setSaving(false);
    }
  };

  const uploadVideo = async (e, field) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      const res = await uploads.upload(f, 'blog');
      const url = res.data.data.path;
      setForm(prev => ({ ...prev, [field]: url }));
    } catch (err) {
      alert('Video upload failed: ' + (err.response?.data?.message || err.message));
    }
  };

  const del = async (id) => {
    if (!confirm('Delete?')) return;
    await fetch(API_BASE_URL + `/api/blog/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    fetch_();
  };

  const statusColor = { draft: 'bg-gray-100 text-gray-500', published: 'bg-green-50 text-green-700', archived: 'bg-amber-50 text-amber-700' };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#1a3a5c]">Blog Posts</h1>
        <button onClick={openCreate} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700">
          <Plus size={16} /> New Post
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 className="animate-spin text-blue-600" size={28} /></div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 font-medium text-gray-600 text-left">Image</th>
                <th className="px-4 py-3 font-medium text-gray-600 text-left">Title</th>
                <th className="px-4 py-3 font-medium text-gray-600 text-left">Status</th>
                <th className="px-4 py-3 font-medium text-gray-600 text-left">Published</th>
                <th className="px-4 py-3 font-medium text-gray-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-12 text-gray-400">No blog posts found</td></tr>
              ) : items.map(b => (
                <tr key={b._id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    {b.featuredImage
                      ? <img src={b.featuredImage} alt="" className="w-10 h-10 rounded object-cover" />
                      : <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center"><ImagePlus size={16} className="text-gray-400" /></div>}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-800">{b.title}</td>
                  <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor[b.status] || 'bg-gray-100 text-gray-500'}`}>{b.status}</span></td>
                  <td className="px-4 py-3 text-gray-500">{b.publishedAt ? new Date(b.publishedAt).toLocaleDateString() : '—'}</td>
                  <td className="px-4 py-3 flex items-center justify-end gap-2">
                    <button onClick={() => openEdit(b)} className="text-blue-400 hover:text-blue-600"><Pencil size={15} /></button>
                    <button onClick={() => del(b._id)} className="text-red-400 hover:text-red-600"><Trash2 size={15} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <h2 className="font-bold text-[#1a3a5c]">{editId ? 'Edit Post' : 'New Post'}</h2>
            <form onSubmit={save} className="space-y-3">
              {[['title', 'Title', true], ['slug', 'Slug'], ['excerpt', 'Excerpt']].map(([k, l, req]) => (
                <div key={k}>
                  <label className="block text-xs font-medium text-gray-600 mb-1">{l}</label>
                  <input
                    required={!!req}
                    value={form[k]}
                    onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
              ))}

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Featured Image</label>
                {preview && (
                  <div className="mb-2 w-24 h-16 rounded border border-gray-200 overflow-hidden">
                    <img src={preview} alt="Featured preview" className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <label className="inline-block cursor-pointer bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded text-sm font-medium hover:bg-gray-50">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={e => {
                        const f = e.target.files[0];
                        if (f) { setSelectedFile(f); setPreview(URL.createObjectURL(f)); }
                      }}
                    />
                    Choose Image
                  </label>
                  {preview && (
                    <button
                      type="button"
                      onClick={() => { setSelectedFile(null); setPreview(null); setForm(f => ({ ...f, featuredImage: '' })); }}
                      className="text-red-400 hover:text-red-600"
                    ><X size={14} /></button>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-1">JPG, PNG, WEBP up to 10MB — uploaded to /uploads/blog</p>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Left Video (Sidebar)</label>
                <div className="flex items-center gap-2">
                  <input
                    value={form.leftVideoUrl}
                    onChange={e => setForm(f => ({ ...f, leftVideoUrl: e.target.value }))}
                    className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                    placeholder="https://example.com/video.mp4"
                  />
                  <label className="inline-block cursor-pointer bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded text-sm font-medium hover:bg-gray-50">
                    <input type="file" accept="video/*" className="hidden" onChange={e => uploadVideo(e, 'leftVideoUrl')} />
                    Upload
                  </label>
                </div>
                {form.leftVideoUrl && (
                  <video src={form.leftVideoUrl} className="w-full h-24 mt-2 rounded-lg object-cover" muted loop playsInline />
                )}
                <p className="text-xs text-gray-400 mt-1">MP4, WEBM, MOV up to 50MB — uploaded to /uploads/blog</p>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Right Video (Sidebar)</label>
                <div className="flex items-center gap-2">
                  <input
                    value={form.rightVideoUrl}
                    onChange={e => setForm(f => ({ ...f, rightVideoUrl: e.target.value }))}
                    className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                    placeholder="https://example.com/video.mp4"
                  />
                  <label className="inline-block cursor-pointer bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded text-sm font-medium hover:bg-gray-50">
                    <input type="file" accept="video/*" className="hidden" onChange={e => uploadVideo(e, 'rightVideoUrl')} />
                    Upload
                  </label>
                </div>
                {form.rightVideoUrl && (
                  <video src={form.rightVideoUrl} className="w-full h-24 mt-2 rounded-lg object-cover" muted loop playsInline />
                )}
                <p className="text-xs text-gray-400 mt-1">MP4, WEBM, MOV up to 50MB — uploaded to /uploads/blog</p>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Content</label>
                <textarea
                  rows={5}
                  value={form.content}
                  onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Status</label>
                <select
                  value={form.status}
                  onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                >
                  {['draft', 'published', 'archived'].map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setModal(false)} className="flex-1 border border-gray-200 rounded-lg py-2 text-sm font-medium text-gray-600 hover:bg-gray-50">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm font-semibold hover:bg-blue-700 disabled:opacity-50">
                  {saving ? 'Saving...' : editId ? 'Update Post' : 'Create Post'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
