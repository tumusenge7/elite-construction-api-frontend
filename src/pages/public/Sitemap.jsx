import PublicLayout from '../../layouts/PublicLayout';

export default function Sitemap() {
  const links = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'How We Work', path: '/how-we-work' },
    { name: 'Team', path: '/team' },
    { name: 'Insights', path: '/insights' },
    { name: 'Contact', path: '/contact' },
    { name: 'Estimator', path: '/estimator' },
    { name: 'Sustainability', path: '/sustainability' },
    { name: 'Safety', path: '/safety' },
    { name: 'Diversity', path: '/diversity' },
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Terms of Use', path: '/terms' },
  ];

  return (
    <PublicLayout>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">Sitemap</h1>
        <ul className="space-y-2">
          {links.map((link) => (
            <li key={link.path}>
              <a href={link.path} className="text-blue-600 hover:underline">{link.name}</a>
            </li>
          ))}
        </ul>
      </div>
    </PublicLayout>
  );
}
