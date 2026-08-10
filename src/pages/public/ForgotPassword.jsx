import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth as authApi } from '../../services/api';
import { Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', msg: '' });
    if (!email) return setStatus({ type: 'error', msg: 'Please enter your email address.' });
    setLoading(true);
    try {
      await authApi.forgotPassword({ email });
      setSubmitted(true);
      setStatus({ type: 'success', msg: 'A password reset link has been sent to your email address.' });
    } catch (err) {
      setStatus({ type: 'error', msg: err.response?.data?.message || 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left — background */}
      <div className="hidden lg:flex flex-1 bg-cover bg-center relative" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80)` }}>
        <div className="absolute inset-0 bg-blue-900/60" />
        <div className="relative z-10 flex flex-col justify-end p-12 text-white">
          <h2 className="text-4xl font-bold leading-tight">Forgot Your Password?</h2>
          <p className="mt-3 text-blue-200 text-lg">Enter your email and we'll send you a reset link.</p>
        </div>
      </div>

      {/* Right — form */}
      <div className="flex flex-1 items-center justify-center py-12 px-6 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-xl">E</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Reset Password</h1>
            <p className="text-gray-500 mt-1">Enter your email to receive a reset link</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
            {status.msg && (
              <div className={`flex items-center gap-2 border px-4 py-3 rounded-lg text-sm mb-4 ${
                status.type === 'success'
                  ? 'bg-green-50 border-green-200 text-green-700'
                  : 'bg-red-50 border-red-200 text-red-700'
              }`}>
                {status.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                {status.msg}
              </div>
            )}

            {!submitted ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-6 flex items-center justify-center gap-2 bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50"
                >
                  {loading ? 'Sending...' : <><Send size={16} /> Send Reset Link</>}
                </button>
              </div>
            ) : (
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-6">Check your inbox for the reset link.</p>
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="w-full bg-[#1a3a5c] text-white py-2.5 rounded-lg font-semibold hover:bg-[#2a5a8c]"
                >
                  Back to Sign In
                </button>
              </div>
            )}
          </form>

          <p className="text-center text-xs text-gray-400 mt-4">
            Remember your password? <Link to="/login" className="text-blue-600 hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
