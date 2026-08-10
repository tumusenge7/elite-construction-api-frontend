import { useState, useEffect } from 'react';
import { contact } from '../../services/api';
import { MapPin, Phone, Mail, Clock, Send, AlertCircle, User, Tag, MessageSquare, Lock, CheckCircle, Loader2, CheckCircle2, XCircle } from 'lucide-react';
import { PHONE_PATTERNS, COUNTRY_CODES } from '../../data/countryCodes';
import WhatsAppButton from '../../components/contact/WhatsAppButton';
import { useFieldValidation } from '../../hooks/useFieldValidation';

const initialForm = {
  name: '',
  email: '',
  phone_country: 'RW',
  phone_number: '',
  subject: '',
  message: '',
};

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10 text-sm';

const INFO = [
  {
    icon: MapPin,
    label: 'Our Office',
    value: 'KG 123 Ave, Kacyiru',
    sub: 'Kigali, Rwanda',
    href: null,
    color: '#2563EB',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '+250 790 122 828',
    sub: 'Mon–Sat, 7 AM – 5 PM',
    href: 'tel:+250790122828',
    color: '#16a34a',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'info@elitegroup.com',
    sub: 'We reply within 24 hours',
    href: 'mailto:info@elitegroup.com',
    color: '#7c3aed',
  },
  {
    icon: Clock,
    label: 'Working Hours',
    value: 'Mon–Fri: 7:00 AM – 5:00 PM',
    sub: 'Sat: 8:00 AM – 12:00 PM',
    href: null,
    color: '#ea580c',
  },
];

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!success) return;
    const timer = setTimeout(() => window.location.reload(), 3000);
    return () => clearTimeout(timer);
  }, [success]);

  const emailValidation = useFieldValidation(form.email, 'email');
  const phoneValidation = useFieldValidation(
    form.phone_number.trim()
      ? `${PHONE_PATTERNS[form.phone_country]?.dialCode ?? ''}${form.phone_number.trim()}`
      : '',
    'phone'
  );

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Name must be at least 2 characters';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Enter a valid email address';
    if (form.phone_number.trim()) {
      const c = PHONE_PATTERNS[form.phone_country];
      if (c && !c.pattern.test(c.dialCode + form.phone_number.replace(/^[\s\-.()]+|[\s\-.()]+$/g, '')))
        e.phone_number = `Invalid number. Example: ${c.example}`;
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) e.subject = 'Subject must be at least 3 characters';
    if (!form.message.trim() || form.message.trim().length < 10) e.message = 'Message must be at least 10 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setError('');
    if (emailValidation.status === 'invalid') return;
    if (phoneValidation.status === 'invalid') return;
    if (!validate()) return;
    setLoading(true);
    const c = PHONE_PATTERNS[form.phone_country];
    const phone = form.phone_number.trim()
      ? `${c?.dialCode ?? ''}${form.phone_number.replace(/^[\s\-.()]+|[\s\-.()]+$/g, '')}`
      : undefined;
    try {
      await contact.submit({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone,
        subject: form.subject.trim(),
        message: form.message.trim(),
      });
      setSuccess(true);
      setForm(initialForm);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ── Hero ── */}
      <section style={{ background: '#0F172A', position: 'relative', overflow: 'hidden', paddingTop: 96, paddingBottom: 80 }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: "url('/images/construction-bg.jpg')",
          backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.08,
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(15,23,42,0.85), rgba(15,23,42,0.6))',
        }} />
        {/* glow blobs */}
        <div style={{ position: 'absolute', top: '-6rem', left: '-6rem', width: '28rem', height: '28rem', borderRadius: '50%', background: 'rgba(37,99,235,0.12)', filter: 'blur(90px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-6rem', right: '-6rem', width: '28rem', height: '28rem', borderRadius: '50%', background: 'rgba(96,165,250,0.08)', filter: 'blur(90px)', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', maxWidth: 720, margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <span style={{ height: 1, width: 32, background: '#3b82f6', display: 'block' }} />
            <span style={{ color: '#60a5fa', fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.25em' }}>Contact Us</span>
            <span style={{ height: 1, width: 32, background: '#3b82f6', display: 'block' }} />
          </div>
          <h1 style={{ margin: 0, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, color: '#fff', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
            We'd Love to{' '}
            <span style={{ background: 'linear-gradient(to right, #60a5fa, #2563EB)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Hear From You
            </span>
          </h1>
          <p style={{ marginTop: 20, fontSize: 17, color: '#94a3b8', lineHeight: 1.7, maxWidth: 520, marginLeft: 'auto', marginRight: 'auto' }}>
            Have a project in mind? Our team is ready to assist with expert guidance and tailored solutions.
          </p>
        </div>
      </section>

      {/* ── Info Cards ── */}
      <section style={{ background: '#F8FAFC', padding: '56px 0 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
            {INFO.map(({ icon: Icon, label, value, sub, href, color }) => {
              const inner = (
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={20} style={{ color }} />
                  </div>
                  <div>
                    <p style={{ margin: 0, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8' }}>{label}</p>
                    <p style={{ margin: '4px 0 2px', fontSize: 14, fontWeight: 700, color: '#0F172A', lineHeight: 1.4 }}>{value}</p>
                    <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>{sub}</p>
                  </div>
                </div>
              );
              const cardStyle = {
                background: '#fff', borderRadius: 16, padding: '20px 20px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
                textDecoration: 'none', display: 'block',
                transition: 'box-shadow 0.2s, transform 0.2s',
              };
              return href ? (
                <a key={label} href={href} style={cardStyle}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 24px rgba(37,99,235,0.12)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.05)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >{inner}</a>
              ) : (
                <div key={label} style={cardStyle}>{inner}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Form + Map ── */}
      <section style={{ background: '#F8FAFC', padding: '48px 0 80px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 32, alignItems: 'start' }}>

            {/* Form */}
            <div style={{ background: '#fff', borderRadius: 24, border: '1px solid #e2e8f0', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', padding: '36px 32px' }}>
              <h2 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 800, color: '#0F172A' }}>Send a Message</h2>
              <p style={{ margin: '0 0 28px', fontSize: 14, color: '#64748b' }}>Fill in the form and we'll get back to you within 24 hours.</p>

              {success ? (
                <div style={{ textAlign: 'center', padding: '32px 0' }}>
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                    <CheckCircle size={32} style={{ color: '#16a34a' }} />
                  </div>
                  <h3 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 700, color: '#0F172A' }}>Message Sent!</h3>
                  <p style={{ margin: '0 0 24px', fontSize: 14, color: '#64748b' }}>Thank you for reaching out. We'll respond shortly.</p>
                  <p style={{ margin: '0 0 16px', fontSize: 12, color: '#94a3b8' }}>Page will refresh in 3 seconds…</p>
                  <button
                    onClick={() => setSuccess(false)}
                    style={{ background: '#2563EB', color: '#fff', border: 'none', borderRadius: 12, padding: '10px 24px', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  {error && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 10, padding: '10px 14px', color: '#dc2626', fontSize: 13 }}>
                      <AlertCircle size={15} /> {error}
                    </div>
                  )}

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    <div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
                        <User size={13} style={{ color: '#2563EB' }} /> Name *
                      </label>
                      <input type="text" required value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className={inputClass} placeholder="John Doe" />
                      {errors.name && <p style={{ margin: '4px 0 0', fontSize: 12, color: '#dc2626' }}>{errors.name}</p>}
                    </div>
                    <div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
                        <Mail size={13} style={{ color: '#2563EB' }} /> Email *
                      </label>
                      <div style={{ position: 'relative' }}>
                        <input
                          type="email" required value={form.email}
                          onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                          className={inputClass}
                          placeholder="you@example.com"
                          style={{
                            borderColor: emailValidation.status === 'valid' ? '#22c55e'
                              : emailValidation.status === 'invalid' ? '#ef4444' : undefined,
                          }}
                        />
                        <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)' }}>
                          {emailValidation.status === 'checking' && <Loader2 size={15} style={{ color: '#94a3b8', animation: 'spin 0.7s linear infinite' }} />}
                          {emailValidation.status === 'valid' && <CheckCircle2 size={15} style={{ color: '#22c55e' }} />}
                          {emailValidation.status === 'invalid' && <XCircle size={15} style={{ color: '#ef4444' }} />}
                        </span>
                      </div>
                      {emailValidation.status === 'invalid' && (
                        <p style={{ margin: '4px 0 0', fontSize: 12, color: '#dc2626', display: 'flex', alignItems: 'center', gap: 4 }}>
                          <XCircle size={11} /> {emailValidation.message}
                        </p>
                      )}
                      {emailValidation.suggestion && (
                        <button type="button"
                          onClick={() => setForm(p => ({ ...p, email: emailValidation.suggestion }))}
                          style={{ fontSize: 12, color: '#2563EB', background: 'none', border: 'none', cursor: 'pointer', padding: '2px 0', marginTop: 2 }}>
                          Use {emailValidation.suggestion} instead?
                        </button>
                      )}
                      {emailValidation.status === 'valid' && emailValidation.message && (
                        <p style={{ margin: '4px 0 0', fontSize: 12, color: '#d97706', display: 'flex', alignItems: 'center', gap: 4 }}>
                          <AlertCircle size={11} /> {emailValidation.message}
                        </p>
                      )}
                      {errors.email && <p style={{ margin: '4px 0 0', fontSize: 12, color: '#dc2626' }}>{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
                      <Phone size={13} style={{ color: '#2563EB' }} /> Phone <span style={{ color: '#94a3b8', fontWeight: 400 }}>(optional)</span>
                    </label>
                    <div style={{ display: 'flex' }}>
                      <select
                        value={form.phone_country}
                        onChange={e => setForm(p => ({ ...p, phone_country: e.target.value }))}
                        style={{ width: 140, borderRadius: '12px 0 0 12px', border: '1px solid #e2e8f0', borderRight: 'none', background: '#f8fafc', padding: '10px 12px', fontSize: 13, color: '#374151', outline: 'none' }}
                      >
                        {COUNTRY_CODES.map(c => <option key={c.code} value={c.code}>{c.label}</option>)}
                      </select>
                      <div style={{ position: 'relative', flex: 1 }}>
                        <input
                          type="tel"
                          value={form.phone_number}
                          onChange={e => setForm(p => ({ ...p, phone_number: e.target.value }))}
                          style={{
                            width: '100%', borderRadius: '0 12px 12px 0',
                            border: '1px solid',
                            borderColor: phoneValidation.status === 'valid' ? '#22c55e'
                              : phoneValidation.status === 'invalid' ? '#ef4444' : '#e2e8f0',
                            background: '#f8fafc', padding: '10px 36px 10px 14px',
                            fontSize: 13, color: '#0F172A', outline: 'none', boxSizing: 'border-box',
                          }}
                          placeholder="7XX XXX XXX"
                        />
                        <span style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)' }}>
                          {phoneValidation.status === 'checking' && <Loader2 size={14} style={{ color: '#94a3b8', animation: 'spin 0.7s linear infinite' }} />}
                          {phoneValidation.status === 'valid' && <CheckCircle2 size={14} style={{ color: '#22c55e' }} />}
                          {phoneValidation.status === 'invalid' && <XCircle size={14} style={{ color: '#ef4444' }} />}
                        </span>
                      </div>
                    </div>
                    {phoneValidation.status === 'invalid' && (
                      <p style={{ margin: '4px 0 0', fontSize: 12, color: '#dc2626', display: 'flex', alignItems: 'center', gap: 4 }}>
                        <XCircle size={11} /> {phoneValidation.message}
                      </p>
                    )}
                    {phoneValidation.status === 'valid' && phoneValidation.data?.type && (
                      <p style={{ margin: '4px 0 0', fontSize: 12, color: '#16a34a', display: 'flex', alignItems: 'center', gap: 4 }}>
                        <CheckCircle2 size={11} /> {phoneValidation.data.countryLabel} · {phoneValidation.data.type}
                      </p>
                    )}
                    {errors.phone_number && <p style={{ margin: '4px 0 0', fontSize: 12, color: '#dc2626' }}>{errors.phone_number}</p>}
                  </div>

                  <div>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
                      <Tag size={13} style={{ color: '#2563EB' }} /> Subject *
                    </label>
                    <input type="text" required value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} className={inputClass} placeholder="Project inquiry, quote request…" />
                    {errors.subject && <p style={{ margin: '4px 0 0', fontSize: 12, color: '#dc2626' }}>{errors.subject}</p>}
                  </div>

                  <div>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
                      <MessageSquare size={13} style={{ color: '#2563EB' }} /> Message *
                    </label>
                    <textarea rows={5} required value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} className={inputClass} placeholder="Tell us about your project, timeline, and budget…" style={{ resize: 'vertical' }} />
                    {errors.message && <p style={{ margin: '4px 0 0', fontSize: 12, color: '#dc2626' }}>{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={loading || emailValidation.status === 'checking' || phoneValidation.status === 'checking' || emailValidation.status === 'invalid' || phoneValidation.status === 'invalid'}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                      background: loading ? '#93c5fd' : '#2563EB', color: '#fff',
                      border: 'none', borderRadius: 12, padding: '13px 0',
                      fontWeight: 700, fontSize: 15, cursor: loading ? 'not-allowed' : 'pointer',
                      transition: 'background 0.2s',
                    }}
                  >
                    {loading ? (
                      <><div style={{ width: 16, height: 16, border: '2px solid #fff', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} /> Sending…</>
                    ) : (
                      <><Send size={16} /> Send Message</>
                    )}
                  </button>

                  <p style={{ margin: 0, textAlign: 'center', fontSize: 12, color: '#94a3b8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
                    <Lock size={12} /> Your information is safe with us.
                  </p>
                </form>
              )}
            </div>

            {/* Map + Emergency */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Map */}
              <div style={{ borderRadius: 24, overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', height: 340 }}>
                <iframe
                  title="Elite Construction Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.5!2d30.0619!3d-1.9441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zS2lnYWxpLCBSd2FuZGE!5e0!3m2!1sen!2srw!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Emergency */}
              <div style={{
                borderRadius: 20, padding: '24px 24px',
                background: 'linear-gradient(135deg, #1d4ed8 0%, #2563EB 60%, #3b82f6 100%)',
                boxShadow: '0 8px 32px rgba(37,99,235,0.25)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Phone size={20} style={{ color: '#fff' }} />
                  </div>
                  <div>
                    <p style={{ margin: 0, fontWeight: 800, fontSize: 16, color: '#fff' }}>Emergency Contact</p>
                    <p style={{ margin: 0, fontSize: 13, color: '#bfdbfe' }}>24/7 hotline available for urgent support</p>
                  </div>
                </div>
                <a
                  href="tel:+250790122828"
                  style={{
                    display: 'block', textAlign: 'center',
                    background: '#fff', color: '#1d4ed8',
                    borderRadius: 12, padding: '12px 0',
                    fontWeight: 800, fontSize: 17, textDecoration: 'none',
                    transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  +250 790 122 828
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <WhatsAppButton />
    </>
  );
}
