import { useParams, Link, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../../config/api';
import { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import YouTubePlayer from '../../components/youtube/YouTubePlayer';
import {
  X, ChevronLeft, ChevronRight, Maximize2, ArrowLeft,
  CheckCircle2, Sparkles, Clock, DollarSign, Phone, Mail, MapPin,
} from 'lucide-react';

const extractYouTubeId = (url) => {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|v\/|live\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
};

const splitList = (str) => (str || '').split(',').map(x => x.trim()).filter(Boolean);

/* Hidden data block — each service is a div with an id and simple child divs.
   Edit the text inside the child divs to change a service.
   process / features / benefits are comma-separated lists. */
const SERVICE_DATA_DIVS = (
  <div className="services-data" style={{ display: 'none' }}>
    {/* ================= Architectural and structural design ================= */}
    <div id="architectural-structural-design">
      <div className="title">Architectural and structural design</div>
      <div className="desc">Comprehensive architectural and structural design services — from concept sketches to detailed construction documents — ensuring your building is beautiful, safe, and buildable.</div>
      <div className="why">Great buildings start with great design. Our engineers and architects work together so every structure is as safe as it is striking.</div>
      <div className="process">Concept development, Schematic design, Design development, Structural analysis, Construction documents, Permit support</div>
      <div className="features">Architectural design, Structural engineering, 3D visualization, Building regulations, Construction documents, Cost estimating</div>
      <div className="benefits">Innovative, buildable designs, Structural integrity & safety, Approval-ready documents, Efficient use of space, Cost-conscious engineering</div>
      <div className="image">https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80</div>
      <div className="videoUrl"></div>
    </div>

    {/* ================= Infrastructure management ================= */}
    <div id="infrastructure-management">
      <div className="title">Infrastructure management</div>
      <div className="desc">Planning, delivery, and management of critical infrastructure — roads, bridges, drainage, and utilities — engineered for durability and long-term performance.</div>
      <div className="why">Infrastructure shapes how communities grow. Our team manages projects that connect people and keep essential systems running.</div>
      <div className="process">Feasibility study & survey, Environmental assessment, Detailed engineering design, Procurement & mobilization, Construction & quality control, Testing & commissioning</div>
      <div className="features">Roads & highways, Bridges & culverts, Drainage & flood control, Water & sanitation, Utilities & street lighting, Quality supervision</div>
      <div className="benefits">Durable, long-lasting assets, Compliant with codes & standards, Efficient project delivery, Reduced lifecycle costs, Community-ready infrastructure</div>
      <div className="image">https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80</div>
      <div className="videoUrl"></div>
    </div>

    {/* ================= Project management ================= */}
    <div id="project-management">
      <div className="title">Project management</div>
      <div className="desc">End-to-end construction project management ensuring timelines, budgets, and quality standards are met — so you can focus on your business while we handle the complexities.</div>
      <div className="why">Professional project management reduces risk and controls costs. Let us handle the complexities.</div>
      <div className="process">Project initiation & planning, Team assembly & procurement, Schedule & budget management, Quality & safety oversight, Progress monitoring, Closeout & handover</div>
      <div className="features">Full-time site supervision, Cost control & reporting, Schedule management, Quality assurance, Safety management, Contract administration</div>
      <div className="benefits">On-time project delivery, Transparent cost control, Single point of accountability, Fewer surprises & delays, Documented quality assurance</div>
      <div className="image">https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80</div>
      <div className="videoUrl"></div>
    </div>

    {/* ================= Green building consultancy ================= */}
    <div id="green-building-consultancy">
      <div className="title">Green building consultancy</div>
      <div className="desc">Sustainability consultancy for buildings — energy efficiency, renewable integration, green materials, and certification guidance that lower costs and environmental impact.</div>
      <div className="why">Green buildings cost less to run and feel better to live in. We help you build responsibly without compromising on comfort.</div>
      <div className="process">Energy & sustainability audit, Goal setting & benchmarking, Design recommendations, Renewable integration planning, Implementation support, Certification & verification</div>
      <div className="features">Energy audits, Sustainable material selection, Renewable energy integration, Water efficiency, Green building certification, Environmental compliance</div>
      <div className="benefits">Lower energy bills, Healthier indoor spaces, Reduced carbon footprint, Green certification support, Higher property value</div>
      <div className="image">https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80</div>
      <div className="videoUrl"></div>
    </div>

    {/* ================= Interior design ================= */}
    <div id="interior-design">
      <div className="title">Interior design</div>
      <div className="desc">Transform your space with our professional interior design services — balancing aesthetics, comfort, and practicality to create rooms you will love to live and work in.</div>
      <div className="why">Interior design shapes how a space feels and functions. Our specialists balance aesthetics, comfort, and practicality.</div>
      <div className="process">Needs assessment, Concept & mood board, Space planning, Material & furniture selection, Lighting design, Installation & styling</div>
      <div className="features">Space planning, Color consultation, Furniture selection, Lighting design, Material selection, Custom styling</div>
      <div className="benefits">Spaces that reflect your personality, Better use of every square meter, Higher property value, Cohesive, polished look, Stress-free furnishing</div>
      <div className="image">https://images.unsplash.com/photo-1567016432779-094069958ea5?w=1200&q=80</div>
      <div className="videoUrl"></div>
    </div>

    {/* ================= MEP ================= */}
    <div id="mep">
      <div className="title">MEP</div>
      <div className="desc">Mechanical, electrical, and plumbing engineering — design, installation, and maintenance of building systems that keep your space comfortable, safe, and efficient.</div>
      <div className="why">MEP systems run behind the scenes but make a building work. We design and install them so your space performs reliably every day.</div>
      <div className="process">Requirements analysis, System design & load calculation, Permits & compliance, Installation & integration, Testing & commissioning, Ongoing maintenance</div>
      <div className="features">HVAC design & installation, Electrical systems & lighting, Plumbing & drainage, Fire protection, Energy efficiency, Preventive maintenance</div>
      <div className="benefits">Energy-efficient systems, Comfort & indoor air quality, Compliant & safe installations, Reliable maintenance, Reduced running costs</div>
      <div className="image">https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1200&q=80</div>
      <div className="videoUrl"></div>
    </div>
  </div>
);

/* Read the hidden divs for a slug and return a formatted service object.
   process / features / benefits are stored as comma-separated strings and split back into arrays. */
const getServiceData = (slug) => {
  const el = document.getElementById(slug);
  if (!el) return null;
  const pick = (cls) => el.querySelector(`.${cls}`)?.textContent?.trim() || '';
  return {
    title: pick('title'),
    desc: pick('desc'),
    why: pick('why') || null,
    process: splitList(pick('process')),
    features: splitList(pick('features')),
    benefits: splitList(pick('benefits')),
    image: pick('image') || null,
    videoUrl: pick('videoUrl') || null,
  };
};

const defaultFaq = (title) => [
  { q: `How long does a typical ${title.toLowerCase()} project take?`, a: 'Timelines depend on scope. After an initial consultation we will provide a precise schedule tailored to your project.' },
  { q: `How much does ${title.toLowerCase()} cost?`, a: 'Pricing depends on the scope of work — we provide detailed, transparent quotes after a free assessment.' },
  { q: 'Do you provide a warranty on your work?', a: `Yes — every ${title.toLowerCase()} project is backed by our quality warranty and dedicated after-care support.` },
  { q: 'How do I get started?', a: 'Simply request a free quote or contact us, and our team will walk you through the next steps.' },
];

function BackButton() {
  const navigate = useNavigate();
  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate('/services');
  };
  return (
    <button
      type="button"
      onClick={goBack}
      className="group inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border border-white/30 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-gray-900 hover:border-white"
    >
      <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
      Back to Services
    </button>
  );
}

function FadeUp({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FaqAccordion({ faqs }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {faqs.map((f, i) => (
        <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <button
            type="button"
            onClick={() => setOpen(open === i ? -1 : i)}
            className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
          >
            <span>{f.q}</span>
            <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${open === i ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600'}`}>
              <PlusIcon open={open === i} />
            </span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <p className="px-5 pb-5 text-gray-600">{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

function PlusIcon({ open }) {
  return (
    <svg className="w-4 h-4 transition-transform duration-300" style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  );
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [showVideo, setShowVideo] = useState(false);
  const [gallery, setGallery] = useState([]);
  const [activeImage, setActiveImage] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const stripRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    let mounted = true;
    setShowVideo(false);
    setGallery([]);
    setActiveImage(null);
    setService(null);
    fetch(API_BASE_URL + `/api/services/${slug}`)
      .then(r => r.json())
      .then(json => {
        if (!mounted) return;
        if (json.success && json.data) {
          const s = json.data;
          setService({
            title: s.name,
            desc: s.description || '',
            why: null,
            process: splitList(s.process),
            features: splitList(s.features || s.benefits),
            benefits: splitList(s.benefits),
            image: s.image || null,
            videoUrl: s.videoUrl || null,
            estimatedDuration: s.estimatedDuration || null,
            startingPrice: s.startingPrice ?? null,
            faq: Array.isArray(s.faq) && s.faq.length ? s.faq : null,
          });
          fetch(API_BASE_URL + `/api/services/${slug}/images`)
            .then(r => r.json())
            .then(imgJson => {
              if (!mounted) return;
              const imgs = (imgJson.success ? imgJson.data : []) || [];
              setGallery(imgs);
              setActiveImage(s.image || imgs[0]?.image || null);
            })
            .catch(() => { if (mounted) setActiveImage(s.image || null); });
        } else {
          const fallback = getServiceData(slug);
          setService(fallback);
          setActiveImage(fallback?.image || null);
        }
      })
      .catch(() => {
        if (mounted) {
          const fallback = getServiceData(slug);
          setService(fallback);
          setActiveImage(fallback?.image || null);
        }
      });
    return () => { mounted = false; };
  }, [slug]);

  const images = useMemo(() => {
    const list = [];
    if (service?.image) list.push(service.image);
    gallery.forEach(g => { if (g.image && !list.includes(g.image)) list.push(g.image); });
    return list;
  }, [service, gallery]);

  useEffect(() => {
    if (!images.length || showVideo || lightbox !== null) return;
    const timer = setInterval(() => {
      setActiveImage(prev => {
        if (prev == null) return images[0];
        const idx = images.indexOf(prev);
        return images[(idx + 1) % images.length];
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [images, showVideo, lightbox]);

  useEffect(() => {
    const el = stripRef.current?.querySelector('[data-active="true"]');
    el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [activeImage]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox(l => (l + 1) % images.length);
      if (e.key === 'ArrowLeft') setLightbox(l => (l + images.length - 1) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, images.length]);

  if (service === null) {
    return (
      <>
        {SERVICE_DATA_DIVS}
        <div className="py-20 text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Loading service...</p>
        </div>
      </>
    );
  }

  if (!service) {
    return (
      <>
        {SERVICE_DATA_DIVS}
        <div className="py-20 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Service Not Found</h1>
          <p className="text-gray-500 mb-6">The service you are looking for does not exist.</p>
          <Link to="/services" className="bg-gray-900 text-white px-6 py-2.5 rounded-lg font-semibold">View All Services</Link>
        </div>
      </>
    );
  }

  const benefits = service.benefits?.length ? service.benefits : service.features;
  const faqs = service.faq || defaultFaq(service.title);

  return (
    <>
      {SERVICE_DATA_DIVS}

      {/* ============ Hero Banner ============ */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-gray-900">
        {service.image && (
          <motion.img
            key={service.image}
            src={service.image}
            alt={service.title}
            initial={{ scale: 1.15, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/75 to-gray-900/40" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-28 w-full">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05 }}>
            <BackButton />
          </motion.div>

          <motion.nav
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            aria-label="Breadcrumb"
          >
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70 mt-6">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li aria-hidden="true"><ChevronRight size={14} /></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li aria-hidden="true"><ChevronRight size={14} /></li>
              <li className="text-white font-medium" aria-current="page">{service.title}</li>
            </ol>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 max-w-3xl"
          >
            <span className="text-orange-400 font-semibold text-sm uppercase tracking-wider block mb-3">Our Service</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">{service.title}</h1>

            <div className="mt-6 flex flex-wrap gap-3">
              {service.estimatedDuration && (
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border border-white/20 px-4 py-2 text-sm text-white">
                  <Clock size={15} /> {service.estimatedDuration}
                </span>
              )}
              {typeof service.startingPrice === 'number' && service.startingPrice > 0 && (
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border border-white/20 px-4 py-2 text-sm text-white">
                  <DollarSign size={15} /> Starting from ${service.startingPrice.toLocaleString()}
                </span>
              )}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-all hover:scale-105">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ Gallery / Video ============ */}
      {(service.image || gallery.length > 0) && (
        <section className="py-10 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-gray-200 bg-gray-100">
              {showVideo && service.videoUrl ? (
                (() => {
                  const ytId = extractYouTubeId(service.videoUrl);
                  if (ytId) {
                    return (
                      <div className="absolute inset-0 w-full h-full">
                        <YouTubePlayer videoId={ytId} title={service.title} />
                      </div>
                    );
                  }
                  return (
                    <iframe
                      src={service.videoUrl}
                      title={service.title}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  );
                })()
              ) : activeImage ? (
                <button type="button" onClick={() => setLightbox(images.indexOf(activeImage))} className="block w-full h-full cursor-zoom-in" aria-label="View photo">
                  <img key={activeImage} src={activeImage} alt={service.title} className="w-full h-full object-cover animate-fade-in" />
                </button>
              ) : (
                <div className="w-full h-full" />
              )}
              {!showVideo && images.length > 0 && (
                <>
                  <button
                    onClick={() => setLightbox(images.indexOf(activeImage))}
                    className="absolute bottom-3 left-3 bg-white/90 hover:bg-white text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow transition-all hover:scale-105 flex items-center gap-1.5"
                  >
                    <Maximize2 size={13} /> View
                  </button>
                  <span className="absolute top-3 right-3 bg-black/50 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                    {(images.indexOf(activeImage) + 1) || 1} / {images.length}
                  </span>
                </>
              )}
              {service.videoUrl && (
                <button
                  onClick={() => setShowVideo(!showVideo)}
                  className="absolute bottom-3 right-3 bg-white/90 hover:bg-white text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow transition-all hover:scale-105"
                >
                  {showVideo ? '📷 Photo' : '▶ Video'}
                </button>
              )}
            </div>
            {gallery.length > 0 && (
              <div ref={stripRef} className="mt-4 flex gap-3 overflow-x-auto pb-2">
                {gallery.map((img, i) => (
                  <button
                    key={`${img.image}-${i}`}
                    data-active={activeImage === img.image}
                    onClick={() => { setActiveImage(img.image); setShowVideo(false); }}
                    className={`relative w-28 h-16 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${activeImage === img.image ? 'border-blue-600' : 'border-transparent hover:border-gray-300'}`}
                  >
                    <img src={img.image} alt={img.caption || `photo ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ============ Overview + Why Choose Us ============ */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <FadeUp>
              <div>
                <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Overview</span>
                <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">About This Service</h2>
                <p className="text-gray-600 text-lg leading-relaxed">{service.desc}</p>
              </div>
            </FadeUp>
            {service.why && (
              <FadeUp delay={0.1}>
                <div>
                  <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
                  <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">The Elite Difference</h2>
                  <p className="text-gray-600 text-lg leading-relaxed">{service.why}</p>
                </div>
              </FadeUp>
            )}
          </div>
        </div>
      </section>

      {/* ============ Key Features + Benefits ============ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {service.features?.length > 0 && (
              <FadeUp>
                <div>
                  <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">What's Included</span>
                  <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-6">Key Features</h2>
                  <div className="space-y-3">
                    {service.features.map((f, i) => (
                      <div key={i} className="flex items-start gap-3 p-3.5 rounded-lg bg-white border border-gray-200 shadow-sm">
                        <CheckCircle2 size={20} className="text-orange-500 shrink-0 mt-0.5" />
                        <span className="text-gray-700 font-medium">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>
            )}

            {benefits?.length > 0 && (
              <FadeUp delay={0.1}>
                <div>
                  <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Why It Matters</span>
                  <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-6">Key Benefits</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {benefits.map((b, i) => (
                      <div key={i} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-9 h-9 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
                          <Sparkles size={18} className="text-orange-600" />
                        </div>
                        <p className="text-gray-700 font-medium text-sm leading-relaxed">{b}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>
            )}
          </div>
        </div>
      </section>

      {/* ============ Process Timeline ============ */}
      {service.process?.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeUp className="text-center mb-12">
              <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">How We Work</span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2">Our Process</h2>
              <p className="text-gray-500 mt-2">How we deliver {service.title.toLowerCase()} projects</p>
            </FadeUp>
            <div className="relative max-w-3xl mx-auto">
              <div className="absolute left-5 top-2 bottom-2 w-px bg-gray-300" aria-hidden="true" />
              <div className="space-y-8">
                {service.process.map((step, i) => (
                  <FadeUp key={i} delay={i * 0.05}>
                    <div className="relative flex gap-6">
                      <div className="relative z-10 w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold shrink-0 ring-4 ring-white">
                        {i + 1}
                      </div>
                      <p className="pt-2 text-gray-800 font-medium">{step}</p>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============ FAQ ============ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-10">
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">FAQ</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">Frequently Asked Questions</h2>
            <p className="text-gray-500 mt-2">Common questions about {service.title.toLowerCase()}</p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <FaqAccordion faqs={faqs} />
          </FadeUp>
        </div>
      </section>

      {/* ============ CTA + Contact ============ */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-10">
              Let's bring your {service.title.toLowerCase()} project to life. Request a free quote or talk to our team today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="bg-orange-500 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-orange-600 transition-all hover:scale-105">
                Contact Us
              </Link>
            </div>

            <div className="mt-12 grid sm:grid-cols-3 gap-4 text-left">
              <a href="tel:+250788000000" className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-orange-500">
                <span className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-white" />
                </span>
                <span>
                  <span className="block text-xs text-gray-400">Call Us</span>
                  <span className="block text-white font-medium text-sm group-hover:text-orange-400 transition-colors">+250 788 000 000</span>
                </span>
              </a>
              <a href="mailto:info@eliteconstruction.com" className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-orange-500">
                <span className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-white" />
                </span>
                <span>
                  <span className="block text-xs text-gray-400">Email Us</span>
                  <span className="block text-white font-medium text-sm group-hover:text-orange-400 transition-colors">info@eliteconstruction.com</span>
                </span>
              </a>
              <a href="https://maps.google.com/?q=KG+123+Ave,+Kacyiru,+Kigali" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-orange-500">
                <span className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-white" />
                </span>
                <span>
                  <span className="block text-xs text-gray-400">Visit Us</span>
                  <span className="block text-white font-medium text-sm group-hover:text-orange-400 transition-colors">KG 123 Ave, Kacyiru, Kigali</span>
                </span>
              </a>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ============ Lightbox ============ */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-[70] bg-black/95 flex items-center justify-center" onClick={() => setLightbox(null)}>
          <button onClick={() => setLightbox(null)} aria-label="Close" className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-all"><X size={28} /></button>
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + images.length - 1) % images.length); }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-all"
          >
            <ChevronLeft size={32} />
          </button>
          <figure className="max-w-5xl w-full px-14 sm:px-20" onClick={e => e.stopPropagation()}>
            <img key={lightbox} src={images[lightbox]} alt={gallery.find(x => x.image === images[lightbox])?.caption || service.title} className="w-full max-h-[80vh] object-contain mx-auto rounded-lg animate-fade-in" />
            {(() => { const g = gallery.find(x => x.image === images[lightbox]); return g?.caption ? <figcaption className="text-center text-white/80 text-sm mt-4">{g.caption}</figcaption> : null; })()}
            <p className="text-center text-white/40 text-xs mt-2">{lightbox + 1} / {images.length}</p>
          </figure>
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % images.length); }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-all"
          >
            <ChevronRight size={32} />
          </button>
        </div>
      )}
    </>
  );
}
