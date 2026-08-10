import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { crud } from '../../services/api';
import ImageGallery from '../../components/projects/ImageGallery';
import ProjectComments from '../../components/projects/Comments';
import {
  MapPin, Calendar, Tag, Clock, DollarSign, CheckCircle2,
  Phone, Mail, Building2, HardHat, Users, Wrench,
} from 'lucide-react';

const projectsApi = crud('projects');

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80';

const statusLabel = (s) => {
  if (s === 'completed') return 'Completed';
  if (['planning', 'design', 'site_preparation', 'foundation', 'structure', 'roofing', 'mep', 'finishing', 'inspection'].includes(s)) return 'In Progress';
  if (s === 'on_hold') return 'On Hold';
  if (s === 'cancelled') return 'Cancelled';
  return s?.replace(/_/g, ' ') || '';
};

const statusColor = (s) => {
  if (s === 'completed') return 'bg-green-100 text-green-700 border-green-200';
  if (s === 'on_hold' || s === 'cancelled') return 'bg-red-100 text-red-700 border-red-200';
  return 'bg-blue-100 text-blue-700 border-blue-200';
};

const DEMO_IMAGES = [
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80',
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80',
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
  'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80',
  'https://images.unsplash.com/photo-1429497419816-9ca5cfb4571a?w=1200&q=80',
];

const SERVICES_PROVIDED = [
  { icon: Building2, label: 'Architectural Design' },
  { icon: HardHat, label: 'Structural Engineering' },
  { icon: Wrench, label: 'MEP Systems' },
  { icon: CheckCircle2, label: 'Project Management' },
  { icon: Users, label: 'Site Supervision' },
  { icon: Tag, label: 'Quality Assurance' },
];

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    projectsApi.get(slug)
      .then(res => setProject(res.data.data))
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return (
    <div className="flex justify-center items-center py-32">
      <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (notFound || !project) return (
    <div className="py-32 text-center">
      <div className="text-6xl mb-4">&#x1F3D7;&#xFE0F;</div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Project Not Found</h1>
      <p className="text-gray-500 mb-6">This project doesn't exist or has been removed.</p>
      <Link to="/projects" className="bg-gray-900 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-gray-800">
        &larr; View All Projects
      </Link>
    </div>
  );

  const galleryImages = [project.coverImage, ...(project.images || []).map(img => img.image || img)].filter(Boolean);
  const allImages = galleryImages.length > 0 ? galleryImages : DEMO_IMAGES;

  const formatDate = (d) => {
    if (!d) return null;
    return new Date(d).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const hasDetails = project.description || project.challenges || project.solutions || project.results;
  const hasStats = project.budget || project.progress !== undefined || project.startDate || project.expectedCompletion;

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gray-900 text-white">
        <div className="absolute inset-0">
          <img
            src={project.coverImage || allImages[0] || FALLBACK_IMG}
            alt={project.name}
            className="w-full h-full object-cover opacity-30"
            onError={e => { e.target.src = FALLBACK_IMG; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-gray-900/20" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {project.category && (
              <span className="bg-blue-600/30 text-blue-300 border border-blue-500/30 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                {project.category}
              </span>
            )}
            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColor(project.status)}`}>
              {statusLabel(project.status)}
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 max-w-3xl">{project.name}</h1>
          <div className="flex flex-wrap gap-4 text-sm text-gray-300">
            {project.location && <span className="flex items-center gap-1"><MapPin size={14} /> {project.location}</span>}
            {project.clientName && <span className="flex items-center gap-1"><Users size={14} /> {project.clientName}</span>}
            {project.year && <span className="flex items-center gap-1"><Calendar size={14} /> {project.year}</span>}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      {hasStats && (
        <section className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
              {project.budget && (
                <div className="py-6 px-6 text-center">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <DollarSign size={20} className="text-green-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">${(project.budget / 1000).toFixed(0)}K</p>
                  <p className="text-xs text-gray-500 mt-1 uppercase tracking-wide">Budget</p>
                </div>
              )}
              {project.progress !== undefined && (
                <div className="py-6 px-6 text-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <CheckCircle2 size={20} className="text-blue-600" />
                  </div>
                  <p className="text-2xl font-bold text-blue-600">{project.progress}%</p>
                  <p className="text-xs text-gray-500 mt-1 uppercase tracking-wide">Complete</p>
                </div>
              )}
              {project.startDate && (
                <div className="py-6 px-6 text-center">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Clock size={20} className="text-purple-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{formatDate(project.startDate)}</p>
                  <p className="text-xs text-gray-500 mt-1 uppercase tracking-wide">Start Date</p>
                </div>
              )}
              {project.expectedCompletion && (
                <div className="py-6 px-6 text-center">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Calendar size={20} className="text-amber-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{formatDate(project.expectedCompletion)}</p>
                  <p className="text-xs text-gray-500 mt-1 uppercase tracking-wide">Completion</p>
                </div>
              )}
            </div>
            {project.progress !== undefined && (
              <div className="px-6 pb-4">
                <div className="bg-gray-100 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: `${project.progress}%` }} />
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Image Gallery */}
      <section className="py-10 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ImageGallery
            images={allImages}
            title={project.name}
            companyName="ELITE CONSTRUCTION"
          />
        </div>
      </section>

      {/* Project Info + Details */}
      {hasDetails && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-10">

              {/* Left Sidebar: Project Info */}
              <div className="lg:col-span-1 space-y-6">
                {/* Project Details Card */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                  <h3 className="font-bold text-gray-900 text-lg mb-4">Project Details</h3>
                  <div className="space-y-4">
                    {[
                      { icon: Tag, label: 'Category', value: project.category },
                      { icon: Users, label: 'Client', value: project.clientName },
                      { icon: MapPin, label: 'Location', value: project.location },
                      { icon: Calendar, label: 'Year', value: project.year },
                      { icon: Clock, label: 'Status', value: statusLabel(project.status) },
                      { icon: DollarSign, label: 'Budget', value: project.budget ? `$${project.budget.toLocaleString()}` : null },
                      { icon: Calendar, label: 'Start Date', value: formatDate(project.startDate) },
                      { icon: Calendar, label: 'Completion', value: formatDate(project.expectedCompletion) },
                    ].filter(i => i.value).map(({ icon: Icon, label, value }) => (
                      <div key={label} className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                          <Icon size={16} className="text-gray-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-gray-400 uppercase tracking-wide">{label}</p>
                          <p className="text-sm font-semibold text-gray-900 truncate">{value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Services Provided */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                  <h3 className="font-bold text-gray-900 text-lg mb-4">Services Provided</h3>
                  <div className="space-y-3">
                    {SERVICES_PROVIDED.map(({ icon: Icon, label }) => (
                      <div key={label} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                          <Icon size={16} className="text-blue-600" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact CTA */}
                <div className="bg-[#1a3a5c] rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Interested in This Project?</h3>
                  <p className="text-white/70 text-sm mb-4">Get in touch to discuss similar projects.</p>
                  <div className="space-y-2">
                    <a href="tel:+250788000000" className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors">
                      <Phone size={14} /> +250 788 000 000
                    </a>
                    <a href="mailto:info@eliteconstruction.com" className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors">
                      <Mail size={14} /> info@eliteconstruction.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Right: Project Content */}
              <div className="lg:col-span-2 space-y-8">
                {project.description && (
                  <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
                    <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Overview</span>
                    <h2 className="text-2xl font-bold text-gray-900 mt-2 mb-4">Project Overview</h2>
                    <p className="text-gray-600 leading-relaxed text-lg">{project.description}</p>
                  </div>
                )}

                {project.challenges && (
                  <div className="bg-white rounded-2xl border border-red-100 p-8 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                        <span className="text-red-600 font-bold text-lg">!</span>
                      </div>
                      <div>
                        <span className="text-red-500 font-semibold text-sm uppercase tracking-wider">Challenge</span>
                        <h3 className="text-xl font-bold text-gray-900">The Challenge</h3>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{project.challenges}</p>
                  </div>
                )}

                {project.solutions && (
                  <div className="bg-white rounded-2xl border border-blue-100 p-8 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                        <span className="text-blue-600 font-bold text-lg">&rarr;</span>
                      </div>
                      <div>
                        <span className="text-blue-500 font-semibold text-sm uppercase tracking-wider">Solution</span>
                        <h3 className="text-xl font-bold text-gray-900">Our Solution</h3>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{project.solutions}</p>
                  </div>
                )}

                {project.results && (
                  <div className="bg-white rounded-2xl border border-green-100 p-8 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                        <CheckCircle2 size={20} className="text-green-600" />
                      </div>
                      <div>
                        <span className="text-green-500 font-semibold text-sm uppercase tracking-wider">Result</span>
                        <h3 className="text-xl font-bold text-gray-900">The Result</h3>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{project.results}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Project Comments & Likes */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectComments projectId={project._id} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Interested in a Similar Project?</h2>
          <p className="text-gray-300 mb-10 max-w-2xl mx-auto">Contact our team to discuss how we can bring your vision to life with the same quality and expertise.</p>
          <div className="flex flex-wrap justify-center gap-4">
          </div>
        </div>
      </section>
    </>
  );
}
