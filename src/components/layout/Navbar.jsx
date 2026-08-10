import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', to: '/' },
  { name: 'About Us', to: '/about' },
  { name: 'What We Do', to: '/services' },
  { name: 'Projects', to: '/projects' },
  { name: 'Blog', to: '/insights' },
  { name: 'Contact Us', to: '/contact', isBlue: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location]);

  const isActive = (to) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src="/icons/company-logo.jpeg" alt="Elite Construction logo" className="w-14 h-14 rounded-lg object-cover" />
            <span className="text-xl font-bold text-gray-900 hidden sm:block">Elite Design and Construction Group ltd</span>

          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}
                className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? 'text-blue-600 bg-blue-50'
                    : link.isBlue
                      ? 'text-blue-600 hover:bg-blue-50'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                }`}>
                <span className={link.isBlue && isActive(link.to) ? 'underline decoration-blue-600 underline-offset-4' : ''}>
                  {link.name}
                </span>
              </Link>
            ))}
            <Link to="/login" className="ml-3 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
              Login
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className="lg:hidden p-2 text-gray-600" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden border-t border-gray-200 bg-white max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${isActive(link.to) ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:bg-gray-50'}`}>
                {link.name}
              </Link>
            ))}
            <Link to="/login" className="block mt-1 bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-semibold text-center hover:bg-blue-700">
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
