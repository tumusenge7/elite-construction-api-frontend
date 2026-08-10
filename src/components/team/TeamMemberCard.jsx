import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Mail, Phone, MapPin } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

const isExternalUrl = (url) => typeof url === 'string' && url.startsWith('http');

function SocialButton({ href, icon: Icon, label }) {
  const [h, setH] = useState(false);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        width: 32, height: 32, borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: h ? '#2563EB' : '#f1f5f9',
        color: h ? '#fff' : '#64748b',
        transition: 'all 0.25s ease',
        textDecoration: 'none', flexShrink: 0,
      }}
    >
      <Icon size={13} />
    </a>
  );
}

function ContactRow({ href, icon: Icon, label, value, isLast }) {
  const [h, setH] = useState(false);

  const rowStyle = {
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '10px 12px',
    borderBottom: isLast ? 'none' : '1px solid #e2e8f0',
    background: h ? '#eff6ff' : 'transparent',
    transition: 'background 0.2s ease',
    textDecoration: 'none',
    cursor: href ? 'pointer' : 'default',
  };

  const inner = (
    <>
      <span style={{
        width: 28, height: 28, borderRadius: '50%',
        background: '#dbeafe', display: 'flex',
        alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        <Icon size={12} style={{ color: '#2563EB' }} />
      </span>
      <div style={{ minWidth: 0, textAlign: 'left' }}>
        <p style={{ fontSize: 10, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>
          {label}
        </p>
        <p style={{ fontSize: 12, color: '#1e293b', fontWeight: 600, margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {value}
        </p>
      </div>
    </>
  );

  if (href) {
    return (
      <a href={href} style={rowStyle} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}>
        {inner}
      </a>
    );
  }
  return (
    <div style={rowStyle} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}>
      {inner}
    </div>
  );
}

export default function TeamMemberCard({ member, index = 0 }) {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const imageUrl = member.image
    ? member.image.startsWith('http') ? member.image : `${API_BASE_URL}${member.image}`
    : null;

  const initials = member.name
    ? member.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
    : '?';

  const hasSocials = isExternalUrl(member.linkedin);

  const contactRows = [
    { key: 'phone', icon: Phone, label: 'Phone', value: member.phone || '', href: member.phone ? `tel:${member.phone}` : null },
    { key: 'email', icon: Mail, label: 'Email', value: member.email || '', href: member.email ? `mailto:${member.email}` : null },
    { key: 'address', icon: MapPin, label: 'Address', value: member.address || '', href: null },
  ].filter(r => r.value && r.value.trim() !== '');

  const hasContact = contactRows.length > 0;

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transitionDelay: `${(index % 4) * 80}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? (hovered ? 'translateY(-6px)' : 'translateY(0)') : 'translateY(24px)',
        boxShadow: hovered
          ? '0 16px 40px -8px rgba(37,99,235,0.18), 0 4px 16px rgba(0,0,0,0.08)'
          : '0 1px 4px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.05)',
        transition: 'opacity 0.6s ease, transform 0.35s ease, box-shadow 0.35s ease',
        background: '#ffffff',
        borderRadius: 16,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top accent bar */}
      <div style={{
        height: 4, width: '100%',
        background: hovered ? 'linear-gradient(to right, #1d4ed8, #2563EB, #3b82f6)' : '#e2e8f0',
        transition: 'background 0.35s ease',
      }} />

      {/* Card body */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '28px 24px 20px', flex: 1 }}>

        {/* Avatar */}
        <div style={{
          position: 'relative', marginBottom: 20,
          filter: hovered ? 'drop-shadow(0 8px 16px rgba(37,99,235,0.22))' : 'none',
          transition: 'filter 0.35s ease',
        }}>
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={member.name}
              style={{
                width: 96, height: 96, borderRadius: '50%', objectFit: 'cover',
                boxShadow: '0 0 0 3px #ffffff, 0 0 0 5px #dbeafe',
                transform: hovered ? 'scale(1.05)' : 'scale(1)',
                transition: 'transform 0.35s ease', display: 'block',
              }}
            />
          ) : (
            <div style={{
              width: 96, height: 96, borderRadius: '50%',
              background: 'linear-gradient(135deg, #2563EB 0%, #0F172A 100%)',
              boxShadow: '0 0 0 3px #ffffff, 0 0 0 5px #dbeafe',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: hovered ? 'scale(1.05)' : 'scale(1)',
              transition: 'transform 0.35s ease',
            }}>
              <span style={{ color: '#fff', fontWeight: 700, fontSize: 22 }}>{initials}</span>
            </div>
          )}
          <span style={{
            position: 'absolute', bottom: 4, right: 4,
            width: 14, height: 14, borderRadius: '50%',
            background: '#22c55e', border: '2px solid #fff',
          }} />
        </div>

        {/* Name */}
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#0F172A', textTransform: 'capitalize', lineHeight: 1.3 }}>
          {member.name}
        </h3>

        {/* Role */}
        <p style={{ margin: '4px 0 0', fontSize: 11, fontWeight: 700, color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          {member.role}
        </p>

        {/* Dept badge */}
        {member.dept && (
          <span style={{
            display: 'inline-block', marginTop: 8, padding: '2px 10px',
            background: '#f0f9ff', color: '#0369a1',
            border: '1px solid #bae6fd', borderRadius: 999,
            fontSize: 11, fontWeight: 600,
          }}>
            {member.dept}
          </span>
        )}

        {/* Divider */}
        <div style={{ width: '100%', height: 1, background: 'linear-gradient(to right, transparent, #e2e8f0, transparent)', margin: '16px 0' }} />

        {/* Bio */}
        {member.bio && (
          <p style={{
            margin: 0, fontSize: 13, color: '#64748b', lineHeight: 1.6,
            display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>
            {member.bio}
          </p>
        )}

        {/* Social icons */}
        {hasSocials && (
          <div style={{ display: 'flex', gap: 8, marginTop: 16, justifyContent: 'center' }}>
            <SocialButton href={isExternalUrl(member.linkedin) ? member.linkedin : null} icon={ExternalLink} label="LinkedIn" />
          </div>
        )}
      </div>

      {/* Contact footer */}
      <div style={{ borderTop: '2px solid #e2e8f0', padding: '16px 20px 20px' }}>

        {/* Contact info box */}
        {hasContact && (
          <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid #e2e8f0', marginBottom: 12 }}>
            {/* Blue header */}
            <div style={{ background: '#2563EB', padding: '8px 12px' }}>
              <p style={{ margin: 0, color: '#fff', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Contact Info
              </p>
            </div>
            {/* Rows */}
            <div style={{ background: '#f8fafc' }}>
              {contactRows.map((row, i) => (
                <ContactRow
                  key={row.key}
                  icon={row.icon}
                  label={row.label}
                  value={row.value}
                  href={row.href}
                  isLast={i === contactRows.length - 1}
                />
              ))}
            </div>
          </div>
        )}

        {/* Contact button */}
        <a
          href="/contact"
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            width: '100%', padding: '10px 0', borderRadius: 12,
            background: hovered ? '#2563EB' : '#f8fafc',
            color: hovered ? '#ffffff' : '#2563EB',
            border: `1px solid ${hovered ? '#2563EB' : '#e2e8f0'}`,
            fontSize: 13, fontWeight: 700,
            textDecoration: 'none',
            transition: 'all 0.3s ease',
            letterSpacing: '0.02em',
            boxSizing: 'border-box',
          }}
        >
          <Phone size={13} />
          Contact
        </a>
      </div>
    </div>
  );
}
