import { useState, useEffect, useCallback } from 'react';
import { projectInteractions } from '../../services/api';
import { Send, User, Mail, ThumbsUp, Loader2 } from 'lucide-react';

export default function ProjectComments({ projectId, blogPostId }) {
  const isBlog = Boolean(blogPostId);
  const targetId = blogPostId || projectId;
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [form, setForm] = useState({ author: '', email: '', content: '' });
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState('');

  const list = isBlog ? projectInteractions.listBlogComments : projectInteractions.listComments;
  const add = isBlog ? projectInteractions.addBlogComment : projectInteractions.addComment;

  const load = useCallback(async () => {
    if (!targetId) return;
    setLoading(true);
    setMsg('');
    try {
      const [cRes, lRes] = await Promise.all([
        list(targetId),
        isBlog ? null : projectInteractions.likeStats(targetId),
      ]);
      setComments(cRes.data?.data || []);
      if (!isBlog) {
        setLikes(lRes.data?.data?.likes || 0);
        setLiked(lRes.data?.data?.liked || false);
      }
    } catch {
      setMsg('Could not load comments.');
    } finally {
      setLoading(false);
    }
  }, [targetId, isBlog, list]);

  useEffect(() => { load(); }, [load]);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.content.trim()) return;
    setSubmitting(true);
    setMsg('');
    try {
      await add(targetId, form);
      setForm({ author: '', email: '', content: '' });
      setMsg('Thanks! Your comment is awaiting moderation.');
      await load();
    } catch (err) {
      setMsg(err.response?.data?.message || 'Could not submit comment.');
    } finally {
      setSubmitting(false);
    }
  };

  const toggleLike = async () => {
    try {
      const res = await projectInteractions.like(targetId);
      setLikes(res.data?.data?.likes || 0);
      setLiked(res.data?.data?.liked || false);
    } catch {}
  };

  return (
    <section className="mt-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[#1a3a5c]">{isBlog ? 'Comments' : 'Community'}</h2>
        {!isBlog && (
        <button
          type="button"
          onClick={toggleLike}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            liked
              ? 'bg-[#1a3a5c] text-white hover:bg-[#2a5a8c]'
              : 'bg-gray-50 text-[#1a3a5c] hover:bg-gray-100 border border-gray-200'
          }`}
        >
          <ThumbsUp size={15} className={liked ? 'fill-white' : 'fill-gray-300'} />
          {likes} Like{likes === 1 ? '' : 's'}
        </button>
        )}
      </div>

      <form onSubmit={submit} className="space-y-3 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="relative">
            <input
              type="text"
              required
              value={form.author}
              onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
              placeholder="Your name"
              className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
            />
            <User size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
          <div className="relative">
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              placeholder="Your email (optional)"
              className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
            />
            <Mail size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>
        <textarea
          required
          value={form.content}
          onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
          placeholder="Add a comment..."
          rows={3}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 resize-none"
        />
        {msg && <p className="text-sm text-amber-700">{msg}</p>}
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 bg-[#1a3a5c] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#2a5a8c] disabled:opacity-50"
        >
          {submitting ? 'Posting…' : (<>
            <Send size={14} />
            Post Comment</>)}
        </button>
      </form>

      {loading ? (
        <div className="flex items-center justify-center py-8 text-gray-400">
          <Loader2 className="animate-spin text-[#3b82f6]" size={20} />
        </div>
      ) : comments.length === 0 ? (
        <p className="text-sm text-gray-400">No comments yet. Be the first to comment.</p>
      ) : (
        <ul className="space-y-4">
          {comments.map((c) => (
            <li key={c._id} className="border-b border-gray-100 pb-3 last:border-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-sm text-gray-800">{c.author || 'Guest'}</span>
                <span className="text-xs text-gray-400">· {new Date(c.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{c.content}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
