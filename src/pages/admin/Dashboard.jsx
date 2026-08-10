import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config/api';
import { projectInteractions } from '../../services/api';
import { Link } from 'react-router-dom';
import {
  Loader2, HardHat, Grid, MessageSquare, Bell, Settings,
  BookOpen, HelpCircle, BarChart3, TrendingUp, PieChart,
} from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-all">
    <div className="flex items-center justify-between mb-3">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
        <Icon size={20} />
      </div>
    </div>
    <p className="text-2xl font-bold text-[#1a3a5c]">{value}</p>
    <p className="text-xs text-gray-500 mt-1">{label}</p>
  </div>
);

const quickLinks = [
  { label: 'Projects', path: '/admin/projects', icon: HardHat, color: 'bg-blue-50 text-blue-700 border-blue-200' },
  { label: 'Services', path: '/admin/services', icon: Grid, color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  { label: 'Messages', path: '/admin/messages', icon: MessageSquare, color: 'bg-rose-50 text-rose-700 border-rose-200' },
  { label: 'Notifications', path: '/admin/notifications', icon: Bell, color: 'bg-amber-50 text-amber-700 border-amber-200' },
  { label: 'Blog', path: '/admin/blog', icon: BookOpen, color: 'bg-cyan-50 text-cyan-700 border-cyan-200' },
  { label: 'FAQs', path: '/admin/faqs', icon: HelpCircle, color: 'bg-purple-50 text-purple-700 border-purple-200' },
  { label: 'Reports', path: '/admin/reports', icon: BarChart3, color: 'bg-violet-50 text-violet-700 border-violet-200' },
  { label: 'Settings', path: '/admin/settings', icon: Settings, color: 'bg-gray-50 text-gray-700 border-gray-200' },
];

function BarChartComponent({ data }) {
  if (!data || data.length === 0) return null;
  const max = Math.max(...data.map(d => d.count));
  return (
    <div className="space-y-2">
      {data.slice(0, 6).map((item) => (
        <div key={item.status} className="flex items-center gap-3">
          <span className="text-xs text-gray-500 w-24 truncate capitalize">{item.status?.replace(/_/g, ' ')}</span>
          <div className="flex-1 bg-gray-100 rounded-full h-4 overflow-hidden">
            <div
              className="bg-[#3b82f6] h-4 rounded-full transition-all duration-500"
              style={{ width: `${max > 0 ? (item.count / max) * 100 : 0}%` }}
            />
          </div>
          <span className="text-xs font-semibold text-gray-700 w-8 text-right">{item.count}</span>
        </div>
      ))}
    </div>
  );
}

function RevenueChart({ data }) {
  if (!data || data.length === 0) return null;
  const max = Math.max(...data.map(d => d.revenue));
  return (
    <div className="flex items-end gap-1 h-32">
      {data.slice(-8).map((item) => (
        <div key={item.month} className="flex-1 flex flex-col items-center gap-1">
          <div
            className="w-full bg-[#3b82f6] rounded-t transition-all duration-500 min-h-[4px]"
            style={{ height: `${max > 0 ? (item.revenue / max) * 100 : 0}%` }}
            title={`${item.month}: $${item.revenue?.toLocaleString()}`}
          />
          <span className="text-[9px] text-gray-400">{item.month?.slice(5)}</span>
        </div>
      ))}
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [projectsByStatus, setProjectsByStatus] = useState([]);
  const [revenue, setRevenue] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentsLoading, setCommentsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = { Authorization: `Bearer ${token}` };
        const [dashRes, statusRes, revRes] = await Promise.all([
          fetch(API_BASE_URL + '/api/analytics/dashboard', { headers }).then(r => r.json()),
          fetch(API_BASE_URL + '/api/analytics/projects-by-status', { headers }).then(r => r.json()),
          fetch(API_BASE_URL + '/api/analytics/revenue-by-month', { headers }).then(r => r.json()),
        ]);
        if (dashRes.success) setStats(dashRes.data);
        if (statusRes.success) setProjectsByStatus(statusRes.data || []);
        if (revRes.success) setRevenue(revRes.data || []);
      } catch {} finally { setLoading(false); }
    };
    fetchDashboard();
  }, []);

  useEffect(() => {
    let active = true;
    projectInteractions.listCommentsAdmin({ status: 'pending', limit: 8 })
      .then((r) => { if (active) setComments(r.data?.data || []); })
      .catch(() => { if (active) setComments([]); })
      .finally(() => { if (active) setCommentsLoading(false); });
    return () => { active = false; };
  }, []);

  const approve = async (id) => {
    try {
      await projectInteractions.updateComment(id, { status: 'approved' });
      setComments((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update comment.');
    }
  };

  const rejectComment = async (id) => {
    if (!confirm('Remove this comment?')) return;
    try {
      await projectInteractions.deleteComment(id);
      setComments((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete comment.');
    }
  };

  const downloadReport = async () => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(API_BASE_URL + '/api/analytics/projects-report', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) { alert('Download failed'); return; }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `projects-report-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      alert('Download failed');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1a3a5c]">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Welcome back. Manage your platform.</p>
        </div>
        <button
          onClick={downloadReport}
          className="inline-flex items-center gap-2 bg-[#1a3a5c] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#2a5a8c]"
        >
          Download Projects Report (CSV)
        </button>
      </div>

      {/* Stats Cards */}
      {loading ? (
        <div className="flex items-center justify-center h-32">
          <Loader2 className="animate-spin text-[#3b82f6]" size={28} />
        </div>
      ) : stats && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          <StatCard icon={HardHat} label="Active Projects" value={stats.active_projects || 0} color="bg-blue-100 text-blue-700" />
          <StatCard icon={MessageSquare} label="Unread Messages" value={stats.unread_messages || 0} color="bg-rose-100 text-rose-700" />
          <StatCard icon={Bell} label="Notifications" value={stats.upcoming_appointments || 0} color="bg-amber-100 text-amber-700" />
          <StatCard icon={TrendingUp} label="Total Revenue" value={`$${(stats.total_revenue || 0).toLocaleString()}`} color="bg-emerald-100 text-emerald-700" />
        </div>
      )}

      {/* Quick Navigation */}
      <div>
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Quick Access</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickLinks.map(({ label, path, icon: Icon, color }) => (
            <Link key={path} to={path}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border ${color} hover:shadow-md transition-all hover:-translate-y-0.5`}>
              <Icon size={22} />
              <span className="text-xs font-semibold">{label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-bold text-[#1a3a5c]">Projects by Status</h2>
              <p className="text-xs text-gray-400 mt-0.5">Distribution of all projects</p>
            </div>
            <PieChart size={18} className="text-gray-400" />
          </div>
          {loading ? (
            <div className="flex items-center justify-center py-12"><Loader2 className="animate-spin text-[#3b82f6]" size={24} /></div>
          ) : (
            <BarChartComponent data={projectsByStatus} />
          )}
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-bold text-[#1a3a5c]">Revenue Trend</h2>
              <p className="text-xs text-gray-400 mt-0.5">Monthly revenue (last 8 months)</p>
            </div>
            <TrendingUp size={18} className="text-gray-400" />
          </div>
          {loading ? (
            <div className="flex items-center justify-center py-12"><Loader2 className="animate-spin text-[#3b82f6]" size={24} /></div>
          ) : (
            <RevenueChart data={revenue} />
          )}
        </div>
      </div>

      {/* Recent Comments */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-bold text-[#1a3a5c]">Recent Comments</h2>
            <p className="text-xs text-gray-400 mt-0.5">{comments.length} pending</p>
          </div>
        </div>
        {commentsLoading ? (
          <div className="flex items-center justify-center py-12"><Loader2 className="animate-spin text-[#3b82f6]" size={24} /></div>
        ) : comments.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">No pending comments. All caught up!</p>
        ) : (
          <ul className="space-y-4">
            {comments.map((c) => (
              <li key={c._id} className="border-b border-gray-100 pb-3 last:border-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-sm font-medium text-gray-800">{c.author || 'Guest'}</span>
                    <span className="text-xs text-gray-400"> · on {c.project?.name || c.blogPost?.title || 'a project'}</span>
                    <p className="text-xs text-gray-400 mt-0.5">{new Date(c.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${c.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-500'}`}>{c.status}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1 line-clamp-2">{c.content}</p>
                <div className="flex gap-2 mt-2">
                  <button onClick={() => approve(c._id)} className="text-xs text-green-600 hover:bg-green-50 border border-green-200 px-2 py-0.5 rounded">Approve</button>
                  <button onClick={() => rejectComment(c._id)} className="text-xs text-red-600 hover:bg-red-50 border border-red-200 px-2 py-0.5 rounded">Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
