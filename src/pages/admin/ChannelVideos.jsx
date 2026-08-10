import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config/api';
import { uploads } from '../../services/api';
import { Loader2, Trash2, Plus, Pencil, Eye, EyeOff, Upload, X, Download } from 'lucide-react';

const empty = { videoId: '', title: '', description: '', thumbnail: '', file: '', type: 'youtube', isFeatured: true, status: 'active' };

export default function AdminChannelVideos() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const token = localStorage.getItem('token');

  const fetch_ = () => {
    setLoading(true);
    fetch(API_BASE_URL + '/api/channel-videos', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(j => setItems(j.data || [])).catch(() => {})
      .finally(() => setLoading(false));
  };
  useEffect(fetch_, [token]);

  const generateReport = async () => {
    const res = await fetch(API_BASE_URL + '/api/analytics/channel-videos-report', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return alert('Failed to generate report');
    const blob = new Blob([await res.text()], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const filename = `channel-videos-report-${new Date().toISOString().slice(0, 10)}.csv`;
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  const openCreate = () => {
    setForm(empty); setEditId(null); setSelectedFile(null); setModal(true);
  };

  const openEdit = (item) => {
    setForm({ videoId: item.videoId || '', title: item.title || '', description: item.description || '', thumbnail: item.thumbnail || '', file: item.file || '', type: item.type || 'youtube', isFeatured: item.isFeatured ?? true, status: item.status || 'active' });
    setEditId(item._id); setSelectedFile(null); setModal(true);
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploads.upload(file, 'videos');
      setForm(f => ({ ...f, file: res.data.data.path }));
      setSelectedFile(file);
    } catch (err) {
      alert('Upload failed: ' + (err.response?.data?.message || err.message));
    } finally {
      setUploading(false);
    }
  };

  const clearUploaded = () => {
    setForm(f => ({ ...f, file: '' }));
    setSelectedFile(null);
  };

  const save = async (e) => {
    e.preventDefault(); setSaving(true);
    const isUpload = form.type === 'upload';
    const payload = {
      title: form.title,
      description: form.description,
      thumbnail: form.thumbnail,
      type: form.type,
      file: isUpload ? form.file : undefined,
      videoId: isUpload ? undefined : form.videoId.trim(),
      isFeatured: form.isFeatured === true || form.isFeatured === 'true',
      status: form.status,
    };
    try {
      const url = editId ? `/api/channel-videos/${editId}` : '/api/channel-videos';
      const res = await fetch(url, {
        method: editId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!json.success) alert(json.message || 'Failed to save');
      setModal(false); setForm(empty); setEditId(null); setSelectedFile(null); fetch_();
    } finally {
      setSaving(false);
    }
  };

  const del = async (id) => {
    if (!confirm('Remove this video from the curated list?')) return;
    await fetch(API_BASE_URL + `/api/channel-videos/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    fetch_();
  };

  const statusColor = { active: 'bg-green-50 text-green-700', inactive: 'bg-gray-100 text-gray-500' };
  const thumbFor = v => v.thumbnail || (v.videoId ? `https://img.youtube.com/vi/${v.videoId}/mqdefault.jpg` : null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#1a3a5c]">Channel Videos</h1>
        <div className="flex items-center gap-3">
          <button onClick={generateReport} className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-700">
            <Download size={16} /> Generate Report (CSV)
          </button>
          <button onClick={openCreate} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700">
            <Plus size={16} /> Add Video
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 className="animate-spin text-blue-600" size={28} /></div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 font-medium text-gray-600 text-left">Thumb</th>
                <th className="px-4 py-3 font-medium text-gray-600 text-left">Type</th>
                <th className="px-4 py-3 font-medium text-gray-600 text-left">ID / File</th>
                <th className="px-4 py-3 font-medium text-gray-600 text-left">Title</th>
                <th className="px-4 py-3 font-medium text-gray-600 text-left">Featured</th>
                <th className="px-4 py-3 font-medium text-gray-600 text-left">Status</th>
                <th className="px-4 py-3 font-medium text-gray-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-12 text-gray-400">No videos found</td></tr>
              ) : items.map(v => (
                <tr key={v._id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    {thumbFor(v)
                      ? <img src={thumbFor(v)} alt="" className="w-16 h-9 rounded object-cover" />
                      : <div className="w-16 h-9 bg-gray-100 rounded flex items-center justify-center text-gray-400 text-xs">no thumb</div>}
                  </td>
                  <td className="px-4 py-3 capitalize text-xs font-medium text-gray-600">{v.type || 'youtube'}</td>
                  <td className="px-4 py-3 text-gray-500 font-mono text-xs break-all max-w-[180px]">{v.type === 'upload' ? (v.file ? 'uploaded' : '—') : (v.videoId || '—')}</td>
                  <td className="px-4 py-3 font-medium text-gray-800 line-clamp-1">{v.title}</td>
                  <td className="px-4 py-3">{v.isFeatured ? <Eye size={16} className="text-green-600" /> : <EyeOff size={16} className="text-gray-400" />}</td>
                  <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor[v.status] || 'bg-gray-100 text-gray-500'}`}>{v.status}</span></td>
                  <td className="px-4 py-3 flex items-center justify-end gap-2">
                    <button onClick={() => openEdit(v)} className="text-blue-400 hover:text-blue-600"><Pencil size={15} /></button>
                    <button onClick={() => del(v._id)} className="text-red-400 hover:text-red-600"><Trash2 size={15} /></button>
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
            <h2 className="font-bold text-[#1a3a5c]">{editId ? 'Edit Video' : 'Add Video'}</h2>
            <form onSubmit={save} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Source</label>
                <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500">
                  <option value="youtube">YouTube</option>
                  <option value="upload">Upload video</option>
                </select>
              </div>

              {form.type === 'youtube' ? (
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">YouTube Video ID *</label>
                  <input required value={form.videoId} onChange={e => setForm(f => ({ ...f, videoId: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                    placeholder="e.g. dQw4w9WgXcQ" />
                  <p className="text-xs text-gray-400 mt-1">The 11-character ID from a YouTube URL.</p>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Upload video file *</label>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex items-center gap-2 cursor-pointer bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded text-sm font-medium hover:bg-gray-50">
                      <input
                        required
                        type="file"
                        accept="video/*"
                        className="hidden"
                        onChange={handleUpload}
                        disabled={uploading}
                      />
                      <Upload size={15} /> {uploading ? 'Uploading...' : 'Choose file'}
                    </label>
                    {selectedFile && (
                      <button type="button" onClick={clearUploaded} className="text-red-400 hover:text-red-600"><X size={14} /></button>
                    )}
                  </div>
                  {selectedFile && <p className="text-xs text-gray-500 mt-1">{selectedFile.name}</p>}
                  {!selectedFile && form.file && <p className="text-xs text-gray-500 mt-1">Current: {form.file}</p>}
                  <input type="hidden" name="file" value={form.file} />
                  <p className="text-xs text-gray-400 mt-1">MP4, WebM, MOV. Max 50 MB.</p>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Title *</label>
                <input required value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
                <textarea rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
              </div>
              {form.type === 'youtube' && (
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Thumbnail URL (optional)</label>
                  <input value={form.thumbnail} onChange={e => setForm(f => ({ ...f, thumbnail: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" placeholder="Leave blank for default YouTube thumbnail" />
                </div>
              )}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Featured</label>
                  <select value={form.isFeatured} onChange={e => setForm(f => ({ ...f, isFeatured: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500">
                    <option value={true}>Yes — show on homepage</option>
                    <option value={false}>No</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Status</label>
                  <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500">
                    {['active', 'inactive'].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setModal(false)} className="flex-1 border border-gray-200 rounded-lg py-2 text-sm font-medium text-gray-600 hover:bg-gray-50">Cancel</button>
                <button type="submit" disabled={saving || uploading} className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm font-semibold hover:bg-blue-700 disabled:opacity-50">
                  {saving ? 'Saving...' : editId ? 'Update Video' : 'Create Video'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
