import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config/api';
import TeamMemberCard from '../../components/team/TeamMemberCard';

export default function Team() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(API_BASE_URL + '/api/team-members');
        const json = await res.json();
        setMembers(json.data || []);
      } catch {
        // silent
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <>
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden py-24 sm:py-32"
        style={{ background: '#0F172A' }}
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/construction-bg.jpg')",
            opacity: 0.12,
          }}
        />

        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(15,23,42,0.9), rgba(15,23,42,0.6), #0F172A)',
          }}
        />

        {/* Glow blobs */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            top: '-5rem', left: '-5rem',
            width: '22rem', height: '22rem',
            background: 'rgba(37,99,235,0.1)',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            bottom: '-5rem', right: '-5rem',
            width: '22rem', height: '22rem',
            background: 'rgba(96,165,250,0.08)',
            filter: 'blur(80px)',
          }}
        />

        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(148,163,184,0.4) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
            opacity: 0.1,
          }}
        />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Label */}
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-8" style={{ background: '#3b82f6' }} />
            <span
              className="font-semibold text-xs uppercase"
              style={{ color: '#60a5fa', letterSpacing: '0.25em' }}
            >
              Our Team
            </span>
            <span className="h-px w-8" style={{ background: '#3b82f6' }} />
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            Meet Our{' '}
            <span
              style={{
                background: 'linear-gradient(to right, #60a5fa, #2563EB)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Expert Team
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg max-w-xl mx-auto leading-relaxed" style={{ color: '#94a3b8' }}>
            Meet the people behind our success and the driving force of our exceptional results.
          </p>

          <div className="mt-8 flex justify-center">
            <div
              className="h-px w-20"
              style={{ background: 'linear-gradient(to right, transparent, #2563EB, transparent)' }}
            />
          </div>
        </div>
      </section>

      {/* ── Team Grid ── */}
      <section className="py-20 sm:py-24 relative overflow-hidden" style={{ background: '#F8FAFC' }}>

        {/* Subtle top border */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, #cbd5e1, transparent)' }}
        />

        {/* Background blobs */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: '-8rem', right: '-4rem',
            width: '28rem', height: '28rem',
            borderRadius: '50%',
            background: 'rgba(37,99,235,0.04)',
            filter: 'blur(70px)',
          }}
        />
        <div
          className="absolute pointer-events-none"
          style={{
            bottom: '-8rem', left: '-4rem',
            width: '28rem', height: '28rem',
            borderRadius: '50%',
            background: 'rgba(37,99,235,0.04)',
            filter: 'blur(70px)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section header */}
          <div className="text-center mb-14">
            <p
              className="font-semibold text-xs uppercase mb-3"
              style={{ color: '#2563EB', letterSpacing: '0.2em' }}
            >
              The People Behind the Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Our Team
            </h2>
            <p className="mt-3 text-slate-500 text-base max-w-xl mx-auto">
              Meet the people behind our success
            </p>
            {/* Accent line */}
            <div className="mt-5 flex items-center justify-center gap-2">
              <div className="h-px w-12" style={{ background: '#2563EB' }} />
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#2563EB' }} />
              <div className="h-px w-12" style={{ background: '#2563EB' }} />
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-32">
              <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin" />
            </div>
          ) : members.length === 0 ? (
            <div className="text-center py-24 text-slate-400">
              <p className="text-lg">No team members found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
              {members.map((member, i) => (
                <TeamMemberCard key={member._id || i} member={member} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
