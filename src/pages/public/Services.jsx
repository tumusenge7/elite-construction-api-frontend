import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config/api';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Phone } from 'lucide-react';

const fallbackServices = [
  {
    slug: 'architectural-structural-design',
    name: 'Architectural & Structural Design',
    category: 'Design',
    description: 'From concept sketches to construction documents — beautiful, safe, and buildable designs.',
    benefits: ['Innovative buildable designs', 'Structural integrity & safety', 'Approval-ready documents', 'Efficient use of space'],
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80',
  },
  {
    slug: 'infrastructure-management',
    name: 'Infrastructure Management',
    category: 'Construction',
    description: 'Planning, delivery, and management of roads, bridges, drainage, and utilities engineered to last.',
    benefits: ['Durable long-lasting assets', 'Code-compliant delivery', 'Efficient project delivery', 'Reduced lifecycle costs'],
    image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80',
  },
  {
    slug: 'project-management',
    name: 'Project Management',
    category: 'Management',
    description: 'End-to-end construction project management keeping projects on time, on budget, and on spec.',
    benefits: ['Budget management', 'Timeline planning', 'Quality control', 'Risk management'],
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
  },
  {
    slug: 'green-building-consultancy',
    name: 'Green Building Consultancy',
    category: 'Design',
    description: 'Sustainability consultancy for energy efficiency, renewables, green materials, and certification.',
    benefits: ['Lower energy bills', 'Healthier indoor spaces', 'Reduced carbon footprint', 'Certification support'],
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80',
  },
  {
    slug: 'interior-design',
    name: 'Interior Design',
    category: 'Design',
    description: 'Professional interior design that balances aesthetics, comfort, and practicality.',
    benefits: ['Space planning', 'Color consultation', 'Furniture selection', 'Lighting design'],
    image: 'https://images.unsplash.com/photo-1567016432779-094069956ea5?w=1200&q=80',
  },
  {
    slug: 'mep',
    name: 'MEP Engineering',
    category: 'Construction',
    description: 'Mechanical, electrical, and plumbing engineering for comfortable, safe, and efficient buildings.',
    benefits: ['HVAC design & installation', 'Electrical systems & lighting', 'Plumbing & drainage', 'Fire protection'],
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1200&q=80',
  },
];

const normalize = (s) => ({
  ...s,
  benefits: typeof s.benefits === 'string'
    ? s.benefits.split(',').map(b => b.trim()).filter(Boolean)
    : Array.isArray(s.benefits) ? s.benefits : [],
});

const CATEGORY_COLORS = {
  design: '#7c3aed',
  construction: '#2563EB',
  management: '#16a34a',
  default: '#f97316',
};

function categoryColor(cat = '') {
  return CATEGORY_COLORS[cat.toLowerCase()] || CATEGORY_COLORS.default;
}

export default function Services() {
  const [services, setServices] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetch(API_BASE_URL + '/api/services/with-images?status=active')
      .then(r => r.json())
      .then(json => {
        if (!mounted) return;
        const items = (json.data || []).map(normalize);
        setServices(items.length ? items : fallbackServices);
      })
      .catch(() => { if (mounted) setServices(fallbackServices); });
    return () => { mounted = false; };
  }, []);

  return (
    <>
      {/* ── Hero ── */}
      <section style={{ background: '#0F172A', position: 'relative', overflow: 'hidden', padding: '96px 0 80px' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: "url('/images/construction-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.08 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(15,23,42,0.9), rgba(15,23,42,0.6))' }} />
        <div style={{ position: 'absolute', top: '-6rem', left: '-6rem', width: '28rem', height: '28rem', borderRadius: '50%', background: 'rgba(249,115,22,0.1)', filter: 'blur(90px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-6rem', right: '-6rem', width: '28rem', height: '28rem', borderRadius: '50%', background: 'rgba(37,99,235,0.08)', filter: 'blur(90px)', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', maxWidth: 720, margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <span style={{ height: 2, width: 32, background: '#f97316', display: 'block', borderRadius: 2 }} />
            <span style={{ color: '#fb923c', fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.25em' }}>What We Do</span>
            <span style={{ height: 2, width: 32, background: '#f97316', display: 'block', borderRadius: 2 }} />
          </div>
          <h1 style={{ margin: '0 0 20px', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, color: '#fff', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
            Our{' '}
            <span style={{ background: 'linear-gradient(to right, #fb923c, #f97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Core Services
            </span>
          </h1>
          <p style={{ margin: 0, fontSize: 17, color: '#94a3b8', lineHeight: 1.7, maxWidth: 520, marginLeft: 'auto', marginRight: 'auto' }}>
            Comprehensive construction solutions from concept to completion — delivered by Rwanda's most trusted team.
          </p>
        </div>
      </section>

      {/* ── Services Grid ── */}
      <section style={{ background: '#F8FAFC', padding: '72px 0 80px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>

          {services === null ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 28 }}>
              {[...Array(6)].map((_, i) => (
                <div key={i} style={{ height: 420, borderRadius: 20, background: '#e2e8f0' }} />
              ))}
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 28 }}>
              {services.map((s, i) => {
                const imageUrl = s.image
                  ? s.image.startsWith('http') ? s.image : `${API_BASE_URL}${s.image}`
                  : null;
                const slug = s.slug || s._id;
                const color = categoryColor(s.category);

                return (
                  <Link key={s._id || i} to={`/services/${slug}`} style={{ textDecoration: 'none', display: 'flex' }}>
                    <div
                      style={{
                        width: '100%', borderRadius: 20, overflow: 'hidden',
                        border: '1px solid #e2e8f0', background: '#fff',
                        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                        display: 'flex', flexDirection: 'column',
                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 48px rgba(0,0,0,0.12)'; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)'; }}
                    >
                      {/* Image */}
                      <div style={{ position: 'relative', height: 220, overflow: 'hidden', background: '#0F172A', flexShrink: 0 }}>
                        {imageUrl ? (
                          <img src={imageUrl} alt={s.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.07)'}
                            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                          />
                        ) : (
                          <div style={{ width: '100%', height: '100%', background: `linear-gradient(135deg, #0F172A, ${color})` }} />
                        )}
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,0.65) 0%, transparent 55%)' }} />

                        {/* Number badge */}
                        <div style={{
                          position: 'absolute', top: 14, left: 14,
                          width: 36, height: 36, borderRadius: '50%',
                          background: '#f97316', color: '#fff',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontWeight: 800, fontSize: 13, boxShadow: '0 2px 8px rgba(249,115,22,0.4)',
                        }}>
                          {String(i + 1).padStart(2, '0')}
                        </div>

                        {/* Category badge */}
                        {s.category && (
                          <div style={{
                            position: 'absolute', top: 14, right: 14,
                            background: color + 'ee', color: '#fff',
                            padding: '3px 10px', borderRadius: 999,
                            fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em',
                          }}>
                            {s.category}
                          </div>
                        )}
                      </div>

                      {/* Body */}
                      <div style={{ padding: '22px 24px 24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                        <h3 style={{ margin: '0 0 10px', fontSize: 18, fontWeight: 800, color: '#0F172A', lineHeight: 1.3 }}>
                          {s.name}
                        </h3>
                        {s.description && (
                          <p style={{
                            margin: '0 0 18px', fontSize: 13.5, color: '#64748b', lineHeight: 1.65,
                            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
                          }}>
                            {s.description}
                          </p>
                        )}

                        {/* Benefits */}
                        {s.benefits?.length > 0 && (
                          <ul style={{ margin: '0 0 20px', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 7 }}>
                            {s.benefits.slice(0, 3).map((b, bi) => (
                              <li key={bi} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#374151' }}>
                                <CheckCircle size={14} style={{ color, flexShrink: 0 }} />
                                {b}
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* CTA */}
                        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color, fontWeight: 700, fontSize: 13 }}>
                            Learn More <ArrowRight size={14} />
                          </div>
                          <div style={{ width: 32, height: 32, borderRadius: '50%', background: color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <ArrowRight size={14} style={{ color }} />
                          </div>
                        </div>
                      </div>

                      {/* Bottom accent */}
                      <div style={{ height: 3, background: `linear-gradient(to right, ${color}, ${color}88)` }} />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: '#0F172A', padding: '72px 24px' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(249,115,22,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <Phone size={24} style={{ color: '#f97316' }} />
          </div>
          <h2 style={{ margin: '0 0 14px', fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', fontWeight: 800, color: '#fff', lineHeight: 1.2 }}>
            Need a Custom Solution?
          </h2>
          <p style={{ margin: '0 0 36px', fontSize: 16, color: '#94a3b8', lineHeight: 1.7 }}>
            Every project is unique. Contact us to discuss your specific requirements and get a free consultation.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              to="/contact"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: '#f97316', color: '#fff',
                padding: '13px 32px', borderRadius: 12,
                fontWeight: 700, fontSize: 15, textDecoration: 'none',
                boxShadow: '0 4px 20px rgba(249,115,22,0.35)',
                transition: 'background 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#ea580c'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#f97316'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Talk to Our Team <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
