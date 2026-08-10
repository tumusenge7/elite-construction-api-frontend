import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config/api';
import { Link } from 'react-router-dom';
import { crud, heroSections } from '../../services/api';
import { ArrowRight, CheckCircle } from 'lucide-react';
import ProjectsSection from '../../components/projects/ProjectsSection';
import AboutShowcase from '../../components/about/AboutShowcase';
import { toProjectCards, HERO_IMAGES } from '../../components/projects/projectsData';

const projectsApi = crud('projects');
const servicesApi = crud('services');

function WhatWeDo() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    servicesApi.list({ limit: 6 })
      .then(r => setServices(r.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <section style={{ background: '#fff', padding: '80px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <span style={{ height: 2, width: 32, background: '#f97316', display: 'block', borderRadius: 2 }} />
            <span style={{ color: '#f97316', fontWeight: 700, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.25em' }}>What We Do</span>
            <span style={{ height: 2, width: 32, background: '#f97316', display: 'block', borderRadius: 2 }} />
          </div>
          <h2 style={{ margin: '0 0 16px', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
            Our Core Services
          </h2>
          <p style={{ margin: '0 auto', maxWidth: 520, fontSize: 16, color: '#64748b', lineHeight: 1.7 }}>
            From concept to completion — we deliver end-to-end construction solutions built on precision and quality.
          </p>
        </div>

        {/* Grid */}
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
            {[...Array(6)].map((_, i) => (
              <div key={i} style={{ height: 320, borderRadius: 20, background: '#f1f5f9', animation: 'pulse 1.5s ease-in-out infinite' }} />
            ))}
          </div>
        ) : services.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#94a3b8', padding: '48px 0' }}>No services available yet.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
            {services.map((s, i) => {
              const imageUrl = s.image
                ? s.image.startsWith('http') ? s.image : `${API_BASE_URL}${s.image}`
                : null;
              const slug = s.slug || s._id;
              return (
                <Link
                  key={s._id || i}
                  to={`/services/${slug}`}
                  style={{ textDecoration: 'none', display: 'block' }}
                >
                  <div
                    style={{
                      borderRadius: 20, overflow: 'hidden',
                      border: '1px solid #e2e8f0',
                      background: '#fff',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      height: '100%',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(37,99,235,0.14)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'; }}
                  >
                    {/* Image */}
                    <div style={{ position: 'relative', height: 200, overflow: 'hidden', background: '#0F172A' }}>
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={s.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.06)'}
                          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                        />
                      ) : (
                        <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #1e3a5f, #2563EB)' }} />
                      )}
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,0.6) 0%, transparent 60%)' }} />
                      {/* Index badge */}
                      <div style={{
                        position: 'absolute', top: 14, left: 14,
                        width: 32, height: 32, borderRadius: '50%',
                        background: '#f97316', color: '#fff',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 800, fontSize: 13,
                      }}>
                        {String(i + 1).padStart(2, '0')}
                      </div>
                    </div>

                    {/* Body */}
                    <div style={{ padding: '20px 22px 22px' }}>
                      <h3 style={{ margin: '0 0 8px', fontSize: 17, fontWeight: 700, color: '#0F172A', lineHeight: 1.3 }}>
                        {s.name}
                      </h3>
                      {s.description && (
                        <p style={{
                          margin: '0 0 16px', fontSize: 13, color: '#64748b', lineHeight: 1.6,
                          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
                        }}>
                          {s.description}
                        </p>
                      )}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#2563EB', fontWeight: 700, fontSize: 13 }}>
                        <CheckCircle size={14} />
                        <span>Learn More</span>
                        <ArrowRight size={14} style={{ marginLeft: 2 }} />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* View All */}
        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <Link
            to="/services"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: '#0F172A', color: '#fff',
              padding: '13px 32px', borderRadius: 12,
              fontWeight: 700, fontSize: 15, textDecoration: 'none',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#2563EB'}
            onMouseLeave={e => e.currentTarget.style.background = '#0F172A'}
          >
            View All Services <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

const HERO_FALLBACK = {
  heroImage: HERO_IMAGES[1] || 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80',
  badgeText: 'Elite Construction Platform',
  titleLine1: 'Building Excellence',
  titleLine2: 'Delivering Trust',
  description: "Build Smarter. Build Better. Build with Elite. Precision, transparency, and top-tier craftsmanship — from kitchen remodels to full commercial builds.",
  primaryBtnText: '',
  primaryBtnLink: '',
  secondaryBtnText: 'View Our Work',
  secondaryBtnLink: '/projects',
};

export default function Home() {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroSlides, setHeroSlides] = useState([]);
  const [heroData, setHeroData] = useState(null);

  useEffect(() => {
    heroSections.public()
      .then(json => {
        if (json.success && json.data?.length) {
          const active = json.data.find(d => d.isActive) || json.data[0];
          setHeroData(active);
          const slides = json.data
            .filter(d => d.heroImage)
            .map(d => ({
              image: d.heroImage,
              badgeText: d.badgeText,
              titleLine1: d.titleLine1,
              titleLine2: d.titleLine2,
              description: d.description,
              primaryBtnText: d.primaryBtnText,
              primaryBtnLink: d.primaryBtnLink,
              secondaryBtnText: d.secondaryBtnText,
              secondaryBtnLink: d.secondaryBtnLink,
            }));
          setHeroSlides(slides);
        }
      })
      .catch(() => { });
  }, []);

  useEffect(() => {
    projectsApi.list({ limit: 100 }).then(res => {
      const all = res.data.data || [];
      const highlights = all.filter(p => p.isHighlight);
      setFeaturedProjects(highlights.length > 0 ? highlights.slice(0, 3) : all.slice(0, 3));
    }).catch(() => { });
  }, []);

  useEffect(() => {
    const limit = heroSlides.length || HERO_IMAGES.length;
    if (limit <= 1) return;
    const timer = setInterval(() => {
      setHeroIndex(i => (i + 1) % limit);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides]);

  const hero = { ...HERO_FALLBACK, ...heroData };
  const slides = heroSlides.length > 0
    ? heroSlides
    : [{ image: hero.heroImage || HERO_FALLBACK.heroImage, ...hero }];

  return (
    <>
      {/* Hero — Full-width background with slideshow */}
      <section className="bg-[#12263f] text-white relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Full-bleed background images with slideshow */}
        <div className="absolute inset-0 w-full h-full">
          {slides.map((slide, i) => (
            <img
              key={`${slide.image}-${i}`}
              src={slide.image}
              alt={`Hero background ${i + 1}`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === heroIndex ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </div>
        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        {/* Content container */}
        <div className="relative z-10 max-w-2xl px-6 sm:px-10 py-16 lg:py-24 mx-auto lg:mx-0 lg:ml-6 xl:ml-10">
          <div className="inline-flex items-center gap-2 border border-orange-400/40 bg-orange-500/15 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
            <span className="text-orange-300 text-sm font-medium">{slides[heroIndex]?.badgeText || HERO_FALLBACK.badgeText}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            {slides[heroIndex]?.titleLine1 || HERO_FALLBACK.titleLine1} <span className="text-orange-400">{slides[heroIndex]?.titleLine2 || HERO_FALLBACK.titleLine2}</span><br />
          </h1>
          <p className="text-slate-300 text-lg mb-8 max-w-md">
            {slides[heroIndex]?.description || HERO_FALLBACK.description}
          </p>
          <div className="flex flex-wrap gap-4">
            {(slides[heroIndex]?.primaryBtnText || HERO_FALLBACK.primaryBtnText) && (
              <Link to={slides[heroIndex]?.primaryBtnLink || HERO_FALLBACK.primaryBtnLink} className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-all hover:scale-105">
                {slides[heroIndex]?.primaryBtnText || HERO_FALLBACK.primaryBtnText}
              </Link>
            )}
            {(slides[heroIndex]?.secondaryBtnText || HERO_FALLBACK.secondaryBtnText) && (
              <Link to={slides[heroIndex]?.secondaryBtnLink || HERO_FALLBACK.secondaryBtnLink} className="border border-white/30 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all">
                {slides[heroIndex]?.secondaryBtnText || HERO_FALLBACK.secondaryBtnText}
              </Link>
            )}
          </div>
        </div>

        {/* Slideshow dots */}
        <div className="absolute bottom-6 right-6 z-20 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${i === heroIndex ? 'w-8 bg-orange-400' : 'w-2.5 bg-white/40 hover:bg-white/70'}`}
            />
          ))}
        </div>
      </section>

      {/* Our Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Who We Are</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">Our Mission & Vision</h2>
            <p className="text-gray-600 mt-2">The principles that guide everything we build</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="border-t-4 border-[#12263f] bg-gray-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To deliver exceptional construction solutions with precision, transparency, and uncompromising quality — building lasting value for our clients, communities, and partners on every project we undertake.
              </p>
            </div>
            <div className="border-t-4 border-orange-500 bg-gray-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the most trusted and innovative construction company in the region — leading the industry through sustainable building practices, cutting-edge technology, and a relentless commitment to craftsmanship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <WhatWeDo />

      {/* Who We Are — layered dark showcase */}
      <AboutShowcase
        mainImage={`${API_BASE_URL}/uploads/services/home.jpeg`}
        floatImageA={`${API_BASE_URL}/uploads/projects/1786093964537-672635922.jpg`}
        floatImageB={`${API_BASE_URL}/uploads/projects/1786094044240-648849119.jpg`}
      />

      {/* Featured Projects — horizontal showcase */}
      <ProjectsSection
        title="Featured Projects"
        subtitle="A curated selection of our latest work — scroll to explore."
        eyebrow="Portfolio"
        bannerImages={[
          `${API_BASE_URL}/uploads/projects/1785870742381-823724878.jpg`,
          `${API_BASE_URL}/uploads/projects/1786094044240-648849119.jpg`,
          `${API_BASE_URL}/uploads/projects/1786185770753-288808955.jpg`,
        ]}
        viewAllLink="/projects"
        projects={toProjectCards(featuredProjects)}
        className="py-16 bg-white pb-0"
      />

      {/* CTA */}
      <section className="pt-0 pb-20 bg-gradient-to-r from-blue-700 to-blue-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to Start Your Project?</h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">Get in touch with us for a free consultation and quote. Our team is ready to bring your vision to life.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all hover:scale-105">
              Contact Us Today
            </Link>
            <Link to="/estimator" className="border border-white/40 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all">
              Try Cost Estimator
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
