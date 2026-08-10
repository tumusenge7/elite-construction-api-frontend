import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { API_BASE_URL } from '../../config/api';
import { Save, Smartphone, Shield, Trash2, Loader2, User, Upload, CheckCircle, AlertCircle } from 'lucide-react';
import { crud, auth as authApi, uploads } from '../../services/api';

const inputCls = "w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-blue-500";
const btnCls = "flex items-center justify-center gap-2 bg-[#1a3a5c] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#2a5a8c] disabled:opacity-50";

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    site_name: 'Elite Construction',
    contact_email: 'info@eliteconstruction.com',
    contact_phone: '+250 788 000 000',
    contact_address: 'KG 123 Ave, Kacyiru, Kigali',
  });
  const [profile, setProfile] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [profileStatus, setProfileStatus] = useState({ loading: false, success: '', error: '' });
  const [pwForm, setPwForm] = useState({ current_password: '', new_password: '', confirm: '' });
  const [pwStatus, setPwStatus] = useState({ loading: false, success: '', error: '' });
  const [photoStatus, setPhotoStatus] = useState({ loading: false, success: '', error: '' });
  const api = useMemo(() => crud('settings'), []);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [sRes, sessRes] = await Promise.all([
          api.list({ limit: 50 }).catch(() => ({ data: { data: [] } })),
          fetch(API_BASE_URL + '/api/sessions/mine', {
            credentials: 'include',
            headers: { Authorization: `Bearer ${localStorage.getItem('token') || ''}` },
          }).then(r => r.json()).catch(() => ({ success: false })),
        ]);
        const items = sRes?.data?.data || [];
        const map = {};
        items.forEach(s => { map[s.settingKey] = s.settingValue; });
        setSettings(prev => ({ ...prev, ...map }));
        if (sessRes?.success) setSessions(sessRes.data || []);
      } catch {} finally { setLoading(false); }
    };
    fetchAll();
  }, [api]);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profRes = await authApi.profile();
        if (profRes?.data?.data) setProfile(profRes.data.data);
      } catch {}
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => setSettings({ ...settings, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      for (const [key, value] of Object.entries(settings)) {
        await api.update(null, { settingKey: key, settingValue: value });
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {} finally { setSaving(false); }
  };

  const terminateSession = async (id) => {
    try {
      await fetch(API_BASE_URL + `/api/sessions/${id}`, { method: 'DELETE', credentials: 'include', headers: { Authorization: `Bearer ${localStorage.getItem('token') || ''}` } });
      setSessions(prev => prev.filter(s => s._id !== id));
    } catch {}
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setProfileStatus({ loading: true, success: '', error: '' });
    try {
      await authApi.updateProfile({
        first_name: profile?.first_name,
        last_name: profile?.last_name,
        phone: profile?.phone,
        profileImage: profile?.profileImage,
      });
      setProfileStatus({ loading: false, success: 'Account updated successfully.', error: '' });
    } catch (err) {
      setProfileStatus({ loading: false, success: '', error: err.response?.data?.message || 'Update failed' });
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPwStatus({ loading: false, success: '', error: '' });
    if (pwForm.new_password !== pwForm.confirm) {
      return setPwStatus({ loading: false, success: '', error: 'New passwords do not match.' });
    }
    if (pwForm.new_password.length < 8) {
      return setPwStatus({ loading: false, success: '', error: 'New password must be at least 8 characters.' });
    }
    setPwStatus({ loading: true, success: '', error: '' });
    try {
      await authApi.changePassword({
        current_password: pwForm.current_password,
        new_password: pwForm.new_password,
      });
      setPwForm({ current_password: '', new_password: '', confirm: '' });
      setPwStatus({ loading: false, success: 'Password changed successfully.', error: '' });
    } catch (err) {
      setPwStatus({ loading: false, success: '', error: err.response?.data?.message || 'Password change failed' });
    }
  };

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoStatus({ loading: true, success: '', error: '' });
    try {
      const res = await uploads.upload(file, 'profile');
      const imagePath = res.data?.path;
      await authApi.updateProfile({ profileImage: imagePath });
      setProfile(p => ({ ...p, profileImage: imagePath }));
      setPhotoStatus({ loading: false, success: 'Profile photo updated.', error: '' });
    } catch (err) {
      setPhotoStatus({ loading: false, success: '', error: err.response?.data?.message || 'Upload failed' });
    }
  };

  const photoUrl = profile?.profileImage
    ? (profile.profileImage.startsWith('http') ? profile.profileImage : `${API_BASE_URL}${profile.profileImage}`)
    : null;

  const toAlert = (s) => {
    if (s.success) return { type: 'success', msg: s.success };
    if (s.error) return { type: 'error', msg: s.error };
    return { type: '', msg: '' };
  };

  const StatusAlert = ({ s }) => s.msg ? (
    <div className={`flex items-center gap-2 border px-4 py-3 rounded-lg text-sm mb-4 ${
      s.type === 'success' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-red-50 border-red-200 text-red-700'
    }`}>
      {s.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />} {s.msg}
    </div>
  ) : null;

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="animate-spin text-[#3b82f6]" size={36} /></div>;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#1a3a5c]">Settings</h1>
        <p className="text-gray-500 text-sm">Manage system configuration</p>
      </div>

      <div className="max-w-3xl space-y-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-bold text-[#1a3a5c] mb-4">Company Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Site Name</label>
              <input name="site_name" value={settings.site_name || ''} onChange={handleChange} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#3b82f6] text-sm" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input name="contact_email" value={settings.contact_email || ''} onChange={handleChange} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#3b82f6] text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input name="contact_phone" value={settings.contact_phone || ''} onChange={handleChange} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#3b82f6] text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <input name="contact_address" value={settings.contact_address || ''} onChange={handleChange} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#3b82f6] text-sm" />
            </div>
          </div>
        </div>

        {/* Account Settings */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 bg-[#1a3a5c] rounded-lg flex items-center justify-center">
              <User size={18} className="text-white" />
            </div>
            <h2 className="font-bold text-[#1a3a5c]">Account Settings</h2>
          </div>

          {!profile ? (
            <p className="text-sm text-gray-400">Loading account details…</p>
          ) : (
            <div className="space-y-6">
              {/* Username / Name */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Username</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input
                      value={profile.first_name || ''}
                      onChange={e => setProfile({ ...profile, first_name: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input
                      value={profile.last_name || ''}
                      onChange={e => setProfile({ ...profile, last_name: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-1">Email (<span className="text-gray-600">{profile.email}</span>) cannot be changed here.</p>
              </div>

              {/* Profile Photo */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Profile Photo</h3>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full overflow-hidden bg-[#1a3a5c] flex items-center justify-center text-white text-2xl font-bold border-2 border-gray-200">
                    {photoUrl ? (
                      <img src={photoUrl} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <span>{profile.first_name?.[0]}{profile.last_name?.[0]}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <label className="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
                      <Upload size={16} />
                      <span>Choose photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        className="hidden"
                        aria-label="Upload profile photo"
                      />
                    </label>
                    <StatusAlert s={toAlert(photoStatus)} />
                  </div>
                </div>
              </div>

              {/* Change Password */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Change Password</h3>
                <StatusAlert s={toAlert(pwStatus)} />
                <form onSubmit={handlePasswordChange} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                    <input
                      type="password"
                      value={pwForm.current_password}
                      onChange={e => setPwForm({ ...pwForm, current_password: e.target.value })}
                      className={inputCls}
                      placeholder="••••••••"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                      <input
                        type="password"
                        value={pwForm.new_password}
                        onChange={e => setPwForm({ ...pwForm, new_password: e.target.value })}
                        className={inputCls}
                        placeholder="Min. 8 characters"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                      <input
                        type="password"
                        value={pwForm.confirm}
                        onChange={e => setPwForm({ ...pwForm, confirm: e.target.value })}
                        className={inputCls}
                        placeholder="Repeat new password"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button type="submit" disabled={pwStatus.loading} className={btnCls}>
                      {pwStatus.loading && <Loader2 size={16} className="animate-spin" />}
                      Change Password
                    </button>
                  </div>
                </form>
              </div>

              <div className="flex items-center justify-between pt-2">
                <StatusAlert s={toAlert(profileStatus)} />
                <button type="button" onClick={handleProfileSave} disabled={profileStatus.loading} className={btnCls}>
                  {profileStatus.loading && <Loader2 size={16} className="animate-spin" />}
                  Update Account
                </button>
              </div>
            </div>
          )}
        </div>

        <StatusAlert s={toAlert(pwStatus)} />

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-[#1a3a5c]">Active Sessions</h2>
            <Shield size={20} className="text-gray-400" />
          </div>
          {sessions.length === 0 ? (
            <p className="text-gray-400 text-sm">No active sessions</p>
          ) : (
            <div className="space-y-3">
              {sessions.map((s) => (
                <div key={s._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Smartphone size={18} className="text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-[#1a3a5c]">{s.device || 'Unknown device'}</p>
                      <p className="text-xs text-gray-500">{s.ipAddress || 'N/A'} · {new Date(s.lastActivity).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <button onClick={() => terminateSession(s._id)} className="p-1.5 text-gray-400 hover:text-red-500 transition-all"><Trash2 size={16} /></button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={handleSave} disabled={saving} className="bg-[#1a3a5c] text-white px-6 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-all hover:bg-[#1a3a5c]/90">
            {saving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
            {saved ? 'Saved!' : 'Save Settings'}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
