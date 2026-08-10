import { useState } from 'react';
import { API_BASE_URL } from '../../config/api';

export default function MagicLinkLogin() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [verifyUrl, setVerifyUrl] = useState('');
  const [sent, setSent] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/magic-link`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const json = await res.json();
      if (json.verifyUrl) {
        setVerifyUrl(json.verifyUrl);
        setSent(true);
      } else {
        alert(json.message || 'Failed to request magic link');
      }
    } catch {
      alert('Failed to request magic link');
    } finally {
      setSubmitting(false);
    }
  };

  const openLink = () => {
    window.location.href = verifyUrl;
  };

  return (
    <div className="min-h-screen bg-[#12263f] text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
          <div className="flex justify-center mb-6">
              <div className="w-12 h-12 rounded-xl bg-red-600 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </div>
            </div>
          <h1 className="text-2xl font-bold text-center mb-2">Admin Magic Link</h1>
          <p className="text-sm text-slate-300 text-center mb-6">
            Enter your admin email to receive a magic link and sign in instantly.
          </p>

          {sent && verifyUrl ? (
            <div className="space-y-4">
              <p className="text-sm text-green-300">Magic link generated. Click below to sign in.</p>
              <button
                onClick={openLink}
                className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                Open Magic Link
              </button>
              <p className="text-xs text-slate-400 break-all text-center">{verifyUrl}</p>
              <button
                onClick={() => { setSent(false); setVerifyUrl(''); setEmail(''); }}
                className="w-full text-sm text-slate-300 hover:text-white underline"
              >
                Use a different email
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Admin Email</label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0f1e33] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-red-400"
                  placeholder="admin@eliteconstruction.com"
                />
              </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-all hover:scale-105 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {submitting ? 'Sending…' : 'Send Magic Link'}
            </button>
          </form>
          )}
        </div>
        <p className="text-center text-xs text-slate-400 mt-6">
          By continuing, you agree to the Elite Construction admin policy.
        </p>
      </div>
    </div>
  );
}
