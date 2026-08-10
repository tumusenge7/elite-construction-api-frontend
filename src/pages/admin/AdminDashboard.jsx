import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../../config/api';

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  const fetchMe = () => {
    setLoading(true);
    fetch(`${API_BASE_URL}/api/auth/me`, { credentials: 'include' })
      .then((r) => r.json())
      .then((j) => { if (j.success) setUser(j.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  };
  useEffect(fetchMe, []);

  const logout = async () => {
    if (!confirm('Log out of the admin dashboard?')) return;
    setLoggingOut(true);
    try {
      await fetch(`${API_BASE_URL}/api/auth/logout`, {
        method: 'POST',
        credentials: 'include',
        headers: { Authorization: `Bearer ${localStorage.getItem('token') || ''}` },
      });
    } catch { } finally {
      setLoggingOut(false);
      window.location.href = '/admin/login';
    }
  };

  const initials = user
    ? `${user.first_name?.charAt(0) || ''}${user.last_name?.charAt(0) || ''}`
    : 'A';

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#1a3a5c] flex items-center justify-center text-white font-bold text-sm">
              {initials}
            </div>
            <div>
              <p className="font-semibold text-gray-800">Admin Dashboard</p>
              <p className="text-xs text-gray-500">Magic-link authenticated session</p>
            </div>
          </div>
          <button
            onClick={logout}
            disabled={loggingOut}
            className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold disabled:opacity-50"
          >
            {loggingOut ? 'Logging out…' : 'Logout'}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Active Admin Session</h1>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : !user ? (
          <div className="text-center py-12 text-gray-500">Session could not be loaded.</div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-3">
              <h2 className="text-sm font-medium text-gray-500">Account</h2>
              <p className="text-lg font-semibold text-gray-900">{user.first_name} {user.last_name}</p>
              <p className="text-sm text-gray-600">{user.email}</p>
              <p className="text-sm text-gray-600">{user.phone || '—'}</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-3">
              <h2 className="text-sm font-medium text-gray-500">Authorization</h2>
              <p className="text-lg font-semibold text-gray-900 capitalize">{user.role || 'admin'}</p>
              <p className="text-sm text-gray-600">Status: <span className="font-medium">{user.status}</span></p>
              <p className="text-sm text-gray-600">Auth method: Magic Link (cookie session)</p>
            </div>
          </div>
        )}

        <div className="mt-8 bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-sm font-medium text-gray-500 mb-3">Actions</h2>
          <button
            onClick={logout}
            disabled={loggingOut}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-semibold disabled:opacity-50"
          >
            {loggingOut ? 'Logging out…' : 'Logout session'}
          </button>
        </div>
      </main>
    </div>
  );
}
