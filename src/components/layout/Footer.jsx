import { Link } from 'react-router-dom';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'What We Do', path: '/services' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact Us', path: '/contact' },
];

const CONTACT_INFO = [
  { label: 'Locations', value: 'NYAMATA-BUGESERA · GATENGA-KICUKIRO' },
  { label: 'Phone', value: '+250 786 495 227' },
  { label: 'Email', value: 'info@eliteconstruction.com' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0f2137] text-gray-400">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/icons/company-logo.jpeg" alt="Elite Construction logo" className="w-14 h-14 rounded-lg object-cover" />
              <span className="text-lg font-bold text-white">Elite Construction</span>
            </div>
            <p className="text-sm leading-relaxed mb-5 max-w-sm">
              Rwanda's premier construction company. Building excellence, delivering trust since 2016.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { label: 'YouTube', href: 'https://www.youtube.com/@blaisejavi', icon: <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /> },
                { label: 'LinkedIn', href: '#', icon: <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /> },
                { label: 'Facebook', href: '#', icon: <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /> },
                { label: 'WhatsApp', href: 'https://wa.me/250790122828', icon: <path d="M20.52 1.48A11.91 11.91 0 0 0 12 0C5.38 0 0 5.38 0 12c0 2.12.55 4.16 1.56 5.96L0 24l6.18-1.62A11.89 11.89 0 0 0 12 24c6.62 0 12-5.38 12-12 0-3.2-.87-6.2-2.44-8.83l-.04-.08A9.85 9.85 0 0 0 20.52 1.48zm-8.52 19.36c-1.87 0-3.68-.51-5.24-1.45l-.38-.22-3.68.96.98-3.6l-.24-.38A9.92 9.92 0 0 1 2.43 12c0-5.5 4.48-10 10-10s10 4.48 10 10-4.48 10-10 10zm5.52-7.7c-.31-.56-1.84-.89-3.54-.89-.04 0-.05-.01-.07-.01 0 0-.01 0 0 .01-.01 0-.02 0 0 0l-.12-.01c-.31 0-5.47.73-5.78 4.89-.02.34-.03.45-.03.47 0 .28.03.39.08.44.06.06.14.07.24.03l1.4-.55c.59-.59.84-.8.97-.92.13-.12.24-.15.32-.15.1 0 .21.02.38 0 .17-.02.43-.54.53-.97.12-.48 0-.65-.03-.71-.06-.22-.28-.47-.53-.4-1-.31 2.52-2.07 4.14-1.75 1.04.05 1.79.69 2.24 1.53.18.33.28.47.44.57.17.1.29.08.5.15.2.07.27 0 .38-.12.11-.12 0-.28.03-.72 0-.43-.03-.54-.1-1.01-.15-1.27a1.4 1.4 0 0 0 .34-2.26 10.67 10.67 0 0 0 .83-1.06c.3-.31.33-.44.33-.61 0-.18 0-.34-.03-.5A9.93 9.93 0 0 1 20.52 1.48z" /> },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">{s.icon}</svg>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:justify-self-end w-full max-w-xl relative overflow-hidden rounded-xl border border-white/10">
            <img
              src="/icons/company-logo.jpeg"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-40"
            />
            <div className="relative bg-black/50 p-5">
              <h3 className="text-white font-semibold text-sm mb-4">Navigation</h3>
              <ul className="flex flex-wrap items-center gap-x-8 gap-y-2">
                {NAV_LINKS.map(link => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-sm whitespace-nowrap text-white hover:text-orange-300 transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Awards Row */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap gap-4">
              {['ISO 9001 Certified', 'Rwanda Standards Board', 'Green Building Council', 'Safety Excellence Award 2024'].map(award => (
                <span key={award} className="text-xs bg-white/10 text-gray-300 px-3 py-1.5 rounded-full border border-white/10">
                  🏆 {award}
                </span>
              ))}
            </div>
            <div className="text-sm text-gray-500">
              © {new Date().getFullYear()} Elite Construction Ltd. All rights reserved.
            </div>
          </div>
          <div className="flex flex-wrap gap-4 mt-4 text-xs text-gray-600">
            <Link to="/privacy" className="hover:text-gray-400">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gray-400">Terms of Use</Link>
            <Link to="/sitemap" className="hover:text-gray-400">Sitemap</Link>
            {CONTACT_INFO.map(c => (
              <span key={c.label}>{c.value}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
